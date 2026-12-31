import type { FetchStatsParams } from '@/features/stats/types/stats.types';

export const statsKeys = {
  all: () => ['stats'] as const,
  overview: (params: FetchStatsParams) => [...statsKeys.all(), 'overview', params] as const,
};
