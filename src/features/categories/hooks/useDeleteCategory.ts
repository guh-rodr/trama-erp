import { categoryApi } from '@/features/categories/api/category.api';
import { categoryKeys } from '@/features/categories/api/category.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: categoryApi.delete,
    onSuccess: () => {
      toast.success('Categoria excluída com sucesso.');

      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
    },
  });
}
