import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import type { ReceivablePayment } from '@/features/receivables/types/receivable.types';
import { useQuery } from '@tanstack/react-query';

export function useReceivablePayments({ id }: { id: string }) {
  return useQuery<ReceivablePayment[]>({
    queryKey: receivableKeys.payments(id),
    queryFn: () => receivableApi.getPayments(id),
    enabled: !!id,
  });
}
