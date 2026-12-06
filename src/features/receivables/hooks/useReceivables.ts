import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import type { ReceivableResponse } from '@/features/receivables/types/receivable.types';
import { useTableParams } from '@/hooks/useTableParams';
import { useQuery } from '@tanstack/react-query';

export function useReceivables() {
  const { params } = useTableParams();

  return useQuery<ReceivableResponse>({
    queryKey: receivableKeys.list(params),
    queryFn: () => receivableApi.list(params),
  });
}
