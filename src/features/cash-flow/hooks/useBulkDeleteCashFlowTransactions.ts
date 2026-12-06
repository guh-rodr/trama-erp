import { cashFlowApi } from '@/features/cash-flow/api/cash-flow.api';
import { cashFlowKeys } from '@/features/cash-flow/api/cash-flow.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useBulkDeleteCashFlowTransactions() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cashFlowApi.bulkDeleteTransactions,
    onSuccess: () => {
      toast.success('Transações removidas com sucesso!');

      queryClient.invalidateQueries({ queryKey: cashFlowKeys.lists() });
    },
  });
}
