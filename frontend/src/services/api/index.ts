/** @format */

// Export Blueprint Client & Singleton
export { FetchApiClient, apiClient } from "./client";
export type {
  RequestConfig,
  RequestInterceptor,
  ResponseInterceptor,
  ErrorInterceptor,
  ClientConfig,
} from "./client";

// Export Error Handling
export { ApiError, parseApiError } from "./errors";

// Export Types & DTOs
export * from "./types";

// Export Domain APIs
export { usersApi, createUsersApi } from "./users.api";
export { rolesApi, createRolesApi } from "./roles.api";
export { documentsApi, createDocumentsApi } from "./documents.api";
export { remindersApi, createRemindersApi } from "./reminders.api";
export { followUpsApi, createFollowUpsApi } from "./followUps.api";
export { tasksApi, createTasksApi } from "./tasks.api";
export { notificationsApi, createNotificationsApi } from "./notifications.api";
export { chatsApi, createChatsApi } from "./chats.api";
export { discordApi, createDiscordApi } from "./discord.api";
export { googleMeetApi, createGoogleMeetApi } from "./googleMeet.api";
export type {
  GoogleMeetStatusDto,
  GoogleMeetSpaceDto,
  GoogleMeetSummaryResponseDto,
} from "./googleMeet.api";
export { healthApi, createHealthApi } from "./health.api";

// Export Reusable Hooks
export { useApiQuery, useApiMutation } from "./hooks";
export type {
  UseApiQueryOptions,
  UseApiQueryResult,
  UseApiMutationOptions,
  UseApiMutationResult,
} from "./hooks";

// Unified default API namespace
import { usersApi } from "./users.api";
import { rolesApi } from "./roles.api";
import { documentsApi } from "./documents.api";
import { remindersApi } from "./reminders.api";
import { followUpsApi } from "./followUps.api";
import { tasksApi } from "./tasks.api";
import { notificationsApi } from "./notifications.api";
import { chatsApi } from "./chats.api";
import { discordApi } from "./discord.api";
import { googleMeetApi } from "./googleMeet.api";
import { healthApi } from "./health.api";

export const api = {
  users: usersApi,
  roles: rolesApi,
  documents: documentsApi,
  reminders: remindersApi,
  followUps: followUpsApi,
  tasks: tasksApi,
  notifications: notificationsApi,
  chats: chatsApi,
  discord: discordApi,
  googleMeet: googleMeetApi,
  health: healthApi,
};

export default api;
