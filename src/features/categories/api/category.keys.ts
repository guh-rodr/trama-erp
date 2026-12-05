import type { FetchCategoriesParams } from '@/features/categories/types/category.types';
import type { TableParams } from '@/hooks/useTableParams';

export const categoryKeys = {
  all: () => ['categories'] as const,
  lists: () => [...categoryKeys.all(), 'list'] as const,
  list: (params: TableParams) => [...categoryKeys.lists(), params] as const,
  search: (params: FetchCategoriesParams) => [...categoryKeys.all(), 'search', params] as const,
};
