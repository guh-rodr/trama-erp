import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import type { SaleItem } from '@/features/sales/types/sale.types';
import { useQuery } from '@tanstack/react-query';

export function useSaleItems(id: string) {
  const query = useQuery<SaleItem[]>({
    queryKey: saleKeys.items(id),
    queryFn: () => saleApi.getItems(id),
  });

  return query;
}
