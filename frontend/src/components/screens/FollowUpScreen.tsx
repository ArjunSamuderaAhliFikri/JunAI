import React from "react";
import {
  Bot,
  CheckCircle2,
  CheckSquare,
  Clock,
  Edit2,
  Plus,
  Search,
  Send,
  Trash2,
  User as UserIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { mockChatMessages } from "@/data/mockData";
import type { ChatReminderMessage } from "@/types";
import {
  followUpsApi,
  tasksApi,
  usersApi,
  type CreateFollowUpDto,
  type FollowUpDto,
  type FollowUpPriorityDto,
  type FollowUpStatusDto,
  type UserDto,
} from "@/services/api";

interface FollowUpScreenProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onPendingTasksCountChange: () => void;
}

interface FollowUpForm {
  title: string;
  meeting_title: string;
  description: string;
  priority: FollowUpPriorityDto;
  status: FollowUpStatusDto;
  due_date: string;
  assignee_id: string;
}

const EMPTY_FORM: FollowUpForm = {
  title: "",
  meeting_title: "",
  description: "",
  priority: "MEDIUM",
  status: "TODO",
  due_date: "",
  assignee_id: "",
};

const STATUSES: { value: FollowUpStatusDto; label: string }[] = [
  { value: "TODO", label: "To Do" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "DONE", label: "Done" },
];

const statusLabel = (status: FollowUpStatusDto) =>
  STATUSES.find((item) => item.value === status)?.label ?? status;

const dateInputValue = (value: string | null) =>
  value ? value.slice(0, 10) : "";

