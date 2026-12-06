import { stockMovementApi } from '@/features/stock-movements/api/stock-movement.api';
import { stockMovementKeys } from '@/features/stock-movements/api/stock-movement.keys';
import type { StockMovementResponse } from '@/features/stock-movements/types/stock-movement.types';
import { useTableParams } from '@/hooks/useTableParams';
import { useQuery } from '@tanstack/react-query';

export function useStockMovements() {
  const { params } = useTableParams();

  return useQuery<StockMovementResponse>({
    queryKey: stockMovementKeys.list(params),
    queryFn: () => stockMovementApi.list(params),
  });
}
