/** @format */

import { apiClient, FetchApiClient } from './client';

export interface HealthCheckResponseDto {
  status: 'healthy' | 'unhealthy';
  uptime: number;
  timestamp: string;
}

export const createHealthApi = (client: FetchApiClient = apiClient) => ({
  /**
   * Health check endpoint
   * GET /api/v1/health
   */
  getHealth: (): Promise<HealthCheckResponseDto> => {
    return client.get<HealthCheckResponseDto>('/api/v1/health');
  },

  /**
   * Root server check
   * GET /
   */
  getRoot: (): Promise<string> => {
    return client.get<string>('/');
  },
});

export const healthApi = createHealthApi();
