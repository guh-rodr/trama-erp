import { cashFlowApi } from '@/features/cash-flow/api/cash-flow.api';
import { cashFlowKeys } from '@/features/cash-flow/api/cash-flow.keys';
import type { CashFlowTransactionResponse } from '@/features/cash-flow/types/cash-flow.types';
import { useTableParams } from '@/hooks/useTableParams';
import { useQuery } from '@tanstack/react-query';

export function useCashFlowTransactions() {
  const { params } = useTableParams();

  return useQuery<CashFlowTransactionResponse>({
    queryKey: cashFlowKeys.list(params),
    queryFn: () => cashFlowApi.listTransactions(params),
  });
}
