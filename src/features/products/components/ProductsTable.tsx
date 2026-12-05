import { DataTable } from '@/components/DataTable';
import { getProductsColumns } from '@/features/products/components/ProductsColumns';
import type { ProductResponse } from '@/features/products/types/product.types';
import type { RowSelectionState } from '@tanstack/react-table';
import { useMemo, type Dispatch, type SetStateAction } from 'react';

type RowActions = Parameters<typeof getProductsColumns>[0];

interface Props extends RowActions {
  data?: ProductResponse;
  isFetching: boolean;
  isError: boolean;
  refetch: () => void;
  selectedRows: RowSelectionState;
  onSelectionChange: Dispatch<SetStateAction<RowSelectionState>>;
}

export function ProductsTable({
  data,
  isFetching,
  isError,
  refetch,
  selectedRows,
  onSelectionChange,
  onCreateStockMovement,
  onViewInfo,
  onEdit,
  onDelete,
}: Props) {
  const columns = useMemo(() => getProductsColumns({ onCreateStockMovement, onViewInfo, onEdit, onDelete }), []);

  return (
    <DataTable
      columns={columns}
      data={data?.rows ?? []}
      pageCount={data?.pageCount || 0}
      rowCount={data?.rowCount || 0}
      isFetching={isFetching}
      isError={isError}
      refetch={refetch}
      selectedRows={selectedRows}
      onSelectionChange={onSelectionChange}
      getRowId={(row) => row.id}
    />
  );
}
