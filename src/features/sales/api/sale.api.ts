import type { SaleForm, SaleInstallmentForm } from '@/features/sales/types/sale.types';
import type { TableParams } from '@/hooks/useTableParams';
import { api } from '@/lib/api';

const API_PATH = '/sales';

export const saleApi = {
  async list({ filter, ...params }: TableParams) {
    const response = await api.post(`${API_PATH}/list`, filter, { params });
    return response.data;
  },

  async create(data: SaleForm) {
    const response = await api.post(API_PATH, data);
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

  async getOverview(id: string) {
    const response = await api.get(`${API_PATH}/${id}/overview`);
    return response.data;
  },

  async getItems(id: string) {
    const response = await api.get(`${API_PATH}/${id}/items`);
    return response.data;
  },

  async getInstallments(id: string) {
    const response = await api.get(`${API_PATH}/${id}/installments`);
    return response.data;
  },

  async createInstallment(saleId: string, data: SaleInstallmentForm) {
    const response = await api.post(`${API_PATH}/${saleId}/installments`, data);
    return response.data;
  },

  async deleteInstallment(installmentId: string) {
    const response = await api.delete(`/transactions/${installmentId}`);
    return response.data;
  },
};