const formatDueDate = (value: string | null) => {
  if (!value) return "Tanpa tenggat";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Tanggal tidak valid";
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Terjadi kesalahan. Silakan coba lagi.";

export const FollowUpScreen: React.FC<FollowUpScreenProps> = ({
  searchQuery,
  onSearchQueryChange,
  onPendingTasksCountChange,
}) => {
  const [followUps, setFollowUps] = React.useState<FollowUpDto[]>([]);
  const [users, setUsers] = React.useState<UserDto[]>([]);
  const [isUsersLoading, setIsUsersLoading] = React.useState(true);
  const [usersError, setUsersError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isLoadingMore, setIsLoadingMore] = React.useState(false);
  const [hasMore, setHasMore] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [reloadKey, setReloadKey] = React.useState(0);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [actionError, setActionError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);
  const [activeTab, setActiveTab] = React.useState<"tasks" | "chat">("tasks");
  const [selectedFollowUpId, setSelectedFollowUpId] = React.useState<string | null>(
    null,
  );
  const [selectedFollowUpSnapshot, setSelectedFollowUpSnapshot] =
    React.useState<FollowUpDto | null>(null);
  const [isFollowUpDialogOpen, setIsFollowUpDialogOpen] = React.useState(false);
  const [editingFollowUp, setEditingFollowUp] = React.useState<FollowUpDto | null>(
    null,
  );
  const [followUpForm, setFollowUpForm] =
    React.useState<FollowUpForm>(EMPTY_FORM);
  const [isSaving, setIsSaving] = React.useState(false);
  const [newTaskTitle, setNewTaskTitle] = React.useState("");
  const [editingTaskId, setEditingTaskId] = React.useState<string | null>(null);
  const [editingTaskTitle, setEditingTaskTitle] = React.useState("");
  const [isTaskSaving, setIsTaskSaving] = React.useState(false);
  const [chatMessages, setChatMessages] =
    React.useState<ChatReminderMessage[]>(mockChatMessages);
  const [inputMessage, setInputMessage] = React.useState("");

  const selectedFollowUp =
    followUps.find((item) => item.id === selectedFollowUpId) ??
    selectedFollowUpSnapshot;

  React.useEffect(() => {
    let active = true;
    usersApi
      .getUsers({ page: 1, limit: 100 })
      .then((response) => {
        if (!response.success) {
          throw new Error(response.message || "Daftar pengguna gagal dimuat.");
        }
        if (active) {
          setUsers(response.data);
          setUsersError(null);
        }
      })
      .catch((error: unknown) => {
        if (!active) return;
        console.error("Gagal memuat pengguna untuk PIC follow-up:", error);
        setUsersError(getErrorMessage(error));
      })
      .finally(() => {
        if (active) setIsUsersLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    if (activeTab !== "tasks") return;
    let active = true;
    const timer = window.setTimeout(async () => {
      const currentPage = page;
      if (currentPage === 1) setIsLoading(true);
      else setIsLoadingMore(true);
      try {
        const response = await followUpsApi.getFollowUps({
          page: currentPage,
          limit: 30,
          search: searchQuery.trim(),
        });
        if (!response.success) {
          throw new Error(response.message || "Daftar follow-up gagal dimuat.");
        }
        if (!active) return;
        setFollowUps((current) => {
          if (currentPage === 1) return response.data;
          const existingIds = new Set(current.map((item) => item.id));
          return [...current, ...response.data.filter((item) => !existingIds.has(item.id))];
        });
        setHasMore(response.meta.hasNextPage);
        setLoadError(null);
      } catch (error) {
        if (!active) return;
        console.error("Gagal memuat follow-up:", error);
        setLoadError(getErrorMessage(error));
      } finally {
        if (active) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    }, 250);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [activeTab, page, reloadKey, searchQuery]);

  const refreshFollowUps = () => {
    setPage(1);
    setReloadKey((key) => key + 1);
    onPendingTasksCountChange();
  };

  const openCreateFollowUp = () => {
    setEditingFollowUp(null);
    setFollowUpForm(EMPTY_FORM);
    setActionError(null);
    setIsFollowUpDialogOpen(true);
  };

  const openEditFollowUp = (followUp: FollowUpDto) => {
    setEditingFollowUp(followUp);
    setFollowUpForm({
      title: followUp.title,
      meeting_title: followUp.meeting_title ?? "",
      description: followUp.description ?? "",
      priority: followUp.priority,
      status: followUp.status,
      due_date: dateInputValue(followUp.due_date),
      assignee_id: followUp.assignee_id ?? "",
    });
    setActionError(null);
    setIsFollowUpDialogOpen(true);
  };

  const saveFollowUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setActionError(null);
    setNotice(null);
    const payload: CreateFollowUpDto = {
      title: followUpForm.title.trim(),
      meeting_title: followUpForm.meeting_title.trim() || null,
      description: followUpForm.description.trim() || null,
      priority: followUpForm.priority,
      status: followUpForm.status,
      due_date: followUpForm.due_date
        ? `${followUpForm.due_date}T00:00:00.000Z`
        : null,
      assignee_id: followUpForm.assignee_id || null,
    };

    try {
      const response = editingFollowUp
        ? await followUpsApi.updateFollowUp(editingFollowUp.id, payload)
        : await followUpsApi.createFollowUp(payload);
      if (!response.success) {
        throw new Error(response.message || "Follow-up gagal disimpan.");
      }
      setIsFollowUpDialogOpen(false);
      setNotice(editingFollowUp ? "Follow-up berhasil diperbarui." : "Follow-up berhasil dibuat.");
      refreshFollowUps();
    } catch (error) {
      console.error("Gagal menyimpan follow-up:", error);
      setActionError(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  const deleteFollowUp = async (followUp: FollowUpDto) => {
    if (!window.confirm(`Hapus follow-up "${followUp.title}" beserta task-nya?`)) {
      return;
    }
    setActionError(null);
    setNotice(null);
    try {
      const response = await followUpsApi.deleteFollowUp(followUp.id);
      if (!response.success) {
        throw new Error(response.message || "Follow-up gagal dihapus.");
      }
      if (selectedFollowUpId === followUp.id) {
        setSelectedFollowUpId(null);
        setSelectedFollowUpSnapshot(null);
      }
      setNotice("Follow-up berhasil dihapus.");
      refreshFollowUps();
    } catch (error) {
      console.error("Gagal menghapus follow-up:", error);
      setActionError(getErrorMessage(error));
    }
  };

  const addTask = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedFollowUp || !newTaskTitle.trim()) return;
    setIsTaskSaving(true);
    setActionError(null);
    try {
      const response = await tasksApi.createTask({
        follow_up_id: selectedFollowUp.id,
        title: newTaskTitle.trim(),
      });
      if (!response.success) {
        throw new Error(response.message || "Task gagal dibuat.");
      }
      setNewTaskTitle("");
      setNotice("Task berhasil dibuat.");
      refreshFollowUps();
    } catch (error) {
      console.error("Gagal membuat task:", error);
      setActionError(getErrorMessage(error));
    } finally {
      setIsTaskSaving(false);
    }
  };

  const toggleTask = async (taskId: string, isCompleted: boolean) => {
    setActionError(null);
    try {
      const response = await tasksApi.updateTask(taskId, {
        is_completed: !isCompleted,
      });
      if (!response.success) {
        throw new Error(response.message || "Status task gagal diperbarui.");
      }
      refreshFollowUps();
    } catch (error) {
      console.error("Gagal memperbarui status task:", error);
      setActionError(getErrorMessage(error));
    }
  };

  const saveTaskTitle = async (taskId: string) => {
    if (!editingTaskTitle.trim()) return;
    setIsTaskSaving(true);
    setActionError(null);
    try {
      const response = await tasksApi.updateTask(taskId, {
        title: editingTaskTitle.trim(),
      });
      if (!response.success) {
        throw new Error(response.message || "Task gagal diperbarui.");
      }
      setEditingTaskId(null);
      setEditingTaskTitle("");
      setNotice("Task berhasil diperbarui.");
      refreshFollowUps();
    } catch (error) {
      console.error("Gagal memperbarui task:", error);
      setActionError(getErrorMessage(error));
    } finally {
      setIsTaskSaving(false);
    }
  };

  const deleteTask = async (taskId: string, title: string) => {
    if (!window.confirm(`Hapus task "${title}"?`)) return;
    setActionError(null);
    try {
      const response = await tasksApi.deleteTask(taskId);
      if (!response.success) {
        throw new Error(response.message || "Task gagal dihapus.");
      }
      setNotice("Task berhasil dihapus.");
      refreshFollowUps();
    } catch (error) {
      console.error("Gagal menghapus task:", error);
      setActionError(getErrorMessage(error));
    }
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    const userMessage: ChatReminderMessage = {
      id: `msg-${Date.now()}`,
      sender: "User",
      text: inputMessage,
      timestamp: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setChatMessages((current) => [...current, userMessage]);
    const promptText = inputMessage;
    setInputMessage("");
    window.setTimeout(() => {
      const botMessage: ChatReminderMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: "JunAI Bot",
        text: `Instruksi "${promptText}" diterima. Buat follow-up dari tab Daftar Follow-up agar tugas tersimpan di workspace.`,
        timestamp: new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setChatMessages((current) => [...current, botMessage]);
    }, 500);
  };

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl space-y-5 pb-16">
      <div className="flex flex-col gap-3 border-b border-zinc-800 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 gap-1 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab("tasks")}
            className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === "tasks"
                ? "border border-zinc-800 bg-zinc-900 text-zinc-100"
                : "text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300"
            }`}
          >
            <CheckSquare className="h-3.5 w-3.5" />
            Follow-up &amp; Task
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("chat")}
            className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === "chat"
                ? "border border-zinc-800 bg-zinc-900 text-zinc-100"
                : "text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300"
            }`}
          >
            <Bot className="h-3.5 w-3.5" />
            Chat Reminder
          </button>
        </div>
        {activeTab === "tasks" && (
          <Button
            type="button"
            onClick={openCreateFollowUp}
            className="h-9 w-full shrink-0 bg-zinc-50 text-xs font-medium text-zinc-950 hover:bg-zinc-200 sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            Tambah Follow-up
          </Button>
        )}
      </div>

      <Input
        icon={<Search className="h-3.5 w-3.5" />}
        value={searchQuery}
        onChange={(event) => {
          setPage(1);
          onSearchQueryChange(event.target.value);
        }}
        placeholder={
          activeTab === "tasks"
            ? "Cari follow-up berdasarkan judul, PIC, atau meeting..."
            : "Cari pesan reminder..."
        }
        aria-label={activeTab === "tasks" ? "Cari follow-up" : "Cari pesan reminder"}
      />

      {(actionError || loadError || notice) && (
        <div
          role={actionError || loadError ? "alert" : "status"}
          className={`rounded-md border px-3 py-2 text-xs ${
            actionError || loadError
              ? "border-red-900 bg-red-950/30 text-red-300"
              : "border-emerald-900 bg-emerald-950/20 text-emerald-300"
          }`}
        >
          {actionError || loadError || notice}
        </div>
      )}

      {activeTab === "tasks" ? (
        <div className="space-y-4">
          {isLoading && followUps.length === 0 ? (
            <p role="status" className="py-12 text-center text-xs text-zinc-500">
              Memuat follow-up...
            </p>
          ) : loadError && followUps.length === 0 ? (
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-8 text-center">
              <p className="text-sm text-zinc-300">Data follow-up belum dapat dimuat.</p>
              <Button
                type="button"
                variant="outline"
                className="mt-4"
                onClick={() => setReloadKey((key) => key + 1)}
              >
                Coba lagi
              </Button>
            </div>
          ) : followUps.length === 0 ? (
            <div className="rounded-lg border border-dashed border-zinc-800 p-8 text-center">
              <CheckSquare className="mx-auto mb-3 h-6 w-6 text-zinc-500" />
              <p className="text-sm font-medium text-zinc-200">Belum ada follow-up</p>
              <p className="mt-1 text-xs text-zinc-500">
                Tambahkan follow-up baru untuk mulai mengelola pekerjaan.
              </p>
            </div>
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-3">
              {STATUSES.map((column) => {
                const columnFollowUps = followUps.filter(
                  (item) => item.status === column.value,
                );
                return (
                  <section key={column.value} className="min-w-0 space-y-3">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                        {column.label}
                      </h3>
                      <Badge variant="outline" className="border-zinc-800 text-[10px]">
                        {columnFollowUps.length}
                      </Badge>
                    </div>
                    {columnFollowUps.length === 0 ? (
                      <p className="rounded-md border border-dashed border-zinc-800 px-3 py-5 text-center text-[11px] text-zinc-600">
                        Tidak ada follow-up
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {columnFollowUps.map((followUp) => {
                          const completedTasks = followUp.tasks.filter(
                            (task) => task.is_completed,
                          ).length;
                          return (
                            <Card
                              key={followUp.id}
                              onClick={() => {
                                setSelectedFollowUpId(followUp.id);
                                setSelectedFollowUpSnapshot(followUp);
                                setNewTaskTitle("");
                                setActionError(null);
                              }}
                              className="min-w-0 cursor-pointer space-y-2 p-3.5 shadow-xs transition-colors hover:border-zinc-700"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <Badge
                                  variant={
                                    followUp.priority === "HIGH"
                                      ? "destructive"
                                      : followUp.priority === "MEDIUM"
                                        ? "warning"
                                        : "secondary"
                                  }
                                  className="shrink-0 px-1.5 py-0 text-[9px]"
                                >
                                  {followUp.priority}
                                </Badge>
                                <div className="flex shrink-0 items-center gap-1">
                                  <span className="text-[10px] text-zinc-500">
                                    {completedTasks}/{followUp.tasks.length} task
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Edit ${followUp.title}`}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      openEditFollowUp(followUp);
                                    }}
                                    className="rounded p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-100"
                                  >
                                    <Edit2 className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Hapus ${followUp.title}`}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      void deleteFollowUp(followUp);
                                    }}
                                    className="rounded p-1 text-zinc-500 hover:bg-red-950/60 hover:text-red-300"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                              <h4 className="break-words text-xs font-medium leading-snug text-zinc-200">
                                {followUp.title}
                              </h4>
                              <p className="truncate text-[11px] font-mono text-zinc-500">
                                Meeting: {followUp.meeting_title || "Tidak terkait"}
                              </p>
                              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-zinc-800 pt-2 text-[11px] font-mono text-zinc-500">
                                <span className="flex min-w-0 items-center gap-1 truncate">
                                  <UserIcon className="h-3 w-3 shrink-0" />
                                  {followUp.assignee?.username ?? "Belum ditentukan"}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {formatDueDate(followUp.due_date)}
                                </span>
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}

          {hasMore && (
            <div className="flex justify-center">
              <Button
                type="button"
                variant="outline"
                disabled={isLoadingMore}
                onClick={() => setPage((current) => current + 1)}
              >
                {isLoadingMore ? "Memuat..." : "Muat lebih banyak"}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <Card className="mx-auto w-full max-w-2xl shadow-md">
          <CardHeader className="border-b border-zinc-800 pb-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-700 bg-zinc-800 text-zinc-200">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-xs">JunAI Reminder Assistant</CardTitle>
                  <CardDescription>
                    Catat instruksi, lalu simpan follow-up dari daftar task.
                  </CardDescription>
                </div>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Siap
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-3">
            <div className="h-80 space-y-2.5 overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
              {chatMessages
                .filter((message) =>
                  `${message.sender} ${message.text} ${message.timestamp}`
                    .toLowerCase()
                    .includes(searchQuery.trim().toLowerCase()),
                )
                .map((message) => {
                  const isBot = message.sender === "JunAI Bot";
                  return (
                    <div
                      key={message.id}
                      className={`flex items-start gap-2 ${isBot ? "" : "flex-row-reverse"}`}
                    >
                      <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                          isBot
                            ? "border border-zinc-700 bg-zinc-800 text-zinc-200"
                            : "bg-zinc-200 text-zinc-950"
                        }`}
                      >
                        {isBot ? "J" : "U"}
                      </div>
                      <div
                        className={`max-w-[85%] space-y-1 rounded-lg border p-2.5 text-xs sm:max-w-md ${
                          isBot
                            ? "border-zinc-800 bg-zinc-900 text-zinc-200"
                            : "border-zinc-700 bg-zinc-800 text-zinc-100"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-500">
                          <span className="font-semibold text-zinc-400">
                            {message.sender}
                          </span>
                          <span>{message.timestamp}</span>
                        </div>
                        <p className="break-words text-[11px] leading-relaxed text-zinc-300">
                          {message.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
            <form
              className="flex items-center gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                handleSendMessage();
              }}
            >
              <Input
                placeholder="Tulis instruksi reminder..."
                value={inputMessage}
                onChange={(event) => setInputMessage(event.target.value)}
              />
              <Button
                type="submit"
                aria-label="Kirim instruksi"
                disabled={!inputMessage.trim()}
                className="h-8 shrink-0 bg-zinc-50 px-3 text-zinc-950 hover:bg-zinc-200"
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <Dialog
        open={isFollowUpDialogOpen}
        onOpenChange={setIsFollowUpDialogOpen}
      >
        <DialogContent onClose={() => setIsFollowUpDialogOpen(false)}>
          <form onSubmit={saveFollowUp}>
            <DialogHeader>
              <DialogTitle>
                {editingFollowUp ? "Edit Follow-up" : "Tambah Follow-up"}
              </DialogTitle>
              <DialogDescription>
                Atur detail, PIC, tenggat, dan status pekerjaan.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Judul</span>
                <Input
                  autoFocus
                  value={followUpForm.title}
                  onChange={(event) =>
                    setFollowUpForm((form) => ({ ...form, title: event.target.value }))
                  }
                  maxLength={255}
                  required
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">
                  Meeting terkait <span className="text-zinc-500">(opsional)</span>
                </span>
                <Input
                  value={followUpForm.meeting_title}
                  onChange={(event) =>
                    setFollowUpForm((form) => ({
                      ...form,
                      meeting_title: event.target.value,
                    }))
                  }
                  maxLength={255}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Deskripsi</span>
                <Textarea
                  value={followUpForm.description}
                  onChange={(event) =>
                    setFollowUpForm((form) => ({
                      ...form,
                      description: event.target.value,
                    }))
                  }
                  maxLength={5000}
                />
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-300">PIC</span>
                  <select
                    value={followUpForm.assignee_id}
                    onChange={(event) =>
                      setFollowUpForm((form) => ({
                        ...form,
                        assignee_id: event.target.value,
                      }))
                    }
                    className="h-9 w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 text-xs text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
                  >
                    <option value="">Belum ditentukan</option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.username}
                      </option>
                    ))}
                  </select>
                  {isUsersLoading && (
                    <span className="text-[10px] text-zinc-500">Memuat pengguna...</span>
                  )}
                  {usersError && (
                    <span role="alert" className="text-[10px] text-red-400">
                      PIC tidak dapat dimuat: {usersError}
                    </span>
                  )}
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-300">Tenggat</span>
                  <Input
                    type="date"
                    value={followUpForm.due_date}
                    onChange={(event) =>
                      setFollowUpForm((form) => ({
                        ...form,
                        due_date: event.target.value,
                      }))
                    }
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-300">Prioritas</span>
                  <select
                    value={followUpForm.priority}
                    onChange={(event) =>
                      setFollowUpForm((form) => ({
                        ...form,
                        priority: event.target.value as FollowUpPriorityDto,
                      }))
                    }
                    className="h-9 w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 text-xs text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
                  >
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LOW">Low</option>
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-300">Status</span>
                  <select
                    value={followUpForm.status}
                    onChange={(event) =>
                      setFollowUpForm((form) => ({
                        ...form,
                        status: event.target.value as FollowUpStatusDto,
                      }))
                    }
                    className="h-9 w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 text-xs text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
                  >
                    {STATUSES.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
            {actionError && (
              <p role="alert" className="mt-3 text-xs text-red-400">
                {actionError}
              </p>
            )}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsFollowUpDialogOpen(false)}
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="bg-zinc-50 text-zinc-950 hover:bg-zinc-200"
              >
                {isSaving ? "Menyimpan..." : "Simpan"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!selectedFollowUp}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedFollowUpId(null);
            setSelectedFollowUpSnapshot(null);
            setEditingTaskId(null);
            setNewTaskTitle("");
            setActionError(null);
          }
        }}
      >
        <DialogContent
          className="max-w-2xl"
          onClose={() => {
            setSelectedFollowUpId(null);
            setSelectedFollowUpSnapshot(null);
            setEditingTaskId(null);
            setNewTaskTitle("");
            setActionError(null);
          }}
        >
          {selectedFollowUp && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="outline" className="border-zinc-800 text-[10px]">
                    {statusLabel(selectedFollowUp.status)}
                  </Badge>
                  <span className="text-xs font-mono text-zinc-500">
                    Tenggat: {formatDueDate(selectedFollowUp.due_date)}
                  </span>
                </div>
                <DialogTitle className="mt-2 break-words text-sm">
                  {selectedFollowUp.title}
                </DialogTitle>
                <DialogDescription>
                  {selectedFollowUp.meeting_title
                    ? `Meeting: ${selectedFollowUp.meeting_title} • `
                    : ""}
                  PIC: {selectedFollowUp.assignee?.username ?? "Belum ditentukan"}
                </DialogDescription>
              </DialogHeader>

              {selectedFollowUp.description && (
                <p className="mb-4 whitespace-pre-wrap break-words text-xs leading-relaxed text-zinc-400">
                  {selectedFollowUp.description}
                </p>
              )}

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Task Checklist ({selectedFollowUp.tasks.length})
                  </h3>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      openEditFollowUp(selectedFollowUp);
                      setSelectedFollowUpId(null);
                      setSelectedFollowUpSnapshot(null);
                    }}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit Follow-up
                  </Button>
                </div>
                <div className="max-h-64 space-y-1.5 overflow-y-auto">
                  {selectedFollowUp.tasks.length === 0 ? (
                    <p className="rounded-md border border-dashed border-zinc-800 p-4 text-center text-xs text-zinc-500">
                      Belum ada task. Tambahkan task pertama di bawah.
                    </p>
                  ) : (
                    selectedFollowUp.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex min-w-0 items-start gap-2 rounded-md border border-zinc-800 bg-zinc-900/40 p-2"
                      >
                        <button
                          type="button"
                          aria-label={
                            task.is_completed
                              ? `Tandai ${task.title} belum selesai`
                              : `Tandai ${task.title} selesai`
                          }
                          onClick={() => void toggleTask(task.id, task.is_completed)}
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            task.is_completed
                              ? "border-zinc-200 bg-zinc-200 text-zinc-950"
                              : "border-zinc-700 bg-zinc-900"
                          }`}
                        >
                          {task.is_completed && <CheckCircle2 className="h-3 w-3" />}
                        </button>
                        {editingTaskId === task.id ? (
                          <form
                            className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row"
                            onSubmit={(event) => {
                              event.preventDefault();
                              void saveTaskTitle(task.id);
                            }}
                          >
                            <Input
                              autoFocus
                              value={editingTaskTitle}
                              maxLength={255}
                              onChange={(event) => setEditingTaskTitle(event.target.value)}
                              className="h-7 min-w-0 flex-1"
                              required
                            />
                            <div className="flex gap-1">
                              <Button type="submit" size="sm" disabled={isTaskSaving}>
                                Simpan
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => setEditingTaskId(null)}
                              >
                                Batal
                              </Button>
                            </div>
                          </form>
                        ) : (
                          <>
                            <span
                              className={`min-w-0 flex-1 break-words text-[11px] ${
                                task.is_completed
                                  ? "text-zinc-500 line-through"
                                  : "text-zinc-300"
                              }`}
                            >
                              {task.title}
                            </span>
                            <div className="flex shrink-0 items-center gap-1">
                              <button
                                type="button"
                                aria-label={`Edit task ${task.title}`}
                                onClick={() => {
                                  setEditingTaskId(task.id);
                                  setEditingTaskTitle(task.title);
                                }}
                                className="rounded p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-100"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Hapus task ${task.title}`}
                                onClick={() => void deleteTask(task.id, task.title)}
                                className="rounded p-1 text-zinc-500 hover:bg-red-950/60 hover:text-red-300"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    ))
                  )}
                </div>
                <form className="flex min-w-0 items-center gap-2" onSubmit={addTask}>
                  <Input
                    value={newTaskTitle}
                    onChange={(event) => setNewTaskTitle(event.target.value)}
                    placeholder="Tulis task baru..."
                    maxLength={255}
                    required
                  />
                  <Button
                    type="submit"
                    aria-label="Tambah task"
                    disabled={isTaskSaving || !newTaskTitle.trim()}
                    className="h-8 shrink-0 bg-zinc-50 px-3 text-zinc-950 hover:bg-zinc-200"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </form>
              </div>

              {actionError && (
                <p role="alert" className="mt-3 text-xs text-red-400">
                  {actionError}
                </p>
              )}
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSelectedFollowUpId(null);
                    setSelectedFollowUpSnapshot(null);
                    setEditingTaskId(null);
                    setNewTaskTitle("");
                    setActionError(null);
                  }}
                >
                  Tutup
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <div className="flex flex-col justify-between gap-2 border-t border-zinc-800 pt-3 text-[10px] text-zinc-500 sm:flex-row sm:items-center">
        <span>JunAI • Follow-up &amp; Task</span>
        <span className="font-mono">Workspace task management</span>
      </div>
    </div>
  );
};
