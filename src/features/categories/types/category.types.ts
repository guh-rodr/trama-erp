import type { ProductRow } from '@/features/products/types/product.types';

export interface FetchCategoriesParams {
  fetchOnMount: boolean;
  canFetchModels: boolean;
  search?: string;
}

export interface CategoryForm {
  id?: string;
  name: string;
}

export interface CategoryRow {
  id: string;
  name: string;
  productCount: number;
}

export interface CategoryResponse {
  pageCount: number;
  rowCount: number;
  rows: CategoryRow[];
}

export interface CategoryOption {
  id: string;
  name: string;
  products: Pick<ProductRow, 'id' | 'name'>[];
}
