/** @format */

import {
  CreateReminderDto,
  createRemindersApi,
  ReminderDto,
} from "@/services/api";
import { MeetingPlatform, ScheduleItem, UserRole } from "@/types";
import { canManageWorkspace } from "@/lib/permissions";
import { useEffect, useState } from "react";

export function useSchedulePresenter(
  currentRole: UserRole,
  userId: string | null,
) {
  const [schedules, setSchedules] = useState<ReminderDto[] | []>([]);
  const now = new Date();
  const [currentMonthDate, setCurrentMonthDate] = useState<Date>(
    () => new Date(now.getFullYear(), now.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState<number>(() => now.getDate());

  // Modals (S-30, S-33, S-34)
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showReminderSettings, setShowReminderSettings] = useState(false);
  const [showReminderHistory, setShowReminderHistory] = useState(false);

  // Form State for S-30
  const [newTitle, setNewTitle] = useState("");
  const [newPlatform, setNewPlatform] = useState<MeetingPlatform>("Discord");
  const [newActivityType] = useState<ScheduleItem["type"]>("KICK_OFF");
  const [newReminderType, setNewReminderType] = useState<string>("KICK_OFF");
  const [newOffset, setNewOffset] = useState("10 Menit Sebelumnya");
  const [newReminderDate, setNewReminderDate] = useState<Date>(
    () => new Date(),
  );
  const [newReminderTime, setNewReminderTime] = useState<string>("09:00");
  const [isCreatingReminder, setIsCreatingReminder] = useState<boolean>(false);
  const [createReminderError, setCreateReminderError] = useState<string | null>(
    null,
  );

  // for modal
  const [enabledCreateDatePicker, setEnabledCreateDatePicker] =
    useState<boolean>(false);

  const [currentMonthDateModal, setCurrentMonthDateModal] = useState<Date>(
    () => new Date(now.getFullYear(), now.getMonth(), 1),
  );
  const canCreateSchedule = canManageWorkspace(currentRole);

  const reminderAPI = createRemindersApi();

  const handleCalendarSelectModal = (date: Date | undefined) => {
    if (!date) return;
    setNewReminderDate(date);
    setCurrentMonthDateModal(new Date(date.getFullYear(), date.getMonth(), 1));
    setEnabledCreateDatePicker(false);
  };

  const handleResetModalDate = () => {
    const today = new Date();
    setNewReminderDate(today);
    setCurrentMonthDateModal(
      new Date(today.getFullYear(), today.getMonth(), 1),
    );
    setEnabledCreateDatePicker(false);
  };

  const mapReminderTypeToEnum = (type: string): CreateReminderDto["type"] => {
    const normalized = type.toUpperCase().replace(/\s+/g, "_");
    if (normalized === "KICK_OFF" || normalized === "KICKOFF") {
      return "KICK_OFF" as unknown as CreateReminderDto["type"];
    }
    if (normalized === "DEADLINE") {
      return "DEADLINE" as unknown as CreateReminderDto["type"];
    }
    if (normalized === "FOLLOW_UP") {
      return "FOLLOW_UP" as unknown as CreateReminderDto["type"];
    }
    return "CUSTOM" as unknown as CreateReminderDto["type"];
  };

  const handleCreateReminder = async () => {
    if (!canCreateSchedule) {
      setCreateReminderError("Role Anda tidak diizinkan membuat jadwal.");
      return;
    }

    if (!newTitle.trim()) {
      setCreateReminderError("Judul kegiatan wajib diisi.");
      return;
    }

    if (!userId) {
      setCreateReminderError("Sesi login tidak valid. Silakan login kembali.");
      return;
    }

    setCreateReminderError(null);
    setIsCreatingReminder(true);

    try {
      const [hoursStr, minsStr] = newReminderTime.split(":");
      const targetDate = new Date(newReminderDate);
      targetDate.setHours(Number(hoursStr) || 9, Number(minsStr) || 0, 0, 0);

      const remainderField: CreateReminderDto = {
        title: newTitle.trim(),
        timeline_activity: targetDate.toISOString(),
        type: mapReminderTypeToEnum(newReminderType),
        user_id: userId,
      };

      const response = await reminderAPI.createReminder(remainderField);

      if (!response.success) {
        setCreateReminderError(
          response.message || "Gagal menyimpan jadwal rapat.",
        );
        return;
      }

      await retrieveAllSchedulers();
      setCurrentMonthDate(
        new Date(targetDate.getFullYear(), targetDate.getMonth(), 1),
      );
      setSelectedDate(targetDate.getDate());
      setNewTitle("");
      setShowCreateModal(false);
    } catch (error: any) {
      console.error("Create reminder error:", error);
      setCreateReminderError(
        error?.userMessage ||
          error?.message ||
          "Terjadi kesalahan saat menyimpan jadwal.",
      );
    } finally {
      setIsCreatingReminder(false);
    }
  };

  const retrieveAllSchedulers = async () => {
    try {
      const response = await reminderAPI.getReminders();

      if (!response.success) {
        console.log("Failed to fetch all Schedulers Data!");
        return;
      }

      const { data } = response;

      console.log("Data : ", data);
      setSchedules(data);
    } catch (error) {
      console.error("Internal Server Error : ", error);
    }
  };

  useEffect(() => {
    const handleRetriveData = async () => {
      await retrieveAllSchedulers();
    };

    console.log("Retrive Data SuccessFully");

    handleRetriveData();
  }, []);

  return {
    schedules,
    currentMonthDate,
    selectedDate,
    showCreateModal,
    showReminderHistory,
    showReminderSettings,
    newTitle,
    newPlatform,
    newActivityType,
    newReminderType,
    newOffset,
    newReminderDate,
    newReminderTime,
    isCreatingReminder,
    createReminderError,
    enabledCreateDatePicker,
    currentMonthDateModal,

    canCreateSchedule,

    setCurrentMonthDateModal,
    setEnabledCreateDatePicker,
    setSchedules,
    setCurrentMonthDate,
    setSelectedDate,
    setShowCreateModal,
    setShowReminderHistory,
    setShowReminderSettings,
    setNewTitle,
    setNewPlatform,
    setNewReminderType,
    setNewOffset,
    setNewReminderTime,
    setCreateReminderError,

    handleCreateReminder,
    handleCalendarSelectModal,
    handleResetModalDate,
  };
}
