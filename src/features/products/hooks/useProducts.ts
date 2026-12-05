import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/product.keys';
import { useTableParams } from '@/hooks/useTableParams';
import type { ProductResponse } from '@/types/product';
import { useQuery } from '@tanstack/react-query';

export function useProducts() {
  const { params } = useTableParams();

  return useQuery<ProductResponse>({
    queryKey: productKeys.list(params),
    queryFn: () => productApi.list(params),
  });
}
