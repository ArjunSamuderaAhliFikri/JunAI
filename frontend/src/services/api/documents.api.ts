/** @format */

import { apiClient, FetchApiClient } from './client';
import type {
  ApiResponse,
  ApiPaginatedResponse,
  MeetWiseDocumentDto,
  CreateMeetWiseDocumentDto,
  PaginationParams,
} from './types';

export const createDocumentsApi = (client: FetchApiClient = apiClient) => ({
  /**
   * Get all documents with pagination and search
   * GET /api/v1/documents
   */
  getDocuments: (params?: PaginationParams): Promise<ApiPaginatedResponse<MeetWiseDocumentDto>> => {
    return client.get<ApiPaginatedResponse<MeetWiseDocumentDto>>('/api/v1/documents', params);
  },

  /**
   * Get document detail by ID
   * GET /api/v1/documents/:id
   */
  getDocumentById: (id: string | number): Promise<ApiResponse<MeetWiseDocumentDto>> => {
    return client.get<ApiResponse<MeetWiseDocumentDto>>(`/api/v1/documents/${id}`);
  },

  /**
   * Download the original generated meeting PDF
   * GET /api/v1/documents/:id/pdf
   */
  downloadDocumentPdf: (id: string | number): Promise<Blob> => {
    return client.get<Blob>(`/api/v1/documents/${id}/pdf`);
  },

  /**
   * Create new document
   * POST /api/v1/documents
   */
  createDocument: (data: CreateMeetWiseDocumentDto): Promise<ApiResponse<MeetWiseDocumentDto>> => {
    return client.post<ApiResponse<MeetWiseDocumentDto>>('/api/v1/documents', data);
  },

  /**
   * Update document
   * PUT /api/v1/documents/:id
   */
  updateDocument: (id: string | number, data: Partial<CreateMeetWiseDocumentDto>): Promise<ApiResponse<MeetWiseDocumentDto>> => {
    return client.put<ApiResponse<MeetWiseDocumentDto>>(`/api/v1/documents/${id}`, data);
  },

  /**
   * Soft delete document
   * DELETE /api/v1/documents/:id
   */
  deleteDocument: (id: string | number): Promise<ApiResponse<null>> => {
    return client.delete<ApiResponse<null>>(`/api/v1/documents/${id}`);
  },
});

export const documentsApi = createDocumentsApi();
