import { DataTable } from '@/components/DataTable';
import { getCategoriesColumns } from '@/features/categories/components/CategoriesColumns';
import type { CategoryResponse } from '@/features/categories/types/category.types';
import type { RowSelectionState } from '@tanstack/react-table';
import { useMemo, type Dispatch, type SetStateAction } from 'react';

type RowActions = Parameters<typeof getCategoriesColumns>[0];

interface Props extends RowActions {
  data?: CategoryResponse;
  isFetching: boolean;
  isError: boolean;
  refetch: () => void;
  selectedRows: RowSelectionState;
  onSelectionChange: Dispatch<SetStateAction<RowSelectionState>>;
}

export function CategoriesTable({
  data,
  isFetching,
  isError,
  refetch,
  selectedRows,
  onSelectionChange,
  onEdit,
  onDelete,
}: Props) {
  const columns = useMemo(() => getCategoriesColumns({ onEdit, onDelete }), []);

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
