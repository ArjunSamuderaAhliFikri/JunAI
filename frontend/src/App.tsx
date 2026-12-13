import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Sidebar, NavTab } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { DashboardScreen } from "@/components/screens/DashboardScreen";
import { MeetingRecorderScreen } from "@/components/screens/MeetingRecorderScreen";
import { DocumentsScreen } from "@/components/screens/DocumentsScreen";
import { HistoryScreen } from "@/components/screens/HistoryScreen";
import { ScheduleScreen } from "@/components/screens/ScheduleScreen";
import { UsersRbacScreen } from "@/components/screens/UsersRbacScreen";
import { FollowUpScreen } from "@/components/screens/FollowUpScreen";
import { SettingsScreen } from "@/components/screens/SettingsScreen";
import { NotificationsScreen } from "@/components/screens/NotificationsScreen";
import { AuthScreens } from "@/components/screens/AuthScreens";
import { CommandPalette } from "@/components/screens/SystemModals";
import { UserRole } from "@/types";
import { useAuth } from "@/context/AuthContext";
import {
  followUpsApi,
  notificationsApi,
  rolesApi,
  type NotificationDto,
} from "@/services/api";
import { canManageWorkspace, getUserRoleFromName } from "@/lib/permissions";

interface AccessTokenClaims {
  userId: string | null;
  roleId: string | null;
}

const getAccessTokenClaims = (token: string | null): AccessTokenClaims => {
  if (!token) return { userId: null, roleId: null };

  try {
    const encodedPayload = token.split(".")[1];
    if (!encodedPayload) return { userId: null, roleId: null };
    const base64 = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
    const binaryPayload = atob(base64);
    const payloadBytes = Uint8Array.from(binaryPayload, (character) =>
      character.charCodeAt(0),
    );
    const payload = JSON.parse(new TextDecoder().decode(payloadBytes));
    return {
      userId: typeof payload.id === "string" ? payload.id : null,
      roleId: typeof payload.role === "string" ? payload.role : null,
    };
  } catch {
    return { userId: null, roleId: null };
  }
};

