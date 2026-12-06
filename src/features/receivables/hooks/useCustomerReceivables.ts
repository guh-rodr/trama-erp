import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import type { CustomerReceivable } from '@/features/receivables/types/receivable.types';
import { useQuery } from '@tanstack/react-query';

export function useCustomerReceivables({ id }: { id: string }) {
  return useQuery<CustomerReceivable[]>({
    queryKey: receivableKeys.byCustomer(id),
    queryFn: () => receivableApi.getFromCustomer(id),
    enabled: !!id,
  });
}
