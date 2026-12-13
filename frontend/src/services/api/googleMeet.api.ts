import { apiClient, FetchApiClient } from "./client";
import type { MeetWiseDocumentDto } from "./types";

export interface GoogleMeetStatusDto {
  connected: boolean;
  spaceCreationScopeGranted: boolean;
}

export interface GoogleMeetSpaceDto {
  sessionId: string;
  meetingUri: string;
  meetingCode?: string;
  name?: string;
  title?: string;
  createdAt?: string;
}

export interface GoogleMeetSummaryResponseDto {
  success: boolean;
  message: string;
  document?: MeetWiseDocumentDto;
  data?: {
    title: string;
    date: string;
    summary: string;
    keyPoints?: { topic: string; description: string }[];
    actionItems?: {
      task: string;
      assignee: string;
      deadline: string;
      status: string;
    }[];
  };
  transcriptionText?: string;
  model?: string;
  filePath?: string | null;
  downloadUrl?: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const createGoogleMeetApi = (client: FetchApiClient = apiClient) => ({
  getStatus: (): Promise<ApiResponse<GoogleMeetStatusDto>> =>
    client.get<ApiResponse<GoogleMeetStatusDto>>("/api/v1/google-meet/status"),

  getSessions: (): Promise<ApiResponse<GoogleMeetSpaceDto[]>> =>
    client.get<ApiResponse<GoogleMeetSpaceDto[]>>(
      "/api/v1/google-meet/sessions",
    ),

  getAuthorizationUrl: (): Promise<
    ApiResponse<{ authorizationUrl: string }>
  > =>
    client.post<ApiResponse<{ authorizationUrl: string }>>(
      "/api/v1/google-meet/auth/url",
    ),

  createMeeting: (title: string): Promise<ApiResponse<GoogleMeetSpaceDto>> =>
    client.post<ApiResponse<GoogleMeetSpaceDto>>(
      "/api/v1/google-meet/create",
      { title },
    ),

  summarizeSession: (
    sessionId: string,
  ): Promise<GoogleMeetSummaryResponseDto> =>
    client.post<GoogleMeetSummaryResponseDto>(
      `/api/v1/google-meet/sessions/${encodeURIComponent(sessionId)}/summarize`,
      undefined,
      { timeoutMs: 300000 },
    ),
});

export const googleMeetApi = createGoogleMeetApi();
