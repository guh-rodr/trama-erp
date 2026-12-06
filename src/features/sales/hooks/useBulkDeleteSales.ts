import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useBulkDeleteSales() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saleApi.bulkDelete,
    onSuccess: () => {
      toast.success('Vendas excluídas com sucesso!');

      queryClient.invalidateQueries({ queryKey: saleKeys.lists() });
    },
  });
}
