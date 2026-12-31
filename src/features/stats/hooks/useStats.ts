import { useQuery } from '@tanstack/react-query';
import { statsApi } from '@/features/stats/api/stats.api';
import { statsKeys } from '@/features/stats/api/stats.keys';
import type { FetchStatsParams, StatsResponse } from '@/features/stats/types/stats.types';

export function useStats(params: FetchStatsParams) {
  return useQuery<StatsResponse>({
    queryKey: statsKeys.overview(params),
    queryFn: () => statsApi.getStats(params),
  });
}
