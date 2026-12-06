import { stockMovementApi } from '@/features/stock-movements/api/stock-movement.api';
import { stockMovementKeys } from '@/features/stock-movements/api/stock-movement.keys';
import type {
  StockMovementFetchParams,
  StockMovementProductFetch,
} from '@/features/stock-movements/types/stock-movement.types';
import { useQuery } from '@tanstack/react-query';

export function useProductStockMovements(params: StockMovementFetchParams) {
  return useQuery<StockMovementProductFetch>({
    queryKey: stockMovementKeys.byProduct(params),
    queryFn: () => stockMovementApi.getFromProduct(params),
    enabled: !!params.productId,
  });
}
