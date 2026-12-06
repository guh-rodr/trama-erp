import { DataTable } from '@/components/DataTable';
import { getReceivablesColumns } from '@/features/receivables/components/ReceivablesColumns';
import type { ReceivableResponse } from '@/features/receivables/types/receivable.types';
import type { RowSelectionState } from '@tanstack/react-table';
import { useMemo, type Dispatch, type SetStateAction } from 'react';

type RowActions = Parameters<typeof getReceivablesColumns>[0];

interface Props extends RowActions {
  data?: ReceivableResponse;
  isFetching: boolean;
  isError: boolean;
  refetch: () => void;
  selectedRows: RowSelectionState;
  onSelectionChange: Dispatch<SetStateAction<RowSelectionState>>;
}

export function ReceivablesTable({
  data,
  isFetching,
  isError,
  refetch,
  selectedRows,
  onSelectionChange,
  onCreatePayment,
  onReverse,
  onEdit,
  onCancel,
  onUncancel,
  onDelete,
}: Props) {
  const columns = useMemo(
    () => getReceivablesColumns({ onCreatePayment, onReverse, onEdit, onCancel, onUncancel, onDelete }),
    [],
  );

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
