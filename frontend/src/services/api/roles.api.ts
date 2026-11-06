/** @format */

import { apiClient, FetchApiClient } from "./client";
import type {
  ApiResponse,
  ApiPaginatedResponse,
  RoleDto,
  CreateRoleDto,
  UpdateRoleDto,
  PaginationParams,
} from "./types";

export const createRolesApi = (client: FetchApiClient = apiClient) => ({
  /**
   * Get all roles
   * GET /api/v1/roles
   */
  getRoles: (
    params?: PaginationParams,
  ): Promise<ApiPaginatedResponse<RoleDto>> => {
    return client.get<ApiPaginatedResponse<RoleDto>>("/api/v1/roles", params);
  },

  /**
   * Get role by ID
   * GET /api/v1/roles/:id
   */
  getRoleById: (id: string | number): Promise<ApiResponse<RoleDto>> => {
    return client.get<ApiResponse<RoleDto>>(`/api/v1/roles/${id}`);
  },

  /**
   * Create new role
   * POST /api/v1/roles
   */
  createRole: (data: CreateRoleDto): Promise<ApiResponse<RoleDto>> => {
    return client.post<ApiResponse<RoleDto>>("/api/v1/roles", data);
  },

  /**
   * Update role
   * PUT /api/v1/roles/:id
   */
  updateRole: (
    id: string | number,
    data: UpdateRoleDto,
  ): Promise<ApiResponse<RoleDto>> => {
    return client.put<ApiResponse<RoleDto>>(`/api/v1/roles/${id}`, data);
  },

  /**
   * Delete role
   * DELETE /api/v1/roles/:id
   */
  deleteRole: (id: string | number): Promise<ApiResponse<null>> => {
    return client.delete<ApiResponse<null>>(`/api/v1/roles/${id}`);
  },
});

export const rolesApi = createRolesApi();
