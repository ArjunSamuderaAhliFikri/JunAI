/** @format */

import { apiClient, FetchApiClient } from "./client";
import type {
  ApiPaginatedResponse,
  ApiResponse,
  CreateFollowUpDto,
  FollowUpDto,
  FollowUpFilterParams,
  UpdateFollowUpDto,
} from "./types";

export const createFollowUpsApi = (client: FetchApiClient = apiClient) => ({
  getFollowUps: (
    params?: FollowUpFilterParams,
  ): Promise<ApiPaginatedResponse<FollowUpDto>> =>
    client.get<ApiPaginatedResponse<FollowUpDto>>("/api/v1/follow-ups", params),

  getFollowUpById: (id: string): Promise<ApiResponse<FollowUpDto>> =>
    client.get<ApiResponse<FollowUpDto>>(`/api/v1/follow-ups/${id}`),

  createFollowUp: (data: CreateFollowUpDto): Promise<ApiResponse<FollowUpDto>> =>
    client.post<ApiResponse<FollowUpDto>>("/api/v1/follow-ups", data),

  updateFollowUp: (
    id: string,
    data: UpdateFollowUpDto,
  ): Promise<ApiResponse<FollowUpDto>> =>
    client.put<ApiResponse<FollowUpDto>>(`/api/v1/follow-ups/${id}`, data),

  deleteFollowUp: (id: string): Promise<ApiResponse<null>> =>
    client.delete<ApiResponse<null>>(`/api/v1/follow-ups/${id}`),
});

export const followUpsApi = createFollowUpsApi();
