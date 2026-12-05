import { categoryApi } from '@/features/categories/api/category.api';
import { categoryKeys } from '@/features/categories/api/category.keys';
import type { CategoryOption, FetchCategoriesParams } from '@/features/categories/types/category.types';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export function useCategoriesSearch(params: FetchCategoriesParams) {
  const [enabled, setEnabled] = useState(params.fetchOnMount ?? true);

  const fetchData = () => {
    setEnabled(true);
  };

  const query = useQuery<CategoryOption[]>({
    queryKey: categoryKeys.search(params),
    queryFn: () => categoryApi.search(params),
    enabled,
  });

  return { ...query, fetchData };
}
