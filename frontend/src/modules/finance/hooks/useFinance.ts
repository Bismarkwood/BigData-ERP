import { useState } from 'react';

export function useFinance() {
  const [financeSubTab, setFinanceSubTab] = useState<
    'overview' | 'general-ledger' | 'invoices' | 'payments' | 'expenses' | 'taxes' | 'budgets' | 'reports'
  >('overview');

  const [glTab, setGlTab] = useState<'entries' | 'accounts'>('entries');
  const [invoiceTab, setInvoiceTab] = useState<string>('all');
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [isNewEntryOpen, setIsNewEntryOpen] = useState(false);
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);

  // GL Filter states
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [dateFilter, setDateFilter] = useState('All Time');

  // New Entry form
  const [entryDate, setEntryDate] = useState('2026-05-21');
  const [entryAccount, setEntryAccount] = useState('');
  const [entryDesc, setEntryDesc] = useState('');
  const [entryDebit, setEntryDebit] = useState('0.00');
  const [entryCredit, setEntryCredit] = useState('0.00');

  return {
    financeSubTab,
    setFinanceSubTab,
    glTab,
    setGlTab,
    invoiceTab,
    setInvoiceTab,
    selectedInvoice,
    setSelectedInvoice,
    isNewEntryOpen,
    setIsNewEntryOpen,
    isNewInvoiceOpen,
    setIsNewInvoiceOpen,
    statusFilter,
    setStatusFilter,
    dateFilter,
    setDateFilter,
    entryDate,
    setEntryDate,
    entryAccount,
    setEntryAccount,
    entryDesc,
    setEntryDesc,
    entryDebit,
    setEntryDebit,
    entryCredit,
    setEntryCredit,
  };
}
