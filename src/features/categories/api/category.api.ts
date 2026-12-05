import type { CategoryForm, FetchCategoriesParams } from '@/features/categories/types/category.types';
import type { TableParams } from '@/hooks/useTableParams';
import { api } from '@/lib/api';

const API_PATH = '/categories';

export const categoryApi = {
  async list({ filter, ...params }: TableParams) {
    const response = await api.post(`${API_PATH}/list`, filter, { params });
    return response.data;
  },

  async search({ search, canFetchModels }: FetchCategoriesParams) {
    const response = await api.get(`${API_PATH}/autocomplete`, { params: { search, fetchModels: canFetchModels } });
    return response.data;
  },

  async create(data: CategoryForm) {
    const response = await api.post(API_PATH, data);
    return response.data;
  },

  async update({ id, ...data }: CategoryForm) {
    const response = await api.patch(`${API_PATH}/${id}`, data);
    return response.data;
  },

  async delete({ id }: { id: string }) {
    const response = await api.delete(`${API_PATH}/${id}`);
    return response.data;
  },
};
