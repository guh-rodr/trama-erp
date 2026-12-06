import type { TableParams } from '@/hooks/useTableParams';

export const receivableKeys = {
  all: () => ['receivables'] as const,
  lists: () => [...receivableKeys.all(), 'list'] as const,
  list: (params: TableParams) => [...receivableKeys.lists(), params] as const,
  byCustomer: (id: string) => [...receivableKeys.lists(), { id }],
  payments: (id: string) => [...receivableKeys.lists(), 'payments', { id }],
};
