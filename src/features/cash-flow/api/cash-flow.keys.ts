import type { TableParams } from '@/hooks/useTableParams';

export const cashFlowKeys = {
  all: () => ['cashflow', 'transactions'] as const,
  lists: () => [...cashFlowKeys.all(), 'list'] as const,
  list: (params: TableParams) => [...cashFlowKeys.lists(), params] as const,
};
