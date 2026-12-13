import React from "react";
import {
  Calendar,
  FileText,
  Users,
  Video,
  ArrowUpRight,
  Clock,
  Radio,
  FileCheck,
  Activity,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import type { UserRole } from "@/types";
import {
  documentsApi,
  remindersApi,
  usersApi,
  type MeetWiseDocumentDto,
  type ReminderDto,
} from "@/services/api";

interface DashboardData {
  documentCount: number;
  reminderCount: number;
  contributorCount: number;
  recentDocuments: MeetWiseDocumentDto[];
  upcomingReminders: ReminderDto[];
}

const formatDateTime = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Tanggal tidak valid";
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const reminderTypeLabel = (type: ReminderDto["type"]) =>
  type === "KICK_OFF" ? "Kick Off" : "Follow Up";

interface DashboardScreenProps {
  onStartRecorder: () => void;
  onViewHistory: () => void;
  onViewDocument: (docId: string) => void;
  onViewSchedule: () => void;
  currentRole: UserRole;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onStartRecorder,
  onViewHistory,
  onViewDocument,
  onViewSchedule,
  currentRole,
}) => {
  const [activeTab, setActiveTab] = React.useState<"overview" | "activity">(
    "overview",
  );
  const [dashboardData, setDashboardData] =
    React.useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    Promise.all([
      documentsApi.getDocuments({ page: 1, limit: 3 }),
      remindersApi.getReminders({ page: 1, limit: 1 }),
      remindersApi.getReminders({
        page: 1,
        limit: 3,
        upcomingOnly: true,
      }),
      usersApi.getUsers({ page: 1, limit: 1 }),
    ])
      .then(
        ([
          documentsResponse,
          reminderCountResponse,
          upcomingReminderResponse,
          usersResponse,
        ]) => {
          const responses = [
            documentsResponse,
            reminderCountResponse,
            upcomingReminderResponse,
            usersResponse,
          ];
          const failedResponse = responses.find(
            (response) => !response.success,
          );
          if (failedResponse) {
            throw new Error(failedResponse.message || "Gagal memuat dashboard.");
          }
          if (!active) return;

          setDashboardData({
            documentCount: documentsResponse.meta.total,
            reminderCount: reminderCountResponse.meta.total,
            contributorCount: usersResponse.meta.total,
            recentDocuments: documentsResponse.data,
            upcomingReminders: upcomingReminderResponse.data,
          });
          setLoadError(null);
        },
      )
      .catch((error) => {
        if (!active) return;
        console.error("Gagal memuat data dashboard:", error);
        setLoadError(
          error instanceof Error
            ? error.message
            : "Data dashboard gagal dimuat.",
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const formattedCount = (value: number | undefined) =>
    isLoading ? "…" : value === undefined ? "—" : value.toLocaleString("id-ID");
  const activityItems = dashboardData
    ? [
        ...dashboardData.recentDocuments.map((document) => ({
          id: `document-${document.id}`,
          kind: "document" as const,
          title: "Dokumen AI terbaru",
          description: `${document.name_document} • ${document.author?.username ?? "Kontributor"}`,
          timestamp: document.created_at,
        })),
        ...dashboardData.upcomingReminders.map((reminder) => ({
          id: `reminder-${reminder.id}`,
          kind: "reminder" as const,
          title: "Reminder terjadwal",
          description: reminder.title,
          timestamp: reminder.timeline_activity,
        })),
      ].sort(
        (left, right) =>
          new Date(right.timestamp).getTime() -
          new Date(left.timestamp).getTime(),
      )
    : [];

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl space-y-5 pb-16">
      {/* Clean Executive Welcome Bar (No AI Slop gradients) */}
      <div className="flex flex-col gap-4 rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-zinc-100 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
              PRD V1.0.0
            </span>
            <span className="truncate text-xs text-zinc-500">
              • Hak Akses: {currentRole}
            </span>
          </div>
          <h2 className="break-words text-base font-semibold tracking-tight text-zinc-100">
            JunAI Workspace
          </h2>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
            Ringkasan meeting, dokumen kecerdasan buatan, jadwal kegiatan, dan
            kontributor terintegrasi langsung untuk Discord, Zoom, dan Google
            Meet.
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row">
          <Button
            onClick={onStartRecorder}
            className="h-9 w-full bg-zinc-50 px-3.5 text-xs font-medium text-zinc-950 shadow-xs hover:bg-zinc-200 sm:w-auto"
          >
            <Radio className="h-3.5 w-3.5 text-red-600" />
            Mulai Recorder
          </Button>
          <Button
            onClick={onViewHistory}
            variant="outline"
            className="h-9 w-full border-zinc-800 text-xs text-zinc-300 hover:bg-zinc-900 sm:w-auto"
          >
            Lihat Riwayat
          </Button>
        </div>
      </div>

      {/* Tabs: S-06 (Overview) & S-07 (Aktivitas) */}
      <div className="flex min-w-0 items-center gap-1 overflow-x-auto border-b border-zinc-800 pb-2">
        <button
          onClick={() => setActiveTab("overview")}
          className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
            activeTab === "overview"
              ? "bg-zinc-900 text-zinc-100 font-semibold border border-zinc-800"
              : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
          }`}
        >
          S-06 Dashboard Overview
        </button>
        <button
          onClick={() => setActiveTab("activity")}
          className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
            activeTab === "activity"
              ? "bg-zinc-900 text-zinc-100 font-semibold border border-zinc-800"
              : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
          }`}
        >
          <Activity className="h-3.5 w-3.5" />
          S-07 Aktivitas Dashboard
        </button>
      </div>

      {loadError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-red-900 bg-red-950/30 px-3 py-2 text-xs text-red-300"
        >
          <span className="min-w-0 flex-1 break-words">{loadError}</span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              setLoadError(null);
              setIsLoading(true);
              setReloadKey((key) => key + 1);
            }}
          >
            Coba lagi
          </Button>
        </div>
      )}

      {activeTab === "overview" ? (
        <>
          {/* 4 Metric Cards matching wireframe S-06 in Shadcn style */}
          <div className="grid min-w-0 grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Total Meeting
                </CardTitle>
                <div className="p-1.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800">
                  <Video className="h-3.5 w-3.5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight text-zinc-100">
                  {formattedCount(dashboardData?.documentCount)}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
                  <span>Total dokumen meeting</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Dokumen AI
                </CardTitle>
                <div className="p-1.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800">
                  <FileText className="h-3.5 w-3.5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight text-zinc-100">
                  {formattedCount(dashboardData?.documentCount)}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
                  <Badge
                    variant="outline"
                    className="text-[10px] h-4 py-0 px-1 border-zinc-800 text-zinc-400"
                  >
                    PDF &amp; TXT
                  </Badge>
                  <span>Total dokumen tersimpan</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Jadwal Mendatang
                </CardTitle>
                <div className="p-1.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800">
                  <Calendar className="h-3.5 w-3.5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight text-zinc-100">
                  {formattedCount(dashboardData?.reminderCount)}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
                  <Clock className="h-3 w-3 text-zinc-400" />
                  <span>Semua reminder</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Kontributor
                </CardTitle>
                <div className="p-1.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800">
                  <Users className="h-3.5 w-3.5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight text-zinc-100">
                  {formattedCount(dashboardData?.contributorCount)}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
                  <span>Semua user terdaftar</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 2 Main Panels matching Wireframe S-06 */}
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
            {/* Left: Jadwal Mendatang */}
            <Card className="min-w-0">
              <CardHeader className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <CardTitle>Jadwal Mendatang</CardTitle>
                  <CardDescription>
                    Reminder yang belum jatuh tempo
                  </CardDescription>
                </div>
                <Button
                  onClick={onViewSchedule}
                  variant="ghost"
                  size="sm"
                  className="h-8 max-w-full gap-1 whitespace-nowrap text-xs text-zinc-400 hover:text-zinc-100"
                >
                  Lihat Kalender <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table className="min-w-[590px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Judul Kegiatan</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Waktu</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-zinc-500">
                          Memuat reminder...
                        </TableCell>
                      </TableRow>
                    ) : dashboardData?.upcomingReminders.length ? (
                      dashboardData.upcomingReminders.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <div className="font-medium text-xs text-zinc-200">
                              {item.title}
                            </div>
                            <span className="text-[11px] text-zinc-500">
                              {item.user?.username ?? "Pengguna"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className="text-[10px] border-zinc-800 text-zinc-400"
                            >
                              {reminderTypeLabel(item.type)}
                            </Badge>
                          </TableCell>
                          <TableCell className="whitespace-nowrap font-mono text-xs text-zinc-400">
                            {formatDateTime(item.timeline_activity)}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              onClick={onStartRecorder}
                              size="sm"
                              variant="secondary"
                              className="text-[11px] h-7 px-2.5"
                            >
                              Siapkan
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-zinc-500">
                          Tidak ada reminder mendatang.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Right: Meeting Terbaru & Dokumen AI */}
            <Card className="min-w-0">
              <CardHeader className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <CardTitle>Meeting Terbaru</CardTitle>
                  <CardDescription>
                    Hasil meeting terakhir &amp; rangkuman Gemini
                  </CardDescription>
                </div>
                <Button
                  onClick={onViewHistory}
                  variant="ghost"
                  size="sm"
                  className="h-8 max-w-full gap-1 whitespace-nowrap text-xs text-zinc-400 hover:text-zinc-100"
                >
                  Semua Riwayat <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table className="min-w-[590px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Meeting</TableHead>
                      <TableHead>Kontributor</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead className="text-right">Dokumen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-zinc-500">
                          Memuat dokumen meeting...
                        </TableCell>
                      </TableRow>
                    ) : dashboardData?.recentDocuments.length ? (
                      dashboardData.recentDocuments.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <div className="max-w-[140px] truncate text-xs font-medium text-zinc-200 sm:max-w-[200px]">
                              {item.name_document}
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-xs text-zinc-400">
                              {item.author?.username ?? "—"}
                            </span>
                          </TableCell>
                          <TableCell className="whitespace-nowrap font-mono text-xs text-zinc-400">
                            {formatDateTime(item.created_at)}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              onClick={() => onViewDocument(item.id)}
                              size="sm"
                              variant="secondary"
                              className="text-[11px] h-7 px-2.5 text-zinc-200 font-medium"
                            >
                              Buka
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-zinc-500">
                          Belum ada dokumen meeting.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Aktivitas Dokumen &amp; Reminder</CardTitle>
            <CardDescription>
              Dokumen meeting terbaru dan jadwal reminder mendatang dari sistem.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {isLoading ? (
              <p role="status" className="py-6 text-center text-xs text-zinc-500">
                Memuat aktivitas...
              </p>
            ) : activityItems.length > 0 ? (
              activityItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900/60 p-3"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-zinc-400">
                    {item.kind === "document" ? (
                      <FileCheck className="h-3.5 w-3.5" />
                    ) : (
                      <Calendar className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-200">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500">
                        {formatDateTime(item.timestamp)}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-xs text-zinc-500">
                Belum ada dokumen atau reminder untuk ditampilkan.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Wireframe Reference Tag */}
      <div className="flex flex-col justify-between gap-1 border-t border-zinc-850 pt-2 text-[10px] text-zinc-500 sm:flex-row sm:items-center">
        <span>JunAI • PRD V1.0.0 • Wireframe S-06 &amp; S-07</span>
        <span className="font-mono">Shadcn Dark Theme (bg-zinc-950)</span>
      </div>
    </div>
  );
};
