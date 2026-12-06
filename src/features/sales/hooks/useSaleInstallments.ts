import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import type { SaleInstallment } from '@/features/sales/types/sale.types';
import { useQuery } from '@tanstack/react-query';

export function useSaleInstallments(id: string) {
  const query = useQuery<SaleInstallment[]>({
    queryKey: saleKeys.installments(id),
    queryFn: () => saleApi.getInstallments(id),
  });

  return query;
}
