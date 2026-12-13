/** @format */

// ============================================================
// Core API Standard Response Types (Aligned with Backend)
// ============================================================

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, any>;
  errors?: any;
}

export interface ApiPaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiPaginatedResponse<T = any> {
  success: boolean;
  message: string;
  data: T[];
  meta: ApiPaginationMeta;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  [key: string]: any;
}

// ============================================================
// Domain Entities & DTOs
// ============================================================

export interface RoleDto {
  id: string;
  name: string;
  code: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CreateRoleDto {
  name: string;
  code: string;
  is_active?: boolean;
}

export interface UpdateRoleDto {
  name?: string;
  code?: string;
  is_active?: boolean;
}

export interface UserDto {
  id: string;
  username: string;
  email: string;
  address?: string | null;
  phone_number?: string | null;
  profile_picture?: string | null;
  status: "Active" | "Inactive" | "Suspended";
  is_verified: boolean;
  role_id: string;
  role?: RoleDto;
  created_at: string;
  updated_at: string;
}

export interface CreateUserDto {
  username: string;
  email: string;
  password_hash?: string;
  role_id: string;
  address?: string;
  phone_number?: string;
  status?: "Active" | "Inactive" | "Suspended";
  is_verified?: boolean;
}

export interface UpdateUserDto {
  username?: string;
  email?: string;
  role_id?: string;
  address?: string;
  phone_number?: string;
  status?: "Active" | "Inactive" | "Suspended";
  is_verified?: boolean;
  profile_picture?: string;
}

export interface DocumentHistoryDto {
  id: string;
  document_id: string;
  text?: string | null;
  created_at: string;
  updated_at?: string;
  is_deleted?: boolean;
}

export interface MeetWiseDocumentDto {
  id: string;
  name_document: string;
  author_id: string;
  text?: string | null;
  pdf_path?: string | null;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  author?: {
    id: string;
    username: string;
    email: string;
    profile_picture?: string | null;
  };
  document_histories?: DocumentHistoryDto[];
}

export interface CreateMeetWiseDocumentDto {
  name_document: string;
  author_id?: string;
  text?: string;
}

export interface ReminderDto {
  id: string;
  title: string;
  timeline_activity: string;
  type: "KICK_OFF" | "FOLLOW_UP";
  user_id: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  user?: {
    id: string;
    username: string;
    email: string;
  };
}

export interface CreateReminderDto {
  title: string;
  timeline_activity: string;
  type: "KICK_OFF" | "DEADLINE" | "FOLLOW_UP" | "CUSTOM";
  user_id: string;
}

export interface UpdateReminderDto {
  title?: string;
  timeline_activity?: string;
  type?: "Kick Off" | "Deadline" | "Follow Up" | "Custom";
  user_id?: string;
}

export type FollowUpPriorityDto = "HIGH" | "MEDIUM" | "LOW";
export type FollowUpStatusDto = "TODO" | "IN_PROGRESS" | "DONE";

export interface TaskDto {
  id: string;
  follow_up_id: string;
  title: string;
  description?: string | null;
  is_completed: boolean;
  is_deleted: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  follow_up?: {
    id: string;
    title: string;
    is_deleted: boolean;
  };
}

export interface FollowUpDto {
  id: string;
  title: string;
  meeting_title: string | null;
  description: string | null;
  priority: FollowUpPriorityDto;
  status: FollowUpStatusDto;
  due_date: string | null;
  assignee_id: string | null;
  created_by_id: string;
  is_deleted: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  assignee?: {
    id: string;
    username: string;
    email: string;
    profile_picture?: string | null;
  } | null;
  created_by?: {
    id: string;
    username: string;
    email: string;
  };
  tasks: TaskDto[];
}

export interface FollowUpFilterParams extends PaginationParams {
  status?: FollowUpStatusDto;
}

export interface CreateFollowUpDto {
  title: string;
  meeting_title?: string | null;
  description?: string | null;
  priority?: FollowUpPriorityDto;
  status?: FollowUpStatusDto;
  due_date?: string | null;
  assignee_id?: string | null;
}

export type UpdateFollowUpDto = Partial<CreateFollowUpDto>;

export interface CreateTaskDto {
  follow_up_id: string;
  title: string;
  description?: string | null;
}

export type UpdateTaskDto = Partial<Pick<CreateTaskDto, "title" | "description">> & {
  is_completed?: boolean;
};

export interface NotificationDto {
  id: string;
  title: string;
  message: string;
  type: "MEETING_REMINDER" | "MEETING_STARTED" | "MEETING_ENDED";
  user_id: string;
  is_read: boolean;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  user?: {
    id: string;
    username: string;
    email: string;
  };
}

export interface CreateNotificationDto {
  title: string;
  message: string;
  type: "MEETING_REMINDER" | "MEETING_STARTED" | "MEETING_ENDED";
  user_id: string;
  sendDiscord?: boolean;
}

export interface ChatMessageDetailDto {
  id: string;
  message: string;
  message_length: number;
  parent_chat_id: string;
  user_id: string;
  created_at: string;
  user?: {
    id: string;
    username: string;
  };
}

export interface ChatHistoryDto {
  id: string;
  title: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  user?: {
    id: string;
    username: string;
  };
  details?: ChatMessageDetailDto[];
}

export interface CreateChatHistoryDto {
  title: string;
  user_id: string;
}

export interface AddChatMessageDto {
  message: string;
  user_id: string;
}

// Discord & Audio Processing
export interface DiscordVoiceMemberDto {
  id: string;
  name: string;
  username: string;
  avatar: string | null;
  isBot: boolean;
  role: string;
  isMuted: boolean;
  isDeaf: boolean;
  isSpeaking?: boolean;
  hasSpoken?: boolean;
}

export interface DiscordVoiceChannelDto {
  id: string;
  name: string;
  memberCount: number;
  members: DiscordVoiceMemberDto[];
}

export interface DiscordGuildDto {
  id: string;
  name: string;
  memberCount: number;
  channels?: DiscordVoiceChannelDto[];
}

export interface DiscordChannelsResponseDto {
  guildId: string;
  guildName: string;
  channels: DiscordVoiceChannelDto[];
}

export interface DiscordVoiceMembersResponseDto {
  channelId: string;
  channelName: string;
  guildId: string;
  guildName: string;
  count: number;
  members: DiscordVoiceMemberDto[];
}

export interface DiscordStatusDto {
  online: boolean;
  user: string | null;
  clientId: string | null;
  guilds: DiscordGuildDto[];
  inviteUrl: string | null;
  activeVoiceSession?: {
    guildId: string;
    guildName: string;
    channelId: string;
    channelName: string;
    joinedAt: string;
  } | null;
}

export interface JoinVoiceRequestDto {
  guildId?: string;
  channelId?: string;
}

export interface JoinVoiceResponseDto {
  message: string;
  debug?: {
    guildName: string;
    guildId: string;
    channelId: string;
  };
}

export interface StartRecordingResponseDto {
  success: boolean;
  message: string;
  sessionId: string;
}

export interface StopRecordingResponseDto {
  success: boolean;
  message: string;
  sessionId?: string;
  audio: {
    pcmPath: string;
    wavPath: string;
  } | null;
}

export interface SummarizeMeetingResponseDto {
  success?: boolean;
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
    [key: string]: any;
  };
  output_text?: string;
  filePath?: string | null;
  downloadUrl?: string | null;
}
