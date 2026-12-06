import { saleApi } from '@/features/sales/api/sale.api';
import { saleKeys } from '@/features/sales/api/sale.keys';
import type { SaleResponse } from '@/features/sales/types/sale.types';
import { useTableParams } from '@/hooks/useTableParams';
import { useQuery } from '@tanstack/react-query';

export function useSales() {
  const { params } = useTableParams();

  return useQuery<SaleResponse>({
    queryKey: saleKeys.list(params),
    queryFn: () => saleApi.list(params),
  });
}
