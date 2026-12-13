/** @format */

import { apiClient, FetchApiClient } from './client';
import type {
  ApiResponse,
  ApiPaginatedResponse,
  ReminderDto,
  CreateReminderDto,
  UpdateReminderDto,
  PaginationParams,
} from './types';

export interface ReminderFilterParams extends PaginationParams {
  userId?: number;
  type?: 'Kick Off' | 'Deadline' | 'Follow Up' | 'Custom';
  upcomingOnly?: boolean;
}

export const createRemindersApi = (client: FetchApiClient = apiClient) => ({
  /**
   * Get all reminders with filters
   * GET /api/v1/reminders
   */
  getReminders: (params?: ReminderFilterParams): Promise<ApiPaginatedResponse<ReminderDto>> => {
    return client.get<ApiPaginatedResponse<ReminderDto>>('/api/v1/reminders', params);
  },

  /**
   * Get reminder by ID
   * GET /api/v1/reminders/:id
   */
  getReminderById: (id: string | number): Promise<ApiResponse<ReminderDto>> => {
    return client.get<ApiResponse<ReminderDto>>(`/api/v1/reminders/${id}`);
  },

  /**
   * Create new reminder
   * POST /api/v1/reminders
   */
  createReminder: (data: CreateReminderDto): Promise<ApiResponse<ReminderDto>> => {
    return client.post<ApiResponse<ReminderDto>>('/api/v1/reminders', data);
  },

  /**
   * Update reminder
   * PUT /api/v1/reminders/:id
   */
  updateReminder: (id: string | number, data: UpdateReminderDto): Promise<ApiResponse<ReminderDto>> => {
    return client.put<ApiResponse<ReminderDto>>(`/api/v1/reminders/${id}`, data);
  },

  /**
   * Soft delete reminder
   * DELETE /api/v1/reminders/:id
   */
  deleteReminder: (id: string | number): Promise<ApiResponse<null>> => {
    return client.delete<ApiResponse<null>>(`/api/v1/reminders/${id}`);
  },
});

export const remindersApi = createRemindersApi();
