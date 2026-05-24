'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { ZohoInvoiceModal } from './ZohoInvoiceModal';

interface InvoicesProps {
  invoiceTab: string;
  setInvoiceTab: (tab: string) => void;
  onSelectInvoice: (id: string) => void;
  isNewInvoiceOpen: boolean;
  setIsNewInvoiceOpen: (open: boolean) => void;
}

/**
 * Invoices - List, filter, and manage client invoices.
 * Extracted from the monolith dashboard page.
 */
export function Invoices({ invoiceTab, setInvoiceTab, onSelectInvoice, isNewInvoiceOpen, setIsNewInvoiceOpen }: InvoicesProps) {
  const tabs = [
    { id: 'all', label: 'All Invoices' },
    { id: 'drafts', label: 'Drafts' },
    { id: 'sent', label: 'Sent' },
    { id: 'paid', label: 'Paid' },
    { id: 'overdue', label: 'Overdue' },
    { id: 'recurring', label: 'Recurring' },
  ];

  const invoices = [
    { no: 'INV-00021', client: 'Ghana Shippers Authority', amount: 'GHS 12,000', dueDate: '2026-06-15', status: 'Sent' },
    { no: 'INV-00022', client: 'Pharmacy Council', amount: 'GHS 8,500', dueDate: '2026-06-20', status: 'Paid' },
    { no: 'INV-00023', client: 'GRA Demo Project', amount: 'USD 2,000', dueDate: '2026-05-30', status: 'Overdue' },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 bg-white px-8 py-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Invoices</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">Create, send, and track client invoices from one place.</p>
          </div>
          <button
            onClick={() => setIsNewInvoiceOpen(true)}
            className="flex items-center gap-1.5 rounded-lg bg-[#007fff] px-4 py-2.5 text-sm font-semibold text-white shadow-none hover:brightness-105 active:scale-[0.98] transition-all"
          >
            <Plus size={16} strokeWidth={2.5} />
            New Invoice
          </button>
        </div>

        {/* Nav Tabs */}
        <div className="mt-6 flex items-center gap-6 border-b border-slate-200/60">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setInvoiceTab(tab.id)}
              className={`relative pb-3 text-sm font-medium transition-all ${
                invoiceTab === tab.id
                  ? 'text-blue-600'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
              {invoiceTab === tab.id && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] rounded-t-full bg-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Invoice No.</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {invoices.map((inv) => (
                <tr
                  key={inv.no}
                  className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                  onClick={() => onSelectInvoice(inv.no)}
                >
                  <td className="px-6 py-4 font-bold text-slate-900">{inv.no}</td>
                  <td className="px-6 py-4 font-semibold text-slate-700">{inv.client}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">{inv.amount}</td>
                  <td className="px-6 py-4 font-medium text-slate-500">{inv.dueDate}</td>
                  <td className="px-6 py-4 font-medium text-slate-500">{inv.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {isNewInvoiceOpen && (
          <ZohoInvoiceModal onClose={() => setIsNewInvoiceOpen(false)} />
        )}
      </div>
    </div>
  );
}
