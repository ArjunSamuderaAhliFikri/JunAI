/** @format */

import { apiClient, FetchApiClient } from './client';
import type {
  DiscordStatusDto,
  DiscordChannelsResponseDto,
  DiscordVoiceMembersResponseDto,
  JoinVoiceRequestDto,
  JoinVoiceResponseDto,
  StartRecordingResponseDto,
  StopRecordingResponseDto,
  SummarizeMeetingResponseDto,
} from './types';

export const createDiscordApi = (client: FetchApiClient = apiClient) => ({
  /**
   * Get Discord Bot Status (Online state, Guilds with channels, Invite URL)
   * GET /discord/status
   */
  getStatus: (): Promise<DiscordStatusDto> => {
    return client.get<DiscordStatusDto>('/discord/status');
  },

  /**
   * Scan & get voice channels in a specific Discord guild
   * GET /discord/channels?guildId=...
   */
  getChannels: (guildId?: string): Promise<DiscordChannelsResponseDto> => {
    const query = guildId ? `?guildId=${encodeURIComponent(guildId)}` : '';
    return client.get<DiscordChannelsResponseDto>(`/discord/channels${query}`);
  },

  /**
   * Get attendees/members currently connected in a voice channel with live speaking state
   * GET /discord/voice-members?guildId=...&channelId=...
   */
  getVoiceMembers: (params: {
    guildId?: string;
    channelId?: string;
  }): Promise<DiscordVoiceMembersResponseDto> => {
    const query = new URLSearchParams();
    if (params.guildId) query.append('guildId', params.guildId);
    if (params.channelId) query.append('channelId', params.channelId);
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return client.get<DiscordVoiceMembersResponseDto>(`/discord/voice-members${queryString}`);
  },

  /**
   * Command bot to join a voice channel
   * POST /discord/join-voice
   */
  joinVoice: (data: JoinVoiceRequestDto): Promise<JoinVoiceResponseDto> => {
    return client.post<JoinVoiceResponseDto>('/discord/join-voice', data);
  },

  /**
   * Start live audio recording session
   * POST /discord/start-recording
   */
  startRecording: (): Promise<StartRecordingResponseDto> => {
    return client.post<StartRecordingResponseDto>('/discord/start-recording');
  },

  /**
   * Stop active recording session and output WAV/PCM files
   * POST /discord/stop-recording
   */
  stopRecording: (): Promise<StopRecordingResponseDto> => {
    return client.post<StopRecordingResponseDto>('/discord/stop-recording');
  },

  /**
   * Transcribe meeting audio with Whisper, summarize its text with Gemini, and save the PDF
   * POST /summarize-meeting
   */
  summarizeMeeting: (options: {
    audioFile?: File | Blob;
    sessionId?: string;
    userId?: number | string;
    title?: string;
    meetingTitle?: string;
  }): Promise<SummarizeMeetingResponseDto> => {
    const formData = new FormData();

    if (options.audioFile) {
      const mimeType = options.audioFile.type.toLowerCase();
      const extension = mimeType.includes('webm')
        ? '.webm'
        : mimeType.includes('ogg')
          ? '.ogg'
          : mimeType.includes('mp4')
            ? '.m4a'
            : mimeType.includes('wav')
              ? '.wav'
              : mimeType.includes('mpeg') || mimeType.includes('mp3')
                ? '.mp3'
                : '.webm';
      formData.append('audio', options.audioFile, `meeting${extension}`);
    }
    if (options.sessionId) {
      formData.append('sessionId', options.sessionId);
    }
    if (options.userId) {
      formData.append('userId', String(options.userId));
    }
    if (options.title || options.meetingTitle) {
      formData.append('title', options.title || options.meetingTitle || '');
      formData.append('meetingTitle', options.meetingTitle || options.title || '');
    }

    // Processing Gemini AI & PDF rendering may take longer than standard requests
    return client.upload<SummarizeMeetingResponseDto>('/summarize-meeting', formData, {
      timeoutMs: 900000, // 15 minutes (audio transcription + summarization + PDF)
    });
  },
});

export const discordApi = createDiscordApi();
