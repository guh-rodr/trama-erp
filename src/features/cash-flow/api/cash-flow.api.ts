import type { CashFlowTransactionForm, CashFlowTransactionRow } from '@/features/cash-flow/types/cash-flow.types';
import type { TableParams } from '@/hooks/useTableParams';
import { api } from '@/lib/api';

const API_PATH = '/cashflow-transactions';

export const cashFlowApi = {
  async listTransactions({ filter, ...params }: TableParams) {
    const response = await api.post(`${API_PATH}/list`, filter, { params });
    return response.data;
  },

  async createTransaction(data: CashFlowTransactionForm) {
    const response = await api.post(API_PATH, data);
    return response.data;
  },

  async updateTransaction(data: CashFlowTransactionRow) {
    const { id, ...body } = data;

    const response = await api({
      method: 'PATCH',
      url: `${API_PATH}/${id}`,
      data: body,
    });
    return response.data;
  },

  async deleteTransaction(id: string) {
    const response = await api.delete(`${API_PATH}/${id}`);
    return response.data;
  },

  async bulkDeleteTransactions(ids: string[]) {
    const response = await api.delete(`${API_PATH}`, {
      data: { ids },
    });
    return response.data;
  },
};
