import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useDeleteSale() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saleApi.delete,
    onSuccess: () => {
      toast.success('Venda excluída com sucesso!');

      queryClient.invalidateQueries({ queryKey: saleKeys.lists() });
    },
  });
}
