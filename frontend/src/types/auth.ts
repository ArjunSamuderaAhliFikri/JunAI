export type AuthUserResponse = {
  id: string;
  username: string;
  address: string;
  email: string;
  phone_number: string;
  profile_picture: string | null;
  status: "ACTIVE" | "INACTIVE";
  is_verified: boolean;
  role_id: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type AuthResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
