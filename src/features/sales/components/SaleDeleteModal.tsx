import { Button } from '@/components/Button';
import { useDialog } from '@/contexts/dialog/dialog-context';
import { useBulkDeleteSales } from '@/features/sales/hooks/useBulkDeleteSales';
import { useDeleteSale } from '@/features/sales/hooks/useDeleteSale';
import type { SaleRow } from '@/features/sales/types/sale.types';

interface Props {
  ids: SaleRow['id'][];
  onDelete?: () => void;
}

export function SaleDeleteModal({ ids, onDelete }: Props) {
  const { closeDialog } = useDialog();

  const { mutate: deleteSaleMutate, isPending: isPendingDelete } = useDeleteSale();
  const { mutate: bulkDeleteSalesMutate, isPending: isPendingBulkDelete } = useBulkDeleteSales();

  const isBulkDelete = ids.length > 1;

  const handleConfirm = () => {
    if (isBulkDelete) {
      bulkDeleteSalesMutate(ids, {
        onSuccess: () => {
          onDelete?.();
          closeDialog();
        },
      });
    } else {
      deleteSaleMutate(ids[0], {
        onSuccess: () => {
          onDelete?.();
          closeDialog();
        },
      });
    }
  };

  return (
    <div className="space-y-12">
      <div className="space-y-3">
        <p>Tem certeza que deseja remover {isBulkDelete ? `${ids.length} vendas?` : 'essa venda?'}</p>

        <span className="bg-amber-200/50 block px-2 text-amber-600 py-2 rounded-md border-l-3 border-amber-500 text-sm">
          Todos os dados e estatísticas relacionados a essa venda serão automaticamente removidos ao confirmar.
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 !space-y-0">
        <Button type="button" variant="outline" onClick={() => closeDialog()}>
          Cancelar
        </Button>

        <Button type="button" isLoading={isPendingDelete || isPendingBulkDelete} onClick={handleConfirm}>
          Confirmar
        </Button>
      </div>
    </div>
  );
}
