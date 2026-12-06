import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useUncancelReceivable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivableApi.uncancel,
    onSuccess: () => {
      toast.success('Conta revertida com sucesso!');

      queryClient.invalidateQueries({ queryKey: receivableKeys.lists() });
    },
  });
}
