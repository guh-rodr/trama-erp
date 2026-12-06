import { stockMovementApi } from '@/features/stock-movements/api/stock-movement.api';
import { stockMovementKeys } from '@/features/stock-movements/api/stock-movement.keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useCreateStockMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: stockMovementApi.create,
    onSuccess: () => {
      toast.success('Movimentação registrada com sucesso!');

      queryClient.invalidateQueries({ queryKey: stockMovementKeys.all() });
    },
  });
}
