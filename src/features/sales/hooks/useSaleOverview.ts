import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import type { SaleOverview } from '@/features/sales/types/sale.types';
import { useQuery } from '@tanstack/react-query';

export function useSaleOverview(id: string) {
  const query = useQuery<SaleOverview>({
    queryKey: saleKeys.overview(id),
    queryFn: () => saleApi.getOverview(id),
  });

  return query;
}
