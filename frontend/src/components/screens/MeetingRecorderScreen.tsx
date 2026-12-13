import React, { useState, useEffect, useRef } from "react";
import {
  Radio,
  Square,
  Pause,
  Play,
  Volume2,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  FileText,
  RotateCcw,
  Sliders,
  Users,
  Search,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/avatar-progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import type { MeetingPlatform } from "@/types";
import {
  discordApi,
  ApiError,
  DiscordStatusDto,
  DiscordVoiceChannelDto,
  DiscordVoiceMemberDto,
  MeetWiseDocumentDto,
} from "@/services/api";

interface MeetingRecorderScreenProps {
  onFinishAndOpenDoc: (docId: string) => void;
  onRecordingStateChange?: (isRecording: boolean) => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
}

type RecorderStep =
  | "choose_platform" // S-11
  | "setup_recorder" // S-12
  | "recording_active" // S-13
  | "audio_processing" // S-15
  | "transcription" // S-16
  | "generate_ai"; // S-17

export const MeetingRecorderScreen: React.FC<MeetingRecorderScreenProps> = ({
  onFinishAndOpenDoc,
  onRecordingStateChange,
  searchQuery,
  onSearchQueryChange,
}) => {
  const [currentStep, setCurrentStep] =
    useState<RecorderStep>("choose_platform");
  const [selectedPlatform, setSelectedPlatform] =
    useState<MeetingPlatform>("Discord");
  const [meetingTitle, setMeetingTitle] = useState(
    "Sprint Architecture Review & Roadmap",
  );
  const [voiceChannel, setVoiceChannel] = useState("");

  // Discord Bot State from Backend
  const [botStatus, setBotStatus] = useState<DiscordStatusDto | null>(null);
  const [isCheckingBot, setIsCheckingBot] = useState(false);
  const [botError, setBotError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isApiPending, setIsApiPending] = useState(false);
  const [selectedGuildId, setSelectedGuildId] = useState<string>("");
  const [selectedChannelId, setSelectedChannelId] = useState<string>("");
  const [voiceChannels, setVoiceChannels] = useState<DiscordVoiceChannelDto[]>(
    [],
  );
  const [isLoadingChannels, setIsLoadingChannels] = useState(false);
  const [channelLoadError, setChannelLoadError] = useState<string | null>(null);
  const [voiceMembers, setVoiceMembers] = useState<DiscordVoiceMemberDto[]>([]);
  const [isFetchingMembers, setIsFetchingMembers] = useState(false);
  const [memberLoadError, setMemberLoadError] = useState<string | null>(null);
  const channelRequestSequence = useRef(0);
  const memberRequestSequence = useRef(0);

  // Recording timer
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showStopConfirm, setShowStopConfirm] = useState(false); // S-14

  // Audio Processing states
  const [processingProgress, setProcessingProgress] = useState(0);
  const [aiGenProgress, setAiGenProgress] = useState(0);

  // Summarize meeting and Document creation state
  const [generatedDoc, setGeneratedDoc] = useState<MeetWiseDocumentDto | null>(
    null,
  );
  const [summaryData, setSummaryData] = useState<any>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summarizeError, setSummarizeError] = useState<string | null>(null);

  // Waveform bars simulation
  const [waveHeights, setWaveHeights] = useState<number[]>([
    15, 30, 45, 20, 60, 80, 40, 25, 55, 90, 70, 30, 45, 60, 20,
  ]);

  useEffect(() => {
    let timer: any;
    if (currentStep === "recording_active" && !isPaused) {
      onRecordingStateChange?.(true);
      timer = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
        setWaveHeights(
          Array.from({ length: 24 }, () => Math.floor(Math.random() * 75) + 15),
        );
      }, 500);
    } else {
      onRecordingStateChange?.(false);
    }
    return () => clearInterval(timer);
  }, [currentStep, isPaused, onRecordingStateChange]);

  useEffect(() => {
    if (currentStep === "audio_processing") {
      setProcessingProgress(20);
      const t1 = setTimeout(() => setProcessingProgress(50), 600);
      const t2 = setTimeout(() => setProcessingProgress(85), 1200);
      const t3 = setTimeout(() => {
        setProcessingProgress(100);
        setCurrentStep("transcription");
      }, 1800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [currentStep]);

  useEffect(() => {
    if (currentStep === "generate_ai") {
      setAiGenProgress(25);
      const t1 = setTimeout(() => setAiGenProgress(60), 700);
      const t2 = setTimeout(() => setAiGenProgress(85), 1400);

      // Capai 100% hanya jika rangkuman benar-benar berhasil dibuat.
      let t3: any;
      if (!isSummarizing && summaryData) {
        t3 = setTimeout(() => setAiGenProgress(100), 300);
      }
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        if (t3) clearTimeout(t3);
      };
    }
  }, [currentStep, isSummarizing, summaryData]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Fetch real attendees in current voice channel
  const fetchCurrentVoiceMembers = async (
    channelId?: string,
    guildId?: string,
  ) => {
    const cId = channelId || selectedChannelId;
    const gId = guildId || selectedGuildId;
    if (!cId || !gId) return;
    const requestSequence = ++memberRequestSequence.current;
    setIsFetchingMembers(true);
    setMemberLoadError(null);
    try {
      const res = await discordApi.getVoiceMembers({
        channelId: cId,
        guildId: gId,
      });
      if (requestSequence === memberRequestSequence.current) {
        setVoiceMembers(res.members ?? []);
      }
    } catch (error) {
      if (requestSequence !== memberRequestSequence.current) return;
      console.error("Gagal memuat peserta voice channel:", error);
      setVoiceMembers([]);
      setMemberLoadError(
        error instanceof Error
          ? error.message
          : "Daftar peserta voice channel gagal dimuat.",
      );
    } finally {
      if (requestSequence === memberRequestSequence.current) {
        setIsFetchingMembers(false);
      }
    }
  };

  const loadGuildChannels = async (guildId: string) => {
    const requestSequence = ++channelRequestSequence.current;
    memberRequestSequence.current += 1;
    setIsLoadingChannels(true);
    setChannelLoadError(null);
    setVoiceChannels([]);
    setSelectedChannelId("");
    setVoiceChannel("");
    setVoiceMembers([]);
    setMemberLoadError(null);

    if (!guildId) {
      setIsLoadingChannels(false);
      return;
    }

    try {
      const response = await discordApi.getChannels(guildId);
      if (requestSequence !== channelRequestSequence.current) return;

      const channels = response.channels ?? [];
      setVoiceChannels(channels);
      if (channels.length === 0) {
        setChannelLoadError(
          "Tidak ada voice channel yang dapat diakses bot pada server ini.",
        );
        return;
      }

      const firstChannel = channels[0];
      setSelectedChannelId(firstChannel.id);
      setVoiceChannel(firstChannel.name);
      setVoiceMembers(firstChannel.members ?? []);
      void fetchCurrentVoiceMembers(firstChannel.id, guildId);
    } catch (error) {
      if (requestSequence !== channelRequestSequence.current) return;
      console.error("Gagal memindai voice channels:", error);
      setChannelLoadError(
        error instanceof Error
          ? error.message
          : "Voice channel gagal dimuat. Periksa koneksi dan izin bot.",
      );
    } finally {
      if (requestSequence === channelRequestSequence.current) {
        setIsLoadingChannels(false);
      }
    }
  };

  const handleGuildChange = (guildId: string) => {
    setSelectedGuildId(guildId);
    void loadGuildChannels(guildId);
  };

  const handleChannelSelect = (channelId: string) => {
    setSelectedChannelId(channelId);
    const ch = voiceChannels.find((c) => c.id === channelId);
    if (ch) {
      setVoiceChannel(ch.name);
      setVoiceMembers(ch.members ?? []);
    }
    fetchCurrentVoiceMembers(channelId, selectedGuildId);
  };

  // Check Discord Bot status from Backend
  const checkBotStatus = async () => {
    if (selectedPlatform !== "Discord") return;
    setIsCheckingBot(true);
    setBotError(null);

    try {
      const status = await discordApi.getStatus();
      setBotStatus(status);
      if (status.guilds && status.guilds.length > 0) {
        const selectedGuild = status.guilds.find(
          (guild) => guild.id === selectedGuildId,
        );
        const guildId = selectedGuild?.id ?? status.guilds[0].id;
        setSelectedGuildId(guildId);
        await loadGuildChannels(guildId);
      } else {
        setSelectedGuildId("");
        setVoiceChannels([]);
        setSelectedChannelId("");
        setVoiceMembers([]);
        setChannelLoadError(
          status.online
            ? "Bot belum tergabung di server Discord mana pun."
            : "Bot Discord sedang offline atau belum dikonfigurasi.",
        );
      }
    } catch (err) {
      const parsedErr =
        err instanceof ApiError
          ? err
          : new ApiError({
              message:
                err instanceof Error
                  ? err.message
                  : "Gagal memeriksa koneksi Discord.",
            });
      setBotError(parsedErr.userMessage);
    } finally {
      setIsCheckingBot(false);
    }
  };

  useEffect(() => {
    if (currentStep === "setup_recorder" && selectedPlatform === "Discord") {
      checkBotStatus();
    }
  }, [currentStep, selectedPlatform]);

  // Polling anggota yang hadir real-time saat rekaman aktif (S-13)
  useEffect(() => {
    if (
      currentStep !== "recording_active" ||
      selectedPlatform !== "Discord" ||
      !selectedChannelId
    )
      return;

    fetchCurrentVoiceMembers(selectedChannelId, selectedGuildId);
    const interval = setInterval(() => {
      fetchCurrentVoiceMembers(selectedChannelId, selectedGuildId);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentStep, selectedPlatform, selectedChannelId, selectedGuildId]);

  const handleStartRecording = async () => {
    setIsApiPending(true);
    setBotError(null);

    try {
      if (selectedPlatform === "Discord") {
        if (!selectedGuildId || !selectedChannelId) {
          throw new Error("Pilih server dan voice channel Discord terlebih dahulu.");
        }

        await discordApi.joinVoice({
          guildId: selectedGuildId,
          channelId: selectedChannelId,
        });

        const recordRes = await discordApi.startRecording();
        if (recordRes.sessionId) {
          setSessionId(recordRes.sessionId);
        }
      }

      setSecondsElapsed(0);
      setCurrentStep("recording_active");
    } catch (error) {
      console.error("Gagal memulai recorder:", error);
      const parsedError =
        error instanceof ApiError
          ? error
          : new ApiError({
              message:
                error instanceof Error
                  ? error.message
                  : "Tidak dapat menghubungkan bot ke voice channel.",
            });
      setBotError(parsedError.userMessage);
    } finally {
      setIsApiPending(false);
    }
  };

  const requestSummary = async (activeSession?: string | null) => {
    setSummarizeError(null);
    setIsSummarizing(true);

    try {
      const res = await discordApi.summarizeMeeting({
        sessionId: activeSession || undefined,
        title: meetingTitle,
        meetingTitle: meetingTitle,
      });

      if (res?.document) {
        setGeneratedDoc(res.document);
      }
      if (res?.data) {
        console.log("Request Summary : ", res.data);

        setSummaryData(res.data);
        setAiGenProgress(100);
      }
    } catch (err: any) {
      console.warn("Summarize meeting notice:", err);
      setSummarizeError(err.message || "Gagal merangkum meeting");
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleStopRecording = async () => {
    setShowStopConfirm(false);
    setIsApiPending(true);
    setBotError(null);
    setSummarizeError(null);
    setSummaryData(null);
    setGeneratedDoc(null);

    let activeSession = sessionId;

    if (selectedPlatform === "Discord") {
      try {
        const stopRes = await discordApi.stopRecording();
        if (stopRes?.sessionId) {
          activeSession = stopRes.sessionId;
          setSessionId(stopRes.sessionId);
        }
      } catch (err: any) {
        console.warn("Stop recording backend notice:", err);
      }
    }

    setIsApiPending(false);
    setCurrentStep("audio_processing");

    // Langsung jalankan /summarize-meeting otomatis begitu user stopRecorder
    await requestSummary(activeSession);
  };

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredVoiceChannels = voiceChannels.filter((channel) =>
    channel.name.toLowerCase().includes(normalizedSearch),
  );
  const filteredVoiceMembers = voiceMembers.filter((member) =>
    `${member.name} ${member.username} ${member.role}`
      .toLowerCase()
      .includes(normalizedSearch),
  );

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-20">
      <Input
        icon={<Search className="h-3.5 w-3.5" />}
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
        placeholder="Cari channel atau anggota meeting..."
        aria-label="Cari channel atau anggota meeting"
      />

      {/* Stepper Progress Header */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
        <div className="flex items-center justify-between text-[11px] font-medium text-zinc-400 px-1 mb-2">
          <span>Platform (S-11)</span>
          <span>Setup (S-12)</span>
          <span>Live Recording (S-13)</span>
          <span>Audio PCM (S-15)</span>
          <span>Transkripsi (S-16)</span>
          <span>Gemini AI (S-17)</span>
        </div>
        <Progress
          value={
            currentStep === "choose_platform"
              ? 16
              : currentStep === "setup_recorder"
                ? 33
                : currentStep === "recording_active"
                  ? 50
                  : currentStep === "audio_processing"
                    ? 66
                    : currentStep === "transcription"
                      ? 83
                      : 100
          }
          className="h-1 bg-zinc-850"
          indicatorClassName="bg-zinc-100"
        />
      </div>

      {/* S-11: PILIH PLATFORM MEETING */}
      {currentStep === "choose_platform" && (
        <Card className="animate-in fade-in duration-150">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>S-11: Pilih Platform Meeting</CardTitle>
                <CardDescription>
                  Pilih platform meeting yang akan direkam dan diringkas oleh
                  JunAI Bot.
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className="border-indigo-800 text-indigo-300"
              >
                PRD Rekomendasi: Discord
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Discord Option */}
              <div
                onClick={() => setSelectedPlatform("Discord")}
                className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                  selectedPlatform === "Discord"
                    ? "border-zinc-500 bg-zinc-900 shadow-xs"
                    : "border-zinc-800 bg-zinc-950/60 hover:border-zinc-700 hover:bg-zinc-900/40"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="h-7 w-7 rounded bg-zinc-850 text-indigo-300 flex items-center justify-center font-bold text-xs border border-zinc-750">
                    D
                  </div>
                  {selectedPlatform === "Discord" && (
                    <CheckCircle2 className="h-4 w-4 text-zinc-100" />
                  )}
                </div>
                <h4 className="font-semibold text-zinc-100 text-sm">Discord</h4>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Latency audio terendah dengan stream multi-PCM independen per
                  speaker.
                </p>
                <span className="mt-2 inline-block text-[10px] font-mono text-zinc-400">
                  ★ Rekomendasi Utama
                </span>
              </div>

              {/* Zoom Option */}
              <div
                onClick={() => setSelectedPlatform("Zoom")}
                className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                  selectedPlatform === "Zoom"
                    ? "border-zinc-500 bg-zinc-900 shadow-xs"
                    : "border-zinc-800 bg-zinc-950/60 hover:border-zinc-700 hover:bg-zinc-900/40"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="h-7 w-7 rounded bg-zinc-850 text-blue-300 flex items-center justify-center font-bold text-xs border border-zinc-750">
                    Z
                  </div>
                  {selectedPlatform === "Zoom" && (
                    <CheckCircle2 className="h-4 w-4 text-zinc-100" />
                  )}
                </div>
                <h4 className="font-semibold text-zinc-100 text-sm">Zoom</h4>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Integrasi via Zoom Meeting SDK &amp; Cloud Webhook untuk
                  perekaman cloud.
                </p>
              </div>

              {/* Google Meet Option */}
              <div
                onClick={() => setSelectedPlatform("Google Meet")}
                className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                  selectedPlatform === "Google Meet"
                    ? "border-zinc-500 bg-zinc-900 shadow-xs"
                    : "border-zinc-800 bg-zinc-950/60 hover:border-zinc-700 hover:bg-zinc-900/40"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="h-7 w-7 rounded bg-zinc-850 text-emerald-300 flex items-center justify-center font-bold text-xs border border-zinc-750">
                    G
                  </div>
                  {selectedPlatform === "Google Meet" && (
                    <CheckCircle2 className="h-4 w-4 text-zinc-100" />
                  )}
                </div>
                <h4 className="font-semibold text-zinc-100 text-sm">
                  Google Meet
                </h4>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Sinkronisasi Google Calendar &amp; bot perekam meeting browser
                  headless.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-zinc-850">
              <Button
                onClick={() => setCurrentStep("setup_recorder")}
                className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium text-xs px-4"
              >
                Lanjutkan Setup Recorder{" "}
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* S-12: MULAI RECORDER SETUP */}
      {currentStep === "setup_recorder" && (
        <Card className="animate-in fade-in duration-150">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>S-12: Konfigurasi &amp; Mulai Recorder</CardTitle>
                <CardDescription>
                  Siapkan detail meeting dan periksa konektivitas audio bot{" "}
                  {selectedPlatform}.
                </CardDescription>
              </div>
              <Badge variant="outline">{selectedPlatform}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">
                  Judul Sesi Meeting
                </label>
                <Input
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  placeholder="Contoh: Sprint Planning Alpha"
                />
              </div>

              {selectedPlatform === "Discord" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Select Server/Guild */}
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">
                      Pilih Server Discord (Guild)
                    </label>
                    {botStatus?.guilds && botStatus.guilds.length > 0 ? (
                      <>
                        <select
                          value={selectedGuildId}
                          onChange={(e) => handleGuildChange(e.target.value)}
                          className="w-full h-9 rounded-md border border-zinc-800 bg-zinc-950 px-3 text-xs text-zinc-200 focus:outline-none focus:border-zinc-700"
                        >
                          {botStatus.guilds.map((g) => (
                            <option key={g.id} value={g.id}>
                              {g.name} ({g.memberCount} member)
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => void checkBotStatus()}
                          disabled={isCheckingBot}
                          className="mt-1 text-[10px] text-zinc-400 hover:text-zinc-200 disabled:opacity-50"
                        >
                          {isCheckingBot ? "Memeriksa..." : "Periksa ulang daftar server"}
                        </button>
                      </>
                    ) : (
                      <div className="space-y-1">
                        <Input
                          disabled
                          value={
                            isCheckingBot
                              ? "Memeriksa server..."
                              : "Tidak ada server terdeteksi"
                          }
                          className="text-xs text-zinc-500 bg-zinc-950"
                        />
                        <button
                          type="button"
                          onClick={() => void checkBotStatus()}
                          disabled={isCheckingBot}
                          className="text-[10px] text-zinc-400 hover:text-zinc-200 disabled:opacity-50"
                        >
                          Cek ulang setelah bot diundang
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Select Voice Channel (Auto-Scan) */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                        <Volume2 className="h-3.5 w-3.5 text-indigo-400" />
                        Target Voice Channel (Auto-Pindai)
                      </label>
                      <button
                        type="button"
                        onClick={() => loadGuildChannels(selectedGuildId)}
                        disabled={isLoadingChannels}
                        className="text-[10px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors"
                        title="Pindai ulang voice channel di server"
                      >
                        <RotateCcw
                          className={`h-2.5 w-2.5 ${isLoadingChannels ? "animate-spin" : ""}`}
                        />
                        Pindai Ulang
                      </button>
                    </div>

                    {isLoadingChannels ? (
                      <p role="status" className="py-2 text-xs text-zinc-400">
                        Memuat voice channel dari server terpilih...
                      </p>
                    ) : channelLoadError ? (
                      <p role="alert" className="py-2 text-xs text-amber-300">
                        {channelLoadError}
                      </p>
                    ) : filteredVoiceChannels.length > 0 ? (
                      <select
                        value={selectedChannelId}
                        onChange={(e) => handleChannelSelect(e.target.value)}
                        className="w-full h-9 rounded-md border border-zinc-800 bg-zinc-950 px-3 text-xs text-zinc-100 font-medium focus:outline-none focus:border-zinc-600"
                      >
                        {filteredVoiceChannels.map((ch) => (
                          <option key={ch.id} value={ch.id}>
                            🔊 #{ch.name}{" "}
                            {ch.memberCount > 0
                              ? `(${ch.memberCount} peserta di room)`
                              : "(Kosong)"}
                          </option>
                        ))}
                      </select>
                    ) : voiceChannels.length > 0 ? (
                      <p className="text-xs text-zinc-500">
                        Tidak ada voice channel yang cocok dengan pencarian.
                      </p>
                    ) : (
                      <p className="py-2 text-xs text-zinc-500">
                        Belum ada voice channel yang dapat dipilih. Pastikan bot sudah diundang dan memiliki izin melihat channel.
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300">
                    Target Room / URL Meeting
                  </label>
                  <Input
                    value={voiceChannel}
                    onChange={(e) => setVoiceChannel(e.target.value)}
                    placeholder="#room-name atau meeting URL"
                  />
                </div>
              )}

              {/* Live Preview: Anggota yang Hadir di Voice Channel */}
              {selectedPlatform === "Discord" && selectedChannelId && (
                <div className="p-3 rounded-lg border border-zinc-800/80 bg-zinc-900/40 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-zinc-300 flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-zinc-400" />
                      Peserta di Voice Channel #{voiceChannel || "Terpilih"} (
                      {filteredVoiceMembers.length}):
                    </span>
                    <button
                      type="button"
                      onClick={() => fetchCurrentVoiceMembers()}
                      disabled={isFetchingMembers}
                      className="text-[10px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1"
                    >
                      <RotateCcw
                        className={`h-2.5 w-2.5 ${isFetchingMembers ? "animate-spin" : ""}`}
                      />
                      Refresh
                    </button>
                  </div>

                  {memberLoadError ? (
                    <p role="alert" className="text-[11px] text-amber-300">
                      {memberLoadError}
                    </p>
                  ) : isFetchingMembers && filteredVoiceMembers.length === 0 ? (
                    <p role="status" className="text-[11px] text-zinc-400">
                      Memuat anggota voice channel...
                    </p>
                  ) : filteredVoiceMembers.length > 0 ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {filteredVoiceMembers.map((m) => (
                        <div
                          key={m.id}
                          className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-zinc-800/80 border border-zinc-700/60 text-xs text-zinc-200"
                        >
                          {m.avatar ? (
                            <img
                              src={m.avatar}
                              alt={m.name}
                              className="h-4 w-4 rounded-full object-cover"
                            />
                          ) : (
                            <span className="h-4 w-4 rounded-full bg-zinc-700 flex items-center justify-center text-[9px] font-bold">
                              {m.name.charAt(0).toUpperCase()}
                            </span>
                          )}
                          <span className="font-medium">{m.name}</span>
                          <span className="text-[10px] text-zinc-400 font-mono">
                            ({m.role})
                          </span>
                          {m.isBot && (
                            <span className="text-[9px] bg-zinc-700 px-1 rounded text-zinc-300 font-mono">
                              BOT
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-zinc-500 italic">
                      ⚪ Belum ada peserta di voice room ini saat ini. Anda
                      dapat langsung mulai, dan bot akan merekam suara begitu
                      ada yang berbicara.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Discord Bot Status Check */}
            <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-zinc-400" />
                  <span className="text-xs font-medium text-zinc-200">
                    Konektivitas Bot ({selectedPlatform})
                  </span>
                </div>
                {selectedPlatform === "Discord" && (
                  <div>
                    {isCheckingBot ? (
                      <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1">
                        <RotateCcw className="h-3 w-3 animate-spin" /> Memeriksa
                        Bot...
                      </span>
                    ) : botStatus?.online ? (
                      <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Bot Online: {botStatus.user || "Siap"}
                      </span>
                    ) : (
                      <span className="text-[11px] font-mono text-amber-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        Bot Offline / Standby
                      </span>
                    )}
                  </div>
                )}
                {selectedPlatform !== "Discord" && (
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    WebRTC Ready
                  </span>
                )}
              </div>

              {selectedPlatform === "Discord" && botStatus?.inviteUrl && (
                  <div className="text-[11px] text-amber-300/90 pt-1">
                    Ingin menggunakan bot di server lain?{" "}
                    <a
                      href={botStatus.inviteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline text-amber-200 hover:text-white"
                    >
                      Undang bot ke server Discord
                    </a>
                    . Pilih server tujuan pada halaman Discord, lalu klik
                    {" "}“Periksa ulang daftar server”.
                  </div>
              )}

              {botError && (
                <div className="p-2 rounded bg-amber-950/40 border border-amber-800/50 text-[11px] text-amber-200 flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span>{botError}</span>
                </div>
              )}

              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Bot JunAI akan mendengarkan setiap kanal audio peserta secara
                paralel. Sesuai PRD, file audio PCM mentah akan disimpan
                sementara sebelum digabung menjadi format WAV stereo.
                {" "}Hanya satu sesi voice dapat aktif; memulai rekaman di server
                lain akan memindahkan bot dari channel sebelumnya.
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-zinc-850">
              <Button
                variant="outline"
                onClick={() => setCurrentStep("choose_platform")}
              >
                Kembali
              </Button>
              <Button
                onClick={handleStartRecording}
                disabled={isApiPending}
                className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium text-xs px-4 gap-1.5 shadow-xs"
              >
                <Radio
                  className={`h-3.5 w-3.5 text-red-600 ${isApiPending ? "animate-spin" : ""}`}
                />
                {isApiPending ? "Menghubungkan..." : "Mulai Rekam Sekarang"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* S-13: RECORDER AKTIF */}
      {currentStep === "recording_active" && (
        <Card className="border-zinc-800 bg-zinc-950 shadow-md animate-in fade-in duration-150">
          <CardHeader className="border-b border-zinc-850">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <CardTitle className="text-sm">
                    S-13: Recorder Aktif — {selectedPlatform}
                  </CardTitle>
                </div>
                <CardDescription className="mt-0.5 font-mono">
                  {meetingTitle} • {voiceChannel}
                </CardDescription>
              </div>

              {/* Large Timer in Font-Mono */}
              <div className="flex items-center gap-2.5">
                <div className="bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono text-lg font-semibold px-3 py-1 rounded tracking-wider">
                  {formatTimer(secondsElapsed)}
                </div>
                <Badge
                  variant={isPaused ? "warning" : "destructive"}
                  className="text-[10px] font-mono"
                >
                  {isPaused ? "PAUSED" : "REC"}
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-5 pt-5">
            {/* Live Audio Waveform Visualizer */}
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-5 text-zinc-100 text-center">
              <div className="text-[10px] text-zinc-500 font-mono tracking-wider mb-4 uppercase">
                Multi-Channel Audio Buffer (48,000 Hz / 16-bit WAV)
              </div>

              {/* Monochrome / Emerald Waveform */}
              <div className="flex items-center justify-center gap-1.5 h-20 px-2">
                {waveHeights.map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 rounded-full bg-zinc-300 transition-all duration-300"
                    style={{
                      height: isPaused ? "6px" : `${h}%`,
                      opacity: isPaused ? 0.2 : 0.85,
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center justify-center gap-6 mt-4 text-[11px] text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-zinc-400" />
                  <span>
                    {filteredVoiceMembers.length > 0
                      ? `${filteredVoiceMembers.length} Anggota Hadir di Voice`
                      : "Menunggu Peserta Bergabung"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Noise Suppression Aktif</span>
                </div>
              </div>
            </div>

            {/* Speaking Participants Live Tracker (Real Members dari Discord) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-zinc-200">
                    Anggota yang Hadir di Recorder ({filteredVoiceMembers.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => fetchCurrentVoiceMembers()}
                  disabled={isFetchingMembers}
                  className="text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors"
                >
                  <RotateCcw
                    className={`h-3 w-3 ${isFetchingMembers ? "animate-spin" : ""}`}
                  />
                  Sinkron Peserta
                </button>
              </div>

              {memberLoadError ? (
                <p role="alert" className="text-xs text-amber-300">
                  {memberLoadError}
                </p>
              ) : isFetchingMembers && filteredVoiceMembers.length === 0 ? (
                <p role="status" className="text-xs text-zinc-400">
                  Memuat anggota voice channel...
                </p>
              ) : filteredVoiceMembers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {filteredVoiceMembers.map((p) => {
                    const isSpeaking = Boolean(p.isSpeaking);
                    return (
                      <div
                        key={p.id}
                        className={`p-3 rounded-lg border text-xs transition-all duration-200 ${
                          isSpeaking
                            ? "border-emerald-500/80 bg-emerald-950/20 shadow-xs"
                            : "border-zinc-800 bg-zinc-900/60"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {p.avatar ? (
                            <img
                              src={p.avatar}
                              alt={p.name}
                              className="h-9 w-9 rounded-full border border-zinc-700 object-cover shrink-0"
                            />
                          ) : (
                            <div className="h-9 w-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-xs text-zinc-200 shrink-0">
                              {p.name.charAt(0).toUpperCase()}
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-semibold text-zinc-100 truncate text-xs">
                                {p.name}
                              </span>
                              {isSpeaking ? (
                                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-mono font-medium shrink-0 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/60">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                  Bicara
                                </span>
                              ) : p.isMuted ? (
                                <span className="text-[10px] text-zinc-500 font-mono shrink-0">
                                  Muted
                                </span>
                              ) : p.hasSpoken ? (
                                <span className="text-[10px] text-zinc-400 font-mono shrink-0">
                                  Aktif
                                </span>
                              ) : (
                                <span className="text-[10px] text-zinc-500 font-mono shrink-0">
                                  Standby
                                </span>
                              )}
                            </div>

                            <div className="flex items-center justify-between text-[11px] text-zinc-400 mt-1">
                              <span className="truncate text-zinc-400 text-[10px]">
                                @{p.username}
                              </span>
                              <span className="text-zinc-400 font-mono bg-zinc-850 px-1.5 py-0.2 rounded text-[10px] border border-zinc-800">
                                {p.role}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 rounded-lg border border-dashed border-zinc-800 bg-zinc-950/60 text-center space-y-1">
                  <p className="text-xs text-zinc-300 font-medium">
                    Belum ada anggota yang terdeteksi di voice channel
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Buka Discord dan bergabunglah ke channel voice{" "}
                    <span className="font-mono text-zinc-300">
                      #{voiceChannel || "terpilih"}
                    </span>
                    . Bot JunAI akan otomatis mendeteksi kehadiran peserta dan
                    merekam suaranya secara real-time.
                  </p>
                </div>
              )}
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-zinc-850 gap-2">
              <Button
                variant="outline"
                onClick={() => setIsPaused(!isPaused)}
                className="gap-1.5 text-xs h-8"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3 text-emerald-400" /> Lanjutkan
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-amber-400" /> Jeda
                  </>
                )}
              </Button>

              {/* S-14 Trigger */}
              <Button
                onClick={() => setShowStopConfirm(true)}
                className="bg-red-950/80 hover:bg-red-900/90 text-red-200 border border-red-800/60 gap-1.5 font-medium text-xs h-8"
              >
                <Square className="h-3 w-3 fill-current" />
                Akhiri Rekaman &amp; Proses AI
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* S-14: KONFIRMASI AKHIRI REKAMAN MODAL */}
      <Dialog open={showStopConfirm} onOpenChange={setShowStopConfirm}>
        <DialogContent onClose={() => setShowStopConfirm(false)}>
          <DialogHeader>
            <DialogTitle>S-14: Konfirmasi Akhiri Rekaman?</DialogTitle>
            <DialogDescription>
              Sesi rekaman meeting akan dihentikan dan sistem akan segera
              memproses penggabungan audio multi-channel PCM ke satu file WAV
              stereo sebelum diringkas oleh Gemini AI.
            </DialogDescription>
          </DialogHeader>

          <div className="my-3 p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 space-y-1">
            <div className="font-medium flex items-center gap-1.5 text-zinc-100">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              Durasi Rekaman: {formatTimer(secondsElapsed)}
            </div>
            <p className="text-zinc-400 text-[11px]">
              Setelah dikonfirmasi, audio processing tidak dapat dibatalkan.
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowStopConfirm(false)}>
              Lanjutkan Rekaman
            </Button>
            <Button
              onClick={handleStopRecording}
              className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium"
            >
              Hentikan &amp; Mulai Processing
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* S-15: AUDIO PROCESSING PIPELINE */}
      {currentStep === "audio_processing" && (
        <Card className="animate-in fade-in duration-150">
          <CardHeader>
            <CardTitle>S-15: Audio Processing</CardTitle>
            <CardDescription>
              Menggabungkan multiple file stream .pcm dari tiap partisipan
              menjadi satu file .wav berkualitas tinggi.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-zinc-300">
                <span>Menggabungkan 5 file stream .pcm → output.wav</span>
                <span className="font-mono text-zinc-400">
                  {processingProgress}%
                </span>
              </div>
              <Progress
                value={processingProgress}
                className="h-1 bg-zinc-850"
                indicatorClassName="bg-zinc-100"
              />
            </div>

            <div className="space-y-2 text-xs text-zinc-400 bg-zinc-900/60 p-3.5 rounded-lg border border-zinc-800 font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>[PCM_READER] 5 streams parsed: buffer synchronized.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>
                  [AUDIO_MERGER] Merging PCM buffers into 48kHz 16-bit WAV
                  stereo.
                </span>
              </div>
              <div className="flex items-center gap-2">
                {processingProgress === 100 ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <RotateCcw className="h-3.5 w-3.5 text-zinc-400 animate-spin" />
                )}
                <span>
                  [WAV_FINALIZER] Normalizing loudness &amp; voice clarity EQ...
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* S-16: TRANSKRIPSI HASIL AUDIO */}
      {currentStep === "transcription" && (
        <Card className="animate-in fade-in duration-150">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>S-16: Transkripsi &amp; Hasil Audio</CardTitle>
                <CardDescription>
                  File audio .wav berhasil digabung. Transkripsi multi-speaker
                  otomatis telah selesai dipetakan.
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-800 text-emerald-400 font-mono"
              >
                Audio Ready (WAV)
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 space-y-2.5 max-h-52 overflow-y-auto">
              <div className="text-xs space-y-0.5">
                <div className="font-medium text-zinc-200 flex items-center justify-between">
                  <span>
                    {voiceMembers[0]?.name || "Dimas Wicaksono"} (
                    {voiceMembers[0]?.role || "PM"})
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    00:00:15
                  </span>
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Baik rekan-rekan, kita mulai pembahasan koordinasi teknis dan
                  arsitektur rapat JunAI...
                </p>
              </div>
              <div className="text-xs space-y-0.5">
                <div className="font-medium text-zinc-200 flex items-center justify-between">
                  <span>
                    {voiceMembers[1]?.name ||
                      (voiceMembers[0]
                        ? `${voiceMembers[0].name} (Konfirmasi)`
                        : "Siti Nurhaliza")}{" "}
                    ({voiceMembers[1]?.role || "Eng"})
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    00:01:05
                  </span>
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Untuk pipeline audio sudah diverifikasi, output WAV stereo
                  bebas distorsi dan siap dianalisis AI...
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                onClick={() => setCurrentStep("generate_ai")}
                className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium text-xs gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Generate Rangkuman AI Gemini (S-17)
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* S-17: GENERATE RANGKUMAN AI */}
      {currentStep === "generate_ai" && (
        <Card className="animate-in fade-in duration-150">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-zinc-400" />
                  S-17: Generate Rangkuman AI (Gemini Flash)
                </CardTitle>
                <CardDescription>
                  Gemini merangkum hasil meeting: poin inti, keputusan utama,
                  dan daftar action items.
                </CardDescription>
              </div>
              {summaryData && (
                <Badge
                  variant="outline"
                  className="border-emerald-800 text-emerald-400"
                >
                  Selesai
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-zinc-300">
                <span>
                  {summarizeError
                    ? "Rangkuman gagal dibuat dari audio meeting."
                    : aiGenProgress < 100
                      ? "Gemini sedang menganalisis audio dan mengekstrak poin rapat..."
                      : "Rangkuman berhasil dibuat dari audio meeting! Siap diekspor ke PDF dan TXT."}
                </span>
                <span className="font-mono text-zinc-400">
                  {aiGenProgress}%
                </span>
              </div>
              <Progress
                value={aiGenProgress}
                className="h-1 bg-zinc-850"
                indicatorClassName={
                  summarizeError ? "bg-red-500" : "bg-zinc-100"
                }
              />
            </div>

            {summaryData && (
              <div className="p-3.5 rounded-lg bg-zinc-900 border border-zinc-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-100">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Dokumen Siap: &quot;
                  {generatedDoc?.name_document ||
                    summaryData?.title ||
                    meetingTitle}
                  &quot;
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {summaryData?.summary}
                </p>
                <div className="pt-2">
                  <Button
                    onClick={() =>
                      onFinishAndOpenDoc(generatedDoc?.id || "doc-01")
                    }
                    className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-xs font-medium gap-1.5"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Buka Detail Rangkuman (S-19)
                  </Button>
                </div>
              </div>
            )}

            {summarizeError && (
              <div className="p-3.5 rounded-lg bg-red-950/40 border border-red-900/70 space-y-2.5">
                <div className="flex items-start gap-2 text-xs font-semibold text-red-300">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>Rangkuman tidak dibuat</span>
                </div>
                <p className="text-xs text-red-200/80 leading-relaxed">
                  {summarizeError}
                </p>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Tidak ada dokumen palsu yang disimpan. Audio meeting tetap
                  tersimpan dan dapat dirangkum ulang.
                </p>
                <Button
                  onClick={() => requestSummary(sessionId || undefined)}
                  disabled={isSummarizing}
                  className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-xs font-medium gap-1.5"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {isSummarizing ? "Memproses..." : "Coba Lagi"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Wireframe Reference */}
      <div className="pt-2 text-[10px] text-zinc-500 flex items-center justify-between border-t border-zinc-850">
        <span>JunAI • PRD V1.0.0 • Alur Recorder S-11 sampai S-17</span>
        <span className="font-mono">PCM to WAV • Gemini Summarizer</span>
      </div>
    </div>
  );
};
