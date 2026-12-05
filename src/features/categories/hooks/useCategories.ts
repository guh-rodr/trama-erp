import { categoryApi } from '@/features/categories/api/category.api';
import { categoryKeys } from '@/features/categories/api/category.keys';
import type { CategoryResponse } from '@/features/categories/types/category.types';
import { useTableParams } from '@/hooks/useTableParams';
import { useQuery } from '@tanstack/react-query';

export function useCategories() {
  const { params } = useTableParams();

  return useQuery<CategoryResponse>({
    queryKey: categoryKeys.list(params),
    queryFn: () => categoryApi.list(params),
  });
}
