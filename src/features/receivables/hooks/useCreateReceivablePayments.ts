import { receivableApi } from '@/features/receivables/api/receivable.api';
import { receivableKeys } from '@/features/receivables/api/receivable.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useCreateReceivablesPayments() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivableApi.createPayments,
    onSuccess: () => {
      toast.success('Pagamento(s) registrado(s) com sucesso!');

      queryClient.invalidateQueries({ queryKey: receivableKeys.lists() });
    },
  });
}
