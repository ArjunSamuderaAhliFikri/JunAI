import { apiClient, FetchApiClient } from "./client";

type UserStatusType = "ACTIVE" | "INACTIVE" | "SUSPENDED";

interface UserValueType {
  username: string;
  password: string;
}

export interface RegisterValueType extends UserValueType {
  email: string;
  role_id?: string;
  phone_number?: string;
  address?: string;
  status?: UserStatusType;
}

export type APIResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

type UserAuthResponse = {
  id: string;
  username: string;
  address: string;
  email: string;
  phone_number: string;
  profile_picture: string | null;
  status: UserStatusType;
  is_verified: boolean;
  role_id: string;
  updated_at: string;
  created_at: string;
  deleted_at: string | null;
};

type LoginResponse = {
  user: UserAuthResponse;
  accessToken: string;
  refreshToken: string;
};

export type RefreshTokenResponse = {
  accessToken: string;
};

export const authAPI = (client: FetchApiClient = apiClient) => ({
  login: (userValue: UserValueType) => {
    return client.post<APIResponse<LoginResponse>>(
      "/api/v1/auth/login",
      userValue,
    );
  },

  register: (userValue: RegisterValueType) => {
    return client.post<APIResponse<UserAuthResponse>>(
      "/api/v1/auth/register",
      userValue,
    );
  },

  refreshToken: () => {
    return client.post<APIResponse<RefreshTokenResponse>>(
      "/api/v1/auth/refresh-token",
    );
  },

  logout: () => {
    return client.post<APIResponse<null>>("/api/v1/auth/logout");
  },
});
