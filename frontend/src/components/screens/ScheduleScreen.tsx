import React, { useState } from "react";

import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  Bell,
  Users,
  Search,
  ChevronLeft,
  ChevronRight,
  Sliders,
  History,
} from "lucide-react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

import type { UserRole } from "@/types";
import { useSchedulePresenter } from "@/presenter/useSchedulePresenter";
import { ReminderDto } from "@/services/api";

interface ScheduleScreenProps {
  currentRole: UserRole;
  userId: string | null;
  onStartRecorder: () => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
}

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({
  currentRole,
  userId,
  onStartRecorder,
  searchQuery,
  onSearchQueryChange,
}) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const {
    newOffset,
    newReminderType,
    newTitle,
    newReminderDate,
    newReminderTime,
    isCreatingReminder,
    createReminderError,
    schedules,
    currentMonthDate,
    selectedDate,

    enabledCreateDatePicker,

    setEnabledCreateDatePicker,
    setNewOffset,
    setNewReminderType,
    setNewTitle,
    setNewReminderTime,
    setCreateReminderError,
    setCurrentMonthDate,
    setSelectedDate,
    setShowCreateModal,
    setShowReminderHistory,
    setShowReminderSettings,

    showCreateModal,
    showReminderHistory,
    showReminderSettings,

    handleCreateReminder,
    handleCalendarSelectModal,
    handleResetModalDate,

    currentMonthDateModal,
    setCurrentMonthDateModal,

    canCreateSchedule,
  } = useSchedulePresenter(currentRole, userId);

  const now = new Date();
  const activeYear = currentMonthDate.getFullYear();
  const activeMonth = currentMonthDate.getMonth();
  const isCurrentMonth =
    activeYear === now.getFullYear() && activeMonth === now.getMonth();

  const daysInMonth = new Date(activeYear, activeMonth + 1, 0).getDate();
  const firstDayOffset =
    (new Date(activeYear, activeMonth, 1).getDay() + 6) % 7;

  const activeMonthLabel = currentMonthDate.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
  const shortMonthLabel = currentMonthDate.toLocaleDateString("id-ID", {
    month: "short",
  });

  const handlePrevMonth = () => {
    setCurrentMonthDate(new Date(activeYear, activeMonth - 1, 1));
    setSelectedDate(1);
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(new Date(activeYear, activeMonth + 1, 1));
    setSelectedDate(1);
  };

  const handleResetToCurrentMonth = () => {
    const today = new Date();
    setCurrentMonthDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today.getDate());
    setIsDatePickerOpen(false);
  };

  const handleCalendarSelect = (date: Date | undefined) => {
    if (!date) return;
    setCurrentMonthDate(new Date(date.getFullYear(), date.getMonth(), 1));
    setSelectedDate(date.getDate());
    setIsDatePickerOpen(false);
  };

  const monthSchedules = schedules.filter((activity: ReminderDto) => {
    const d = new Date(activity.timeline_activity);
    const matchesSearch = [
      activity.title,
      activity.type,
      activity.timeline_activity,
    ].some((value) => String(value).toLowerCase().includes(searchQuery.trim().toLowerCase()));
    return (
      d.getMonth() === activeMonth &&
      d.getFullYear() === activeYear &&
      matchesSearch
    );
  });

  const selectedDaySchedules = monthSchedules.filter(
    (activity: ReminderDto) => {
      const d = new Date(activity.timeline_activity);
      return d.getDate() === selectedDate;
    },
  );

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-20">
      {/* S-29: Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-zinc-100">
            S-29: Kalender Jadwal &amp; Smart Reminder
          </h2>
          <p className="text-xs text-zinc-400">
            Jadwal kegiatan rapat dan konfigurasi pengingat bot otomatis di
            Discord / Zoom / Meet.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-52">
            <Input
              icon={<Search className="h-3.5 w-3.5" />}
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              placeholder="Cari jadwal..."
              aria-label="Cari jadwal meeting"
            />
          </div>
          <Button
            onClick={() => setShowReminderHistory(true)}
            variant="outline"
            size="sm"
            className="text-xs gap-1.5"
          >
            <History className="h-3.5 w-3.5 text-zinc-400" /> S-34 Riwayat
          </Button>
          <Button
            onClick={() => setShowReminderSettings(true)}
            variant="outline"
            size="sm"
            className="text-xs gap-1.5"
          >
            <Sliders className="h-3.5 w-3.5 text-zinc-400" /> S-33 Pengaturan
          </Button>
          {canCreateSchedule && (
            <Button
              onClick={() => setShowCreateModal(true)}
              size="sm"
              className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-xs font-medium gap-1.5 shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" /> S-30 Buat Jadwal
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 Cols: Interactive Calendar Grid */}
        <div className="lg:col-span-2 space-y-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-zinc-850">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-zinc-400" />
                <CardTitle className="text-sm capitalize">
                  {activeMonthLabel}
                </CardTitle>
                <Badge variant="outline" className="text-[10px] font-mono">
                  {monthSchedules.length} Meeting
                </Badge>
              </div>
              <div className="flex items-center gap-1 text-zinc-500">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="p-1 rounded hover:bg-zinc-900 text-zinc-300 cursor-pointer"
                  title="Bulan Sebelumnya"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>

                <Popover
                  open={isDatePickerOpen}
                  onOpenChange={setIsDatePickerOpen}
                >
                  <PopoverTrigger
                    render={
                      <button
                        type="button"
                        className="px-2 py-1 rounded hover:bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-200 font-mono flex items-center gap-1.5 cursor-pointer"
                        title="Pilih bulan atau tanggal meeting"
                      >
                        <CalendarIcon className="h-3 w-3 text-zinc-400" />
                        <span>
                          {isCurrentMonth ? "Bulan Ini" : shortMonthLabel}
                        </span>
                      </button>
                    }
                  />
                  <PopoverContent
                    align="end"
                    className="w-auto p-2 bg-zinc-950 border border-zinc-800 text-zinc-100"
                  >
                    <div className="flex items-center justify-between px-1 pb-2 border-b border-zinc-850 mb-1">
                      <span className="text-[11px] font-medium text-zinc-400">
                        Pilih Bulan &amp; Tanggal
                      </span>
                      {!isCurrentMonth && (
                        <button
                          type="button"
                          onClick={handleResetToCurrentMonth}
                          className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer"
                        >
                          Kembali ke Bulan Ini
                        </button>
                      )}
                    </div>
                    <Calendar
                      mode="single"
                      captionLayout="dropdown"
                      month={currentMonthDate}
                      onMonthChange={(m) => {
                        setCurrentMonthDate(
                          new Date(m.getFullYear(), m.getMonth(), 1),
                        );
                      }}
                      selected={new Date(activeYear, activeMonth, selectedDate)}
                      onSelect={handleCalendarSelect}
                      startMonth={new Date(2024, 0)}
                      endMonth={new Date(2030, 11)}
                    />
                  </PopoverContent>
                </Popover>

                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="p-1 rounded hover:bg-zinc-900 text-zinc-300 cursor-pointer"
                  title="Bulan Berikutnya"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </CardHeader>
            <CardContent className="pt-3">
              {/* Day Headers */}
              <div className="grid grid-cols-7 text-center text-[11px] font-medium text-zinc-500 mb-2 font-mono">
                <span>Sen</span>
                <span>Sel</span>
                <span>Rab</span>
                <span>Kam</span>
                <span>Jum</span>
                <span>Sab</span>
                <span>Min</span>
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOffset }, (_, i) => (
                  <div key={`empty-${i}`} className="h-12" />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                  (day) => {
                    const isSelected = selectedDate === day;

                    const dayActivities = monthSchedules.filter(
                      (activity: ReminderDto) => {
                        const activityDate = new Date(
                          activity.timeline_activity,
                        );
                        return activityDate.getDate() === day;
                      },
                    );

                    const hasEvents = dayActivities.length > 0;

                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDate(day)}
                        className={`h-12 p-1.5 rounded-md border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                          isSelected
                            ? "border-zinc-500 bg-zinc-900 shadow-xs"
                            : "border-zinc-850/80 bg-zinc-950 hover:border-zinc-700 hover:bg-zinc-900/40"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span
                            className={`text-xs font-mono ${
                              isSelected
                                ? "text-zinc-50 font-bold"
                                : "text-zinc-400"
                            }`}
                          >
                            {day}
                          </span>

                          {hasEvents && (
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                          )}
                        </div>

                        {hasEvents && (
                          <span className="text-[9px] text-zinc-400 truncate font-mono">
                            {dayActivities.length} Meeting
                          </span>
                        )}
                      </button>
                    );
                  },
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right 1 Col: S-31 Detail Jadwal Hari Ini */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3 border-b border-zinc-850">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs uppercase tracking-wider text-zinc-400">
                  Agenda Tanggal {selectedDate} {shortMonthLabel}
                </CardTitle>
                <Badge variant="outline" className="text-[10px] font-mono">
                  {selectedDaySchedules.length} Kegiatan
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5 pt-3">
              {selectedDaySchedules.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-500">
                  Tidak ada jadwal meeting pada {selectedDate}{" "}
                  {activeMonthLabel}.
                </div>
              ) : (
                selectedDaySchedules.map((sch) => (
                  <div
                    key={sch.id}
                    className="p-3 rounded-md border border-zinc-850 bg-zinc-900/40 hover:border-zinc-750 transition-colors space-y-1.5 group"
                  >
                    <div className="flex items-center justify-between">
                      <Badge
                        variant={
                          sch.platform === "Discord"
                            ? "discord"
                            : sch.platform === "Zoom"
                              ? "zoom"
                              : "gmeet"
                        }
                        className="text-[9px]"
                      >
                        {sch.platform}
                      </Badge>
                      <span className="text-[9px] font-mono text-zinc-400">
                        {sch.reminderType}
                      </span>
                    </div>

                    <h4 className="text-xs font-medium text-zinc-200">
                      {sch.title}
                    </h4>

                    <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-0.5 font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(sch.timeline_activity).toLocaleTimeString(
                          "id-ID",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}{" "}
                        WIB
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> {1}
                        {/* TODO PARTICIPANS FIX */}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-zinc-850 flex items-center justify-between">
                      <span className="text-[10px] text-zinc-500 flex items-center gap-1">
                        <Bell className="h-3 w-3 text-zinc-400" />{" "}
                        {sch.reminderOffset}
                      </span>
                      <Button
                        onClick={onStartRecorder}
                        size="sm"
                        variant="secondary"
                        className="text-[10px] h-6 px-2 font-medium"
                      >
                        Mulai
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* S-30: BUAT JADWAL MODAL */}
      <Dialog
        open={canCreateSchedule && showCreateModal}
        onOpenChange={(open) => {
          setShowCreateModal(open);
          if (!open) setCreateReminderError(null);
        }}
      >
        <DialogContent onClose={() => setShowCreateModal(false)}>
          <DialogHeader>
            <DialogTitle>S-30: Buat Jadwal Meeting Baru</DialogTitle>
            <DialogDescription>
              Atur judul rapat, platform, waktu, dan jenis reminder otomatis
              bot.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 my-2 text-xs">
            <div className="space-y-1">
              <label className="font-medium text-zinc-300">
                Judul Kegiatan
              </label>
              <Input
                placeholder="Contoh: Sprint Retro &amp; Architecture Sync"
                value={newTitle}
                onChange={(e) => {
                  setNewTitle(e.target.value);
                  if (createReminderError) setCreateReminderError(null);
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-medium text-zinc-300">Tanggal</label>

                <Popover
                  open={enabledCreateDatePicker}
                  onOpenChange={setEnabledCreateDatePicker}
                >
                  <PopoverTrigger
                    render={
                      <button
                        type="button"
                        className="w-full h-8 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 text-xs text-zinc-200 flex items-center justify-between hover:border-zinc-700 focus:outline-none cursor-pointer"
                        title="Pilih tanggal meeting"
                      >
                        <span className="truncate font-mono">
                          {newReminderDate.toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <CalendarIcon className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                      </button>
                    }
                  />
                  <PopoverContent
                    align="start"
                    className="z-[60] w-auto p-2 bg-zinc-950 border border-zinc-800 text-zinc-100"
                  >
                    <div className="flex items-center justify-between px-1 pb-2 border-b border-zinc-850 mb-1">
                      <span className="text-[11px] font-medium text-zinc-400">
                        Pilih Tanggal Meeting
                      </span>
                      <button
                        type="button"
                        onClick={handleResetModalDate}
                        className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer"
                      >
                        Hari Ini
                      </button>
                    </div>
                    <Calendar
                      mode="single"
                      captionLayout="dropdown"
                      month={currentMonthDateModal}
                      onMonthChange={(m) => {
                        setCurrentMonthDateModal(
                          new Date(m.getFullYear(), m.getMonth(), 1),
                        );
                      }}
                      selected={newReminderDate}
                      onSelect={handleCalendarSelectModal}
                      startMonth={new Date(2024, 0)}
                      endMonth={new Date(2030, 11)}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-zinc-300">
                  Jenis Reminder
                </label>
                <select
                  value={newReminderType}
                  onChange={(e) => setNewReminderType(e.target.value)}
                  className="w-full h-8 rounded-md border border-zinc-800 bg-zinc-900 px-2 text-xs text-zinc-200 focus:outline-none"
                >
                  <option value="KICK_OFF">Kick Off</option>
                  <option value="DEADLINE">Deadline</option>
                  <option value="FOLLOW_UP">Follow Up</option>
                  <option value="CUSTOM">Custom</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-medium text-zinc-300">
                  Waktu (WIB)
                </label>
                <Input
                  type="time"
                  value={newReminderTime}
                  onChange={(e) => setNewReminderTime(e.target.value)}
                  className="h-8 bg-zinc-900 border-zinc-800 text-xs font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-medium text-zinc-300">
                  Offset Pengingat
                </label>
                <Input
                  value={newOffset}
                  onChange={(e) => setNewOffset(e.target.value)}
                  placeholder="Contoh: 10 Menit Sebelumnya"
                  className="h-8 bg-zinc-900 border-zinc-800 text-xs"
                />
              </div>
            </div>

            {createReminderError && (
              <p className="text-[11px] text-red-400 bg-red-950/40 border border-red-900/60 rounded-md px-2.5 py-1.5">
                {createReminderError}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowCreateModal(false)}
              disabled={isCreatingReminder}
            >
              Batal
            </Button>
            <Button
              onClick={handleCreateReminder}
              disabled={isCreatingReminder}
              className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium"
            >
              {isCreatingReminder ? "Menyimpan..." : "Simpan Jadwal Rapat"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* S-33: PENGATURAN REMINDER MODAL */}
      <Dialog
        open={showReminderSettings}
        onOpenChange={setShowReminderSettings}
      >
        <DialogContent onClose={() => setShowReminderSettings(false)}>
          <DialogHeader>
            <DialogTitle>S-33: Pengaturan Reminder Bot</DialogTitle>
            <DialogDescription>
              Konfigurasi saluran pengiriman reminder untuk kegiatan kickoff dan
              deadline.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2.5 my-2 text-xs">
            <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-medium text-zinc-200">
                  Discord Bot Ping Mention
                </span>
                <span className="text-emerald-400 font-mono text-[11px]">
                  Aktif
                </span>
              </div>
              <p className="text-zinc-400 text-[11px]">
                Bot akan mem-mention role @everyone atau peserta di channel text
                terkait sebelum meeting dimulai.
              </p>
            </div>

            <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-medium text-zinc-200">
                  Email Digest Pengingat
                </span>
                <span className="text-emerald-400 font-mono text-[11px]">
                  Aktif
                </span>
              </div>
              <p className="text-zinc-400 text-[11px]">
                Ringkasan agenda harian dikirimkan setiap pukul 08:00 WIB.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowReminderSettings(false)}
            >
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* S-34: RIWAYAT REMINDER MODAL */}
      <Dialog open={showReminderHistory} onOpenChange={setShowReminderHistory}>
        <DialogContent onClose={() => setShowReminderHistory(false)}>
          <DialogHeader>
            <DialogTitle>S-34: Riwayat Pengiriman Reminder</DialogTitle>
            <DialogDescription>
              Catatan pesan pengingat yang berhasil didistribusikan ke peserta.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 my-2 text-xs max-h-56 overflow-y-auto">
            <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
              <div className="flex justify-between font-medium text-zinc-200">
                <span>Kickoff Reminder: Daily Standup Sync</span>
                <span className="text-[10px] text-zinc-500 font-mono">
                  08:50 WIB
                </span>
              </div>
              <p className="text-zinc-400 text-[11px] mt-0.5">
                Terkirim via Discord ke 6 partisipan.
              </p>
            </div>

            <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
              <div className="flex justify-between font-medium text-zinc-200">
                <span>Deadline Reminder: Project Alpha Sprint Review</span>
                <span className="text-[10px] text-zinc-500 font-mono">
                  Kemarin, 13:45 WIB
                </span>
              </div>
              <p className="text-zinc-400 text-[11px] mt-0.5">
                Terkirim via Discord &amp; In-App Notification.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowReminderHistory(false)}
            >
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Wireframe Reference */}
      <div className="pt-2 text-[10px] text-zinc-500 flex items-center justify-between border-t border-zinc-850">
        <span>JunAI • PRD V1.0.0 • Kalender S-29 sampai S-34</span>
        <span className="font-mono">Smart Reminder Sync</span>
      </div>
    </div>
  );
};
