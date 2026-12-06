import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useDeleteReceivable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivableApi.delete,
    onSuccess: () => {
      toast.success('Conta excluída com sucesso!');

      queryClient.invalidateQueries({ queryKey: receivableKeys.lists() });
    },
  });
}
