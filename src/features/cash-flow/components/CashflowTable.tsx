import { DataTable } from '@/components/DataTable';
import { getCashflowColumns } from '@/features/cash-flow/components/CashflowColumns';
import type { CashFlowTransactionResponse } from '@/features/cash-flow/types/cash-flow.types';
import type { RowSelectionState } from '@tanstack/react-table';
import { useMemo, type Dispatch, type SetStateAction } from 'react';

type RowActions = Parameters<typeof getCashflowColumns>[0];

interface Props extends RowActions {
  data?: CashFlowTransactionResponse;
  isFetching: boolean;
  isError: boolean;
  refetch: () => void;
  selectedRows: RowSelectionState;
  onSelectionChange: Dispatch<SetStateAction<RowSelectionState>>;
}

export function CashflowTable({
  data,
  isFetching,
  isError,
  refetch,
  selectedRows,
  onSelectionChange,
  onEdit,
  onViewSaleInfo,
  onDelete,
}: Props) {
  const columns = useMemo(() => getCashflowColumns({ onEdit, onDelete, onViewSaleInfo }), []);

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
