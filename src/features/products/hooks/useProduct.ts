import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/product.keys';
import type { ProductItem } from '@/features/products/types/product.types';
import { useQuery } from '@tanstack/react-query';

export function useProduct({ id }: { id: string }) {
  return useQuery<ProductItem>({
    queryKey: productKeys.detail(id),
    queryFn: () => productApi.getById(id),
    enabled: !!id,
  });
}
