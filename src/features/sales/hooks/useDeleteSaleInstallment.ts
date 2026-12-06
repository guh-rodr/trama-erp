import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

interface MutationParams {
  saleId: string;
  installmentId: string;
}

export function useDeleteSaleInstallment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ installmentId }: MutationParams) => saleApi.deleteInstallment(installmentId),
    onSuccess: async (_, variables) => {
      toast.success('Parcela excluída com sucesso!');

      queryClient.invalidateQueries({ queryKey: saleKeys.detail(variables.saleId) });
    },
  });
}
