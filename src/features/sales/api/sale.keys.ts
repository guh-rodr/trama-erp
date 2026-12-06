import type { TableParams } from '@/hooks/useTableParams';

export const saleKeys = {
  all: () => ['sales'] as const,
  lists: () => [...saleKeys.all(), 'list'] as const,
  list: (params: TableParams) => [...saleKeys.lists(), params] as const,
  details: () => [...saleKeys.all(), 'details'] as const,
  detail: (id: string) => [...saleKeys.details(), id] as const,
  overview: (id: string) => [...saleKeys.detail(id), 'overview'] as const,
  items: (id: string) => [...saleKeys.detail(id), 'items'] as const,
  installments: (id: string) => [...saleKeys.detail(id), 'installments'] as const,
};
