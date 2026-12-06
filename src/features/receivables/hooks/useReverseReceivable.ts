import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useReceivableReverse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivableApi.reverse,
    onSuccess: () => {
      toast.success('Pagamento(s) registrado(s) com sucesso!');

      queryClient.invalidateQueries({ queryKey: receivableKeys.lists() });
    },
  });
}
