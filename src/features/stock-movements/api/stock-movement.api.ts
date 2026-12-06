import type {
  StockMovementFetchParams,
  StockMovementForm,
} from '@/features/stock-movements/types/stock-movement.types';
import type { TableParams } from '@/hooks/useTableParams';
import { api } from '@/lib/api';

const API_PATH = '/stock-movements';

export const stockMovementApi = {
  async list({ filter, ...params }: TableParams) {
    const response = await api.post(`${API_PATH}/list`, filter, { params });
    return response.data;
  },

  async create(data: StockMovementForm) {
    const response = await api.post(API_PATH, data);
    return response.data;
  },

  async getFromProduct(params: StockMovementFetchParams) {
    const response = await api.get(`${API_PATH}`, { params });
    return response.data;
  },
};
