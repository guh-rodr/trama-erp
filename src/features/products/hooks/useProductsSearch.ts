import { productApi, type FetchProductsParams } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/product.keys';
import type { ProductOption } from '@/features/products/types/product.types';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export function useProductsSearch(props: FetchProductsParams) {
  const [enabled, setEnabled] = useState(props.fetchOnMount ?? true);

  const fetchData = () => {
    setEnabled(true);
  };

  const query = useQuery<ProductOption[]>({
    queryKey: productKeys.search(),
    queryFn: () => productApi.search(props),
    enabled,
  });

  return { ...query, fetchData };
}
