export interface CashFlowTransactionRow {
  id: string;
  flow: 'inflow' | 'outflow';
  saleId?: string;
  description: string;
  category: string;
  date: string;
  value: number;
}

export type CashFlowTransactionForm = Omit<CashFlowTransactionRow, 'id' | 'saleId'>;

export interface CashFlowTransactionResponse {
  rows: CashFlowTransactionRow[];
  pageCount: number;
  rowCount: number;
}
