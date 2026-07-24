export interface JournalEntry {
  id: string;
  date: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
  status: 'posted' | 'pending' | 'draft';
  reference: string;
}

export interface Account {
  id: string;
  code: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  balance: number;
  currency: string;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  client: string;
  clientEmail: string;
  clientPhone: string;
  clientAddress: string;
  clientTIN: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  currency: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'recurring';
  payment: 'unpaid' | 'partial' | 'full';
  items: InvoiceItem[];
  activity: InvoiceActivity[];
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface InvoiceActivity {
  id: string;
  action: string;
  timestamp: string;
  color: string;
}

export interface FinanceKPI {
  label: string;
  value: string;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  icon: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export interface PaymentRecord {
  id: string;
  invoiceId: string;
  amount: number;
  date: string;
  method: 'bank_transfer' | 'mobile_money' | 'cash' | 'cheque';
  reference: string;
}

export interface ExpenseRecord {
  id: string;
  date: string;
  category: string;
  vendor: string;
  amount: number;
  currency: string;
  status: 'approved' | 'pending' | 'rejected';
  receipt?: string;
}

export interface Budget {
  id: string;
  name: string;
  department: string;
  allocated: number;
  spent: number;
  remaining: number;
  period: string;
}

export interface TaxRecord {
  id: string;
  type: 'VAT' | 'WHT' | 'CIT' | 'PAYE';
  period: string;
  amount: number;
  status: 'filed' | 'pending' | 'overdue';
  dueDate: string;
}
