import type {
  AccountPaymentForm,
  ReceivableForm,
  ReceivableReverseForm,
} from '@/features/receivables/types/receivable.types';
import type { TableParams } from '@/hooks/useTableParams';
import { api } from '@/lib/api';

const API_PATH = '/receivables';

export const receivableApi = {
  async list({ filter, ...params }: TableParams) {
    const response = await api.post(`${API_PATH}/list`, filter, { params });
    return response.data;
  },

  async create(data: ReceivableForm) {
    const response = await api.post(`${API_PATH}`, data);
    return response.data;
  },

  async update(data: Partial<ReceivableForm>) {
    const { id, ...body } = data;

    const response = await api({
      method: 'PATCH',
      url: `${API_PATH}/${id}`,
      data: body,
    });
    return response.data;
  },

  async delete({ id }: { id: string }) {
    const response = await api.delete(`${API_PATH}/${id}`);
    return response.data;
  },

  async cancel({ id }: { id: string }) {
    const response = await api.post(`${API_PATH}/${id}/cancel`);
    return response.data;
  },

  async uncancel({ id }: { id: string }) {
    const response = await api.post(`${API_PATH}/${id}/uncancel`);
    return response.data;
  },

  async reverse({ id, ...data }: { id: string } & ReceivableReverseForm) {
    const response = await api.post(`${API_PATH}/${id}/reverse`, data);
    return response.data;
  },

  async createPayments(params: { customerId: string; receivables?: string[] } & AccountPaymentForm) {
    const response = await api.post(`${API_PATH}/payments`, params);
    return response.data;
  },

  async getPayments(id: string) {
    const response = await api.get(`${API_PATH}/${id}/payments`);
    return response.data;
  },

  async getFromCustomer(id: string) {
    const response = await api.get(`${API_PATH}?customerId=${id}`);
    return response.data;
  },
};
