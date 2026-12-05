import type { ProductForm } from '@/features/products/types/product.types';
import type { TableParams } from '@/hooks/useTableParams';
import { api } from '@/lib/api';

const API_PATH = '/products';

export interface FetchProductsParams {
  fetchOnMount: boolean;
  search?: string;
}

export const productApi = {
  async list({ filter, ...params }: TableParams) {
    const response = await api.post(`${API_PATH}/list`, filter, { params });
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`${API_PATH}/${id}`);
    return response.data;
  },

  async create(data: ProductForm) {
    const response = await api.post(API_PATH, data);
    return response.data;
  },

  async search({ search }: FetchProductsParams) {
    const response = await api.get(`${API_PATH}/autocomplete`, { params: { search } });
    return response.data;
  },

  async getVariants(id: string) {
    const response = await api.get(`${API_PATH}/${id}/variants`);
    return response.data;
  },

  async update(data: ProductForm) {
    const { id, ...product } = data;

    const response = await api.patch(`${API_PATH}/${id}`, product);
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`${API_PATH}/${id}`);
    return response.data;
  },

  async bulkDelete(ids: string[]) {
    const response = await api.post(`${API_PATH}/bulk-delete`, { ids });
    return response.data;
  },
};
