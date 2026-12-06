import type { StockMovementFetchParams } from '@/features/stock-movements/types/stock-movement.types';
import type { TableParams } from '@/hooks/useTableParams';

export const stockMovementKeys = {
  all: () => ['stock-movements'] as const,
  lists: () => [...stockMovementKeys.all(), 'list'] as const,
  list: (params: TableParams) => [...stockMovementKeys.lists(), params] as const,
  byProduct: (params: StockMovementFetchParams) => [...stockMovementKeys.all(), 'product', params] as const,
};
