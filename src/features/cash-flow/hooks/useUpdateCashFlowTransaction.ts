import { cashFlowApi } from '@/features/cash-flow/api/cash-flow.api';
import { cashFlowKeys } from '@/features/cash-flow/api/cash-flow.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useUpdateCashFlowTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cashFlowApi.updateTransaction,
    onSuccess: () => {
      toast.success('Transação editada com sucesso!');

      queryClient.invalidateQueries({ queryKey: cashFlowKeys.lists() });
    },
  });
}
