import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/product.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: productApi.update,
    onSuccess: () => {
      toast.success('Produto editado com sucesso!');

      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
  });
}
