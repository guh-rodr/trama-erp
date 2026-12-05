import { categoryApi } from '@/features/categories/api/category.api';
import { categoryKeys } from '@/features/categories/api/category.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: categoryApi.update,
    onSuccess: () => {
      toast.success('Categoria editada com sucesso!');

      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
    },
  });
}
