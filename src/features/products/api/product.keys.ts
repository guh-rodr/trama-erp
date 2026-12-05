import type { TableParams } from '@/hooks/useTableParams';

export const productKeys = {
  all: () => ['products'] as const,
  lists: () => [...productKeys.all(), 'list'] as const,
  list: (params: TableParams) => [...productKeys.lists(), params] as const,
  search: (search?: string) => [...productKeys.all(), 'search', search ?? ''] as const,
  details: () => [...productKeys.all(), 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  variants: (id: string) => [...productKeys.detail(id), 'variants'] as const,
};
