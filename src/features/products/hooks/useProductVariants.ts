import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/product.keys';
import type { ProductVariant } from '@/types/product';
import { useQuery } from '@tanstack/react-query';

export function useProductVariants({ id }: { id: string }) {
  return useQuery<Partial<ProductVariant>[]>({
    queryKey: productKeys.variants(id),
    queryFn: () => productApi.getVariants(id),
    enabled: !!id,
  });
}
