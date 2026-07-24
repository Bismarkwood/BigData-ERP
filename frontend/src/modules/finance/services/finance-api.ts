import type { JournalEntry, Invoice, Account, PaymentRecord, ExpenseRecord, Budget, TaxRecord } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_FINANCE_SERVICE_URL || '/api/finance';

/**
 * Finance Microservice API Client
 * Handles all communication with the Finance service endpoints.
 */
export const financeApi = {
  // General Ledger
  async getEntries(params?: { status?: string; dateRange?: string }): Promise<JournalEntry[]> {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const res = await fetch(`${BASE_URL}/ledger/entries?${query}`);
    return res.json();
  },

  async createEntry(entry: Omit<JournalEntry, 'id'>): Promise<JournalEntry> {
    const res = await fetch(`${BASE_URL}/ledger/entries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    return res.json();
  },

  async getAccounts(): Promise<Account[]> {
    const res = await fetch(`${BASE_URL}/ledger/accounts`);
    return res.json();
  },

  // Invoices
  async getInvoices(params?: { status?: string; client?: string }): Promise<Invoice[]> {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const res = await fetch(`${BASE_URL}/invoices?${query}`);
    return res.json();
  },

  async getInvoiceById(id: string): Promise<Invoice> {
    const res = await fetch(`${BASE_URL}/invoices/${id}`);
    return res.json();
  },

  async createInvoice(invoice: Omit<Invoice, 'id'>): Promise<Invoice> {
    const res = await fetch(`${BASE_URL}/invoices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invoice),
    });
    return res.json();
  },

  async sendReminder(invoiceId: string): Promise<void> {
    await fetch(`${BASE_URL}/invoices/${invoiceId}/remind`, { method: 'POST' });
  },

  // Payments
  async getPayments(invoiceId?: string): Promise<PaymentRecord[]> {
    const url = invoiceId
      ? `${BASE_URL}/payments?invoiceId=${invoiceId}`
      : `${BASE_URL}/payments`;
    const res = await fetch(url);
    return res.json();
  },

  async recordPayment(payment: Omit<PaymentRecord, 'id'>): Promise<PaymentRecord> {
    const res = await fetch(`${BASE_URL}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payment),
    });
    return res.json();
  },

  // Expenses
  async getExpenses(): Promise<ExpenseRecord[]> {
    const res = await fetch(`${BASE_URL}/expenses`);
    return res.json();
  },

  async createExpense(expense: Omit<ExpenseRecord, 'id'>): Promise<ExpenseRecord> {
    const res = await fetch(`${BASE_URL}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expense),
    });
    return res.json();
  },

  // Budgets
  async getBudgets(): Promise<Budget[]> {
    const res = await fetch(`${BASE_URL}/budgets`);
    return res.json();
  },

  // Taxes
  async getTaxRecords(): Promise<TaxRecord[]> {
    const res = await fetch(`${BASE_URL}/taxes`);
    return res.json();
  },
};
