/** @format */

import { apiClient, FetchApiClient } from "./client";
import type {
  ApiPaginatedResponse,
  ApiResponse,
  CreateTaskDto,
  TaskDto,
  UpdateTaskDto,
} from "./types";

export interface TaskFilterParams {
  page?: number;
  limit?: number;
  search?: string;
  followUpId?: string;
}

export const createTasksApi = (client: FetchApiClient = apiClient) => ({
  getTasks: (params?: TaskFilterParams): Promise<ApiPaginatedResponse<TaskDto>> =>
    client.get<ApiPaginatedResponse<TaskDto>>("/api/v1/tasks", params),

  getTaskById: (id: string): Promise<ApiResponse<TaskDto>> =>
    client.get<ApiResponse<TaskDto>>(`/api/v1/tasks/${id}`),

  createTask: (data: CreateTaskDto): Promise<ApiResponse<TaskDto>> =>
    client.post<ApiResponse<TaskDto>>("/api/v1/tasks", data),

  updateTask: (id: string, data: UpdateTaskDto): Promise<ApiResponse<TaskDto>> =>
    client.put<ApiResponse<TaskDto>>(`/api/v1/tasks/${id}`, data),

  deleteTask: (id: string): Promise<ApiResponse<null>> =>
    client.delete<ApiResponse<null>>(`/api/v1/tasks/${id}`),
});

export const tasksApi = createTasksApi();
