import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useCreateReceivable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivableApi.create,
    onSuccess: () => {
      toast.success('Conta a receber criada com sucesso!');

      queryClient.invalidateQueries({ queryKey: receivableKeys.lists() });
    },
  });
}
