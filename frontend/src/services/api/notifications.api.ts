/** @format */

import { apiClient, FetchApiClient } from './client';
import type {
  ApiResponse,
  ApiPaginatedResponse,
  NotificationDto,
  CreateNotificationDto,
  PaginationParams,
} from './types';

export interface NotificationFilterParams extends PaginationParams {
  userId?: string | number;
  isRead?: boolean;
}

export const createNotificationsApi = (client: FetchApiClient = apiClient) => ({
  /**
   * Get all notifications
   * GET /api/v1/notifications
   */
  getNotifications: (params?: NotificationFilterParams): Promise<ApiPaginatedResponse<NotificationDto>> => {
    return client.get<ApiPaginatedResponse<NotificationDto>>('/api/v1/notifications', params);
  },

  /**
   * Get unread count for user
   * GET /api/v1/notifications/unread-count/:userId
   */
  getUnreadCount: (userId: string | number): Promise<ApiResponse<{ unreadCount: number }>> => {
    return client.get<ApiResponse<{ unreadCount: number }>>(`/api/v1/notifications/unread-count/${userId}`);
  },

  /**
   * Get notification by ID
   * GET /api/v1/notifications/:id
   */
  getNotificationById: (id: string | number): Promise<ApiResponse<NotificationDto>> => {
    return client.get<ApiResponse<NotificationDto>>(`/api/v1/notifications/${id}`);
  },

  /**
   * Create new notification
   * POST /api/v1/notifications
   */
  createNotification: (data: CreateNotificationDto): Promise<ApiResponse<NotificationDto>> => {
    return client.post<ApiResponse<NotificationDto>>('/api/v1/notifications', data);
  },

  createNotificationForAllActiveUsers: (
    data: Omit<CreateNotificationDto, 'user_id'>,
  ): Promise<ApiResponse<{ count: number }>> => {
    return client.post<ApiResponse<{ count: number }>>(
      '/api/v1/notifications/all-active',
      data,
    );
  },

  /**
   * Mark all notifications as read for a user
   * PATCH /api/v1/notifications/read-all
   */
  markAllAsRead: (userId: string | number): Promise<ApiResponse<{ count: number }>> => {
    return client.patch<ApiResponse<{ count: number }>>('/api/v1/notifications/read-all', { userId });
  },

  /**
   * Mark single notification as read
   * PATCH /api/v1/notifications/:id/read
   */
  markAsRead: (id: string | number): Promise<ApiResponse<NotificationDto>> => {
    return client.patch<ApiResponse<NotificationDto>>(`/api/v1/notifications/${id}/read`);
  },

  /**
   * Soft delete notification
   * DELETE /api/v1/notifications/:id
   */
  deleteNotification: (id: string | number): Promise<ApiResponse<null>> => {
    return client.delete<ApiResponse<null>>(`/api/v1/notifications/${id}`);
  },
});

export const notificationsApi = createNotificationsApi();
