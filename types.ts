export enum TransactionType {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT'
}

export interface JournalEntry {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  status: 'POSTED' | 'PENDING';
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  unitPrice: number;
  reorderLevel: number;
  lastUpdated: string;
}

export interface FinancialMetric {
  label: string;
  value: number;
  trend: number; // percentage change
  trendDirection: 'up' | 'down';
}

export type ViewState = 'DASHBOARD' | 'LEDGER' | 'INVENTORY' | 'AI_ADVISOR';