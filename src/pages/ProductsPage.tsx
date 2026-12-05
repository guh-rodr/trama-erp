import { useCategoriesSearch } from '@/features/categories/hooks/useCategoriesSearch';
import type { CategoryRow } from '@/features/categories/types/category.types';
import { ProductDeleteModal } from '@/features/products/components/ProductDeleteModal';
import { ProductFormDrawer } from '@/features/products/components/ProductFormDrawer';
import { ProductInfoDrawer } from '@/features/products/components/ProductInfoDrawer';
import { ProductsTable } from '@/features/products/components/ProductsTable';
import { StockMovementFormDrawer } from '@/features/products/components/StockMovementDrawer';
import { useProducts } from '@/features/products/hooks/useProducts';
import type { FilterFieldProps, FilterForm } from '@/types/filters';
import { PlusIcon } from '@phosphor-icons/react';
import { useMemo } from 'react';
import { Button } from '../components/Button';
import { DashboardLayout } from '../components/DashboardLayout';
import { Filter } from '../components/Filter/Filter';
import { PageActions } from '../components/PageActions/PageActions';
import { SearchBar } from '../components/SearchBar';
import { useDialog } from '../contexts/dialog/dialog-context';
import { useFilter } from '../hooks/useFilter';
import { usePageTitle } from '../hooks/usePageTitle';
import { useRowSelection } from '../hooks/useRowSelection';

export function ProductsPage() {
  usePageTitle('Produtos');

  const { data: products, isFetching, isError, refetch } = useProducts();
  const { data: categories } = useCategoriesSearch({ fetchOnMount: true, canFetchModels: false });
  const options = useMemo(() => categories?.map(({ id, name }) => ({ label: name, value: id })) ?? [], [categories]);

  const filterFields: FilterFieldProps[] = useMemo(() => {
    return [
      { key: 'name', label: 'Nome', type: 'text' },
      { key: 'categoryId', label: 'Categoria', type: 'enum', options },
      { key: 'quantity', label: 'Estoque total', type: 'number' },
    ];
  }, [options]);

  const { selectedRows, selectedRowsId, clearSelectedRows, setSelectedRows } = useRowSelection();
  const { openDialog } = useDialog();

  const { filter, setFilter } = useFilter();

  const handleApplyFilter = (filter: FilterForm) => {
    setFilter(filter);
    clearSelectedRows();
  };

  const openProductForm = () => {
    openDialog({
      title: 'Adicionar novo produto',
      type: 'drawer',
      content: <ProductFormDrawer />,
    });
  };

  const onDeleteSelectedRows = () => {
    openDialog({
      title: 'Confirmar ação',
      type: 'modal',
      content: <ProductDeleteModal onDelete={clearSelectedRows} ids={selectedRowsId} />,
    });
  };

  const onCreateStockMovement = (rowId: string, rowName: string, currentStock: number) => {
    openDialog({
      title: 'Movimentar estoque',
      type: 'drawer',
      content: <StockMovementFormDrawer productId={rowId} productName={rowName} currentStock={currentStock} />,
    });
  };

  const onViewInfo = (rowId: string) => {
    openDialog({
      title: 'Informações do produto',
      type: 'drawer',
      content: <ProductInfoDrawer id={rowId} />,
    });
  };

  const onEdit = (rowId: string, category: Pick<CategoryRow, 'id' | 'name'>) => {
    openDialog({
      title: 'Editar informações do produto',
      type: 'drawer',
      content: <ProductFormDrawer defaultProductId={rowId} defaultCategory={category} />,
    });
  };

  const onDelete = (rowId: string) => {
    openDialog({
      title: 'Confirmação',
      type: 'modal',
      content: <ProductDeleteModal ids={[rowId]} />,
    });
  };

  return (
    <DashboardLayout title="Produtos">
      <PageActions>
        <PageActions.Section>
          <SearchBar placeholder="Buscar por nome" />

          <Filter filter={filter} fields={filterFields} onApply={handleApplyFilter} />

          <PageActions.DeleteButton canShow={selectedRowsId.length > 0} onClick={onDeleteSelectedRows} />
        </PageActions.Section>

        <PageActions.Section>
          <Button onClick={openProductForm}>
            <PlusIcon size={14} weight="bold" />
            Novo produto
          </Button>
        </PageActions.Section>
      </PageActions>

      <ProductsTable
        data={products}
        isError={isError}
        isFetching={isFetching}
        refetch={refetch}
        selectedRows={selectedRows}
        onSelectionChange={setSelectedRows}
        onCreateStockMovement={onCreateStockMovement}
        onViewInfo={onViewInfo}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </DashboardLayout>
  );
}