export function App() {
  const { accessToken, isAuthenticated, isCheckingAuth, refreshAuth, logout } =
    useAuth();
  const { userId, roleId } = getAccessTokenClaims(accessToken);

  // Navigation & Screen State
  const [activeTab, setActiveTab] = useState<NavTab>(() =>
    new URLSearchParams(window.location.search).has("googleMeet")
      ? "meetings"
      : "dashboard",
  );
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("googleMeet")) return;

    url.searchParams.delete("googleMeet");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, []);

  // Auth & RBAC State
  const [authMode, setAuthMode] = useState<
    "login" | "register" | "forgot" | "reset" | "verify"
  >("login");
  const [resolvedRole, setResolvedRole] = useState<{
    roleId: string;
    role: UserRole;
  } | null>(null);
  const currentRole =
    roleId && resolvedRole?.roleId === roleId ? resolvedRole.role : "Guest";

  useEffect(() => {
    if (!roleId) return;
    let active = true;
    rolesApi
      .getRoleById(roleId)
      .then((response) => {
        if (active) {
          setResolvedRole({
            roleId,
            role: getUserRoleFromName(response.data?.name),
          });
        }
      })
      .catch((error) => {
        console.error("Failed to load the authenticated user's role:", error);
      });

    return () => {
      active = false;
    };
  }, [roleId]);

  // Re-verify refresh-token cookie every time the user navigates between pages
  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    (async () => {
      const ok = await refreshAuth();
      if (active && !ok) {
        setAuthMode("login");
      }
    })();
    return () => {
      active = false;
    };
  }, [activeTab, isAuthenticated, refreshAuth]);

  // Live Recording state
  const [isRecording, setIsRecording] = useState<boolean>(false);

  // Modals
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQueries, setSearchQueries] = useState<
    Partial<Record<NavTab, string>>
  >({});
  const searchQuery = searchQueries[activeTab] ?? "";
  const updateSearchQuery = (query: string) => {
    setSearchQueries((current) => ({ ...current, [activeTab]: query }));
  };

  // Notifications and tasks counters
  const [unreadNotifsCount, setUnreadNotifsCount] = useState(0);
  const [incomingNotifications, setIncomingNotifications] = useState<
    NotificationDto[]
  >([]);
  const [notificationToast, setNotificationToast] =
    useState<NotificationDto | null>(null);
  const [pendingTasksCount, setPendingTasksCount] = useState(0);

  const fetchPendingTasksCount = React.useCallback(async () => {
    const [toDoResponse, inProgressResponse] = await Promise.all([
      followUpsApi.getFollowUps({ page: 1, limit: 1, status: "TODO" }),
      followUpsApi.getFollowUps({
        page: 1,
        limit: 1,
        status: "IN_PROGRESS",
      }),
    ]);
    if (!toDoResponse.success || !inProgressResponse.success) {
      throw new Error(
        toDoResponse.message ||
          inProgressResponse.message ||
          "Failed to load tasks.",
      );
    }
    return toDoResponse.meta.total + inProgressResponse.meta.total;
  }, []);

  const refreshPendingTasksCount = React.useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setPendingTasksCount(await fetchPendingTasksCount());
    } catch (error) {
      console.error("Failed to load pending follow-up count:", error);
    }
  }, [fetchPendingTasksCount, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    fetchPendingTasksCount()
      .then((count) => {
        if (active) setPendingTasksCount(count);
      })
      .catch((error: unknown) => {
        console.error("Failed to load pending follow-up count:", error);
      });
    return () => {
      active = false;
    };
  }, [fetchPendingTasksCount, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated || !userId) {
      return;
    }

    let active = true;
    notificationsApi
      .getUnreadCount(userId)
      .then((response) => {
        if (active) setUnreadNotifsCount(response.data.unreadCount);
      })
      .catch((error) => {
        console.error("Failed to load unread notification count:", error);
      });

    const socketUrl =
      import.meta.env.VITE_API_BASE_URL || window.location.origin;
    const socket = io(socketUrl);
    const joinUserRoom = () => socket.emit("join", userId);
    const handleNotification = (notification: NotificationDto) => {
      if (String(notification.user_id) !== userId) return;
      setIncomingNotifications((current) =>
        [
          notification,
          ...current.filter((item) => item.id !== notification.id),
        ].slice(0, 30),
      );
      setNotificationToast(notification);
      setUnreadNotifsCount((count) => count + 1);
    };

    socket.on("connect", joinUserRoom);
    socket.on("notification:new", handleNotification);
    socket.on("connect_error", (error) => {
      console.error("Notification socket connection failed:", error);
    });

    return () => {
      active = false;
      socket.disconnect();
    };
  }, [isAuthenticated, userId]);

  useEffect(() => {
    if (!notificationToast) return;
    const timeoutId = window.setTimeout(() => setNotificationToast(null), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [notificationToast]);

  // Tab Breadcrumbs & Titles
  const getHeaderInfo = () => {
    switch (activeTab) {
      case "dashboard":
        return {
          title: "Dashboard Ringkasan",
          breadcrumb: "Workspace / Dashboard",
        };
      case "meetings":
        return {
          title: "Meeting Recorder & Audio Processing",
          breadcrumb: "Workspace / Meetings",
        };
      case "documents":
        return {
          title: "Daftar Dokumen & Rangkuman AI",
          breadcrumb: "Workspace / Files",
        };
      case "history":
        return {
          title: "Riwayat Sesi Meeting",
          breadcrumb: "Workspace / History",
        };
      case "schedule":
        return {
          title: "Kalender & Penjadwalan",
          breadcrumb: "Workspace / Schedule",
        };
      case "followup":
        return {
          title: "Tindak Lanjut & Reminder Bot",
          breadcrumb: "Workspace / Follow-up",
        };
      case "notifications":
        return {
          title: "Pusat Notifikasi",
          breadcrumb: "Workspace / Notifications",
        };
      case "users":
        return {
          title: "Manajemen Pengguna & RBAC",
          breadcrumb: "Workspace / Users & RBAC",
        };
      case "settings":
        return {
          title: "Pengaturan Sistem",
          breadcrumb: "Workspace / Settings",
        };
      default:
        return { title: "JunAI Workspace", breadcrumb: "Workspace" };
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-300 flex items-center justify-center text-xs font-mono">
        Memeriksa sesi autentikasi...
      </div>
    );
  }

  // Redirect unauthenticated users to Login / Auth screens
  if (!isAuthenticated) {
    return (
      <div className="relative">
        <AuthScreens
          initialMode={authMode}
          onLoginSuccess={() => {
            setActiveTab("dashboard");
          }}
        />

      </div>
    );
  }

  const { title, breadcrumb } = getHeaderInfo();

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      {/* Persistent Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === "users" && !canManageWorkspace(currentRole)) return;
          setActiveTab(tab);
          setIsMobileNavOpen(false);
        }}
        currentRole={currentRole}
        unreadNotifsCount={unreadNotifsCount}
        pendingTasksCount={pendingTasksCount}
        onLogout={async () => {
          await logout();
          setPendingTasksCount(0);
          setAuthMode("login");
        }}
        isRecording={isRecording}
        mobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      {notificationToast && (
        <div
          role="status"
          className="fixed right-5 top-5 z-[60] w-[min(24rem,calc(100vw-2.5rem))] rounded-lg border border-zinc-700 bg-zinc-900 p-4 shadow-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-zinc-100">
                {notificationToast.title}
              </p>
              <p className="text-xs leading-relaxed text-zinc-400">
                {notificationToast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setNotificationToast(null)}
              className="shrink-0 text-xs text-zinc-500 hover:text-zinc-200"
              aria-label="Tutup notifikasi"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
        <Topbar
          title={title}
          breadcrumb={breadcrumb}
          currentRole={currentRole}
          onOpenSearch={() => setSearchOpen(true)}
          showSearch={activeTab !== "dashboard"}
          onOpenNotifications={() => {
            setActiveTab("notifications");
          }}
          onStartRecorder={() => {
            setActiveTab("meetings");
          }}
          onToggleMenu={() => setIsMobileNavOpen((open) => !open)}
          unreadCount={unreadNotifsCount}
        />

        {/* Dynamic Screen View */}
        <main
          className={`min-w-0 flex-1 ${
            activeTab === "dashboard"
              ? "p-3 sm:p-5 lg:p-8"
              : "p-3 sm:p-6 lg:p-8"
          }`}
        >
          {activeTab === "dashboard" && (
            <DashboardScreen
              currentRole={currentRole}
              onStartRecorder={() => {
                setActiveTab("meetings");
              }}
              onViewHistory={() => {
                setActiveTab("history");
              }}
              onViewDocument={(docId) => {
                setSelectedDocId(docId);
                setActiveTab("documents");
              }}
              onViewSchedule={() => {
                setActiveTab("schedule");
              }}
            />
          )}

          {activeTab === "meetings" && (
            <MeetingRecorderScreen
              searchQuery={searchQuery}
              onSearchQueryChange={updateSearchQuery}
              onRecordingStateChange={(rec) => setIsRecording(rec)}
              onFinishAndOpenDoc={(docId) => {
                setSelectedDocId(docId);
                setActiveTab("documents");
              }}
            />
          )}

          {activeTab === "documents" && (
            <DocumentsScreen
              initialDocId={selectedDocId}
              searchQuery={searchQuery}
              onSearchQueryChange={updateSearchQuery}
              onBackToDashboard={() => setActiveTab("dashboard")}
            />
          )}

          {activeTab === "history" && (
            <HistoryScreen
              currentRole={currentRole}
              searchQuery={searchQuery}
              onSearchQueryChange={updateSearchQuery}
              onViewSummaryDoc={(docId) => {
                setSelectedDocId(docId);
                setActiveTab("documents");
              }}
            />
          )}

          {activeTab === "schedule" && (
            <ScheduleScreen
              currentRole={currentRole}
              userId={userId}
              searchQuery={searchQuery}
              onSearchQueryChange={updateSearchQuery}
              onStartRecorder={() => {
                setActiveTab("meetings");
              }}
            />
          )}

          {activeTab === "followup" && (
            <FollowUpScreen
              searchQuery={searchQuery}
              onSearchQueryChange={updateSearchQuery}
              onPendingTasksCountChange={() => {
                void refreshPendingTasksCount();
              }}
            />
          )}

          {activeTab === "notifications" && (
            <NotificationsScreen
              userId={userId}
              incomingNotifications={incomingNotifications}
              onUnreadCountChange={setUnreadNotifsCount}
              canCreateNotification={canManageWorkspace(currentRole)}
              searchQuery={searchQuery}
              onSearchQueryChange={updateSearchQuery}
              onViewDoc={(docId) => {
                setSelectedDocId(docId);
                setActiveTab("documents");
              }}
            />
          )}

          {activeTab === "users" &&
            (canManageWorkspace(currentRole) ? (
              <UsersRbacScreen
                currentRole={currentRole}
                searchQuery={searchQuery}
                onSearchQueryChange={updateSearchQuery}
              />
            ) : (
              <p role="alert" className="text-sm text-red-300">
                Role Anda tidak memiliki akses ke Pengguna &amp; RBAC.
              </p>
            ))}

          {activeTab === "settings" && (
            <SettingsScreen
              searchQuery={searchQuery}
              onSearchQueryChange={updateSearchQuery}
            />
          )}
        </main>
      </div>

      {/* Global Search / Command Palette (Cmd+K / S-50) */}
      <CommandPalette
        open={searchOpen}
        onOpenChange={setSearchOpen}
        enabled={activeTab !== "dashboard"}
        pageTitle={title}
        query={searchQuery}
        onQueryChange={updateSearchQuery}
      />

    </div>
  );
}

export default App;
