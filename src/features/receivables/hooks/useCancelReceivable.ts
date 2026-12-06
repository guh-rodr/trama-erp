import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useCancelReceivable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivableApi.cancel,
    onSuccess: () => {
      toast.success('Conta cancelada com sucesso!');

      queryClient.invalidateQueries({ queryKey: receivableKeys.lists() });
    },
  });
}
