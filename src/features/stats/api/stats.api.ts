import type { FetchStatsParams, StatsResponse } from '@/features/stats/types/stats.types';
import { api } from '@/lib/api';

const API_PATH = '/stats';

export const statsApi = {
  async getStats(params: FetchStatsParams) {
    const response = await api.get<StatsResponse>(API_PATH, { params });
    return response.data;
  },
};
