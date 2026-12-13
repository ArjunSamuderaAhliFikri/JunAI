/** @format */

import { apiClient, FetchApiClient } from "./client";
import type {
  ApiResponse,
  ApiPaginatedResponse,
  UserDto,
  CreateUserDto,
  UpdateUserDto,
  PaginationParams,
} from "./types";

export const createUsersApi = (client: FetchApiClient = apiClient) => ({
  /**
   * Get all users with pagination and search
   * GET /api/v1/users
   */
  getUsers: (
    params?: PaginationParams,
  ): Promise<ApiPaginatedResponse<UserDto>> => {
    return client.get<ApiPaginatedResponse<UserDto>>("/api/v1/users", params);
  },

  /**
   * Get user detail by ID
   * GET /api/v1/users/:id
   */
  getUserById: (id: string | number): Promise<ApiResponse<UserDto>> => {
    return client.get<ApiResponse<UserDto>>(`/api/v1/users/${id}`);
  },

  /**
   * Create new user
   * POST /api/v1/users
   */
  createUser: (data: CreateUserDto): Promise<ApiResponse<UserDto>> => {
    return client.post<ApiResponse<UserDto>>("/api/v1/users", data);
  },

  /**
   * Update existing user
   * PUT /api/v1/users/:id
   */
  updateUser: (
    id: string | number,
    data: UpdateUserDto,
  ): Promise<ApiResponse<UserDto>> => {
    return client.put<ApiResponse<UserDto>>(`/api/v1/users/${id}`, data);
  },

  /**
   * Soft delete user
   * DELETE /api/v1/users/:id
   */
  deleteUser: (id: string | number): Promise<ApiResponse<null>> => {
    return client.delete<ApiResponse<null>>(`/api/v1/users/${id}`);
  },
});

export const usersApi = createUsersApi();
