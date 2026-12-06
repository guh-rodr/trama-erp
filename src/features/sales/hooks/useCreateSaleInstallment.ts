import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import type { SaleInstallmentForm } from '@/features/sales/types/sale.types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

interface MutationParams {
  saleId: string;
  data: SaleInstallmentForm;
}

export function useCreateSaleInstallment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ saleId, data }: MutationParams) => saleApi.createInstallment(saleId, data),
    onSuccess: (_, variables) => {
      toast.success('Parcela registrada com sucesso!');

      queryClient.invalidateQueries({ queryKey: saleKeys.detail(variables.saleId) });
    },
  });
}
