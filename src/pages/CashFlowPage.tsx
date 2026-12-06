import { Button } from '@/components/Button';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Filter } from '@/components/Filter/Filter';
import { PageActions } from '@/components/PageActions/PageActions';
import { SearchBar } from '@/components/SearchBar';
import { useDialog } from '@/contexts/dialog/dialog-context';
import { CashflowTable } from '@/features/cash-flow/components/CashflowTable';
import { TransactionDeleteModal } from '@/features/cash-flow/components/TransactionDeleteModal';
import { TransactionForm } from '@/features/cash-flow/components/TransactionForm';
import { useCashFlowTransactions } from '@/features/cash-flow/hooks/useCashFlowTransactions';
import type { CashFlowTransactionRow } from '@/features/cash-flow/types/cash-flow.types';
import { SaleInfoDrawer } from '@/features/sales/components/SaleInfoDrawer';
import { convertToDecimal } from '@/functions/currency';
import { useFilter } from '@/hooks/useFilter';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useRowSelection } from '@/hooks/useRowSelection';
import type { FilterFieldProps, FilterForm } from '@/types/filters';
import { TRANSACTION_CATEGORIES } from '@/utils/transactionCategories';
import { PlusIcon } from '@phosphor-icons/react';
import { format, parseISO } from 'date-fns';

const INFLOW_CATEGORIES = TRANSACTION_CATEGORIES['inflow'].map((cat) => ({
  ...cat,
  group: 'Entradas',
}));

const OUTFLOW_CATEGORIES = TRANSACTION_CATEGORIES['outflow'].map((cat) => ({
  ...cat,
  group: 'Saídas',
}));

const filterFields: FilterFieldProps[] = [
  {
    key: 'description',
    label: 'Descrição',
    type: 'text',
  },
  {
    key: 'value',
    label: 'Valor',
    type: 'currency',
  },
  {
    key: 'flow',
    label: 'Fluxo',
    type: 'enum',
    options: [
      { label: 'Entrada', value: 'inflow' },
      { label: 'Saída', value: 'outflow' },
    ],
  },
  {
    key: 'category',
    label: 'Categoria',
    type: 'enum',
    options: [...INFLOW_CATEGORIES, ...OUTFLOW_CATEGORIES],
  },
];

export function CashflowPage() {
  usePageTitle('Fluxo de Caixa');

  const { data: transactions, isFetching, isError, refetch } = useCashFlowTransactions();

  const { selectedRows, selectedRowsId, clearSelectedRows, setSelectedRows } = useRowSelection();
  const { openDialog } = useDialog();

  const { filter, setFilter, resetFilter } = useFilter();

  const handleApplyFilter = (filter: FilterForm) => {
    setFilter(filter);
    clearSelectedRows();
  };

  const openTransactionForm = () => {
    openDialog({
      title: 'Adicionar nova transação',
      type: 'modal',
      content: <TransactionForm onCreate={resetFilter} />,
    });
  };

  const onDeleteSelectedRows = () => {
    openDialog({
      title: 'Confirmar ação',
      type: 'modal',
      content: <TransactionDeleteModal ids={selectedRowsId} onDelete={clearSelectedRows} />,
    });
  };

  const onEdit = (data: CashFlowTransactionRow) => {
    const defaultValues: CashFlowTransactionRow = {
      ...data,
      value: convertToDecimal(data.value),
      date: format(parseISO(data.date), 'yyyy-MM-dd'),
    };

    openDialog({
      title: 'Editar informações da transação',
      type: 'modal',
      content: <TransactionForm defaultValues={defaultValues} />,
    });
  };

  const onDelete = (id: string, isSale: boolean) => {
    openDialog({
      title: 'Confirmar ação',
      type: 'modal',
      content: <TransactionDeleteModal ids={[id]} isSale={isSale} />,
    });
  };

  const onViewSaleInfo = (saleId: string) => {
    openDialog({
      title: 'Informações da venda',
      type: 'drawer',
      content: <SaleInfoDrawer id={saleId} />,
    });
  };

  return (
    <DashboardLayout title="Fluxo de Caixa">
      <PageActions>
        <PageActions.Section>
          <SearchBar placeholder="Buscar por descrição..." onSearch={resetFilter} />

          <Filter filter={filter} fields={filterFields} onApply={handleApplyFilter} />

          <PageActions.DeleteButton canShow={selectedRowsId.length > 0} onClick={onDeleteSelectedRows} />
        </PageActions.Section>

        <PageActions.Section>
          <Button onClick={openTransactionForm}>
            <PlusIcon size={14} weight="bold" />
            Nova transação
          </Button>
        </PageActions.Section>
      </PageActions>

      <CashflowTable
        data={transactions}
        isError={isError}
        isFetching={isFetching}
        refetch={refetch}
        selectedRows={selectedRows}
        onSelectionChange={setSelectedRows}
        onEdit={onEdit}
        onViewSaleInfo={onViewSaleInfo}
        onDelete={onDelete}
      />
    </DashboardLayout>
  );
}
