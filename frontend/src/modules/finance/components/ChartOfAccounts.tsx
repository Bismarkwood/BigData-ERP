'use client';

import React, { useState } from 'react';
import { Plus, Search, BookOpen, Shield, FolderOpen, ArrowUpDown } from 'lucide-react';

interface ChartOfAccountsProps {
  activeColorBg?: string;
  activeColorText?: string;
}

interface Account {
  code: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';
  currency: string;
  balance: number;
  status: 'active' | 'inactive';
}

export function ChartOfAccounts({ activeColorBg = 'bg-blue-600', activeColorText = 'text-blue-600' }: ChartOfAccountsProps) {
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<'All' | 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense'>('All');

  const accounts: Account[] = [
    { code: '1010', name: 'Cash on Hand', type: 'Asset', currency: 'GHS', balance: 45000.00, status: 'active' },
    { code: '1020', name: 'Ecobank Operating Account', type: 'Asset', currency: 'GHS', balance: 285400.50, status: 'active' },
    { code: '1200', name: 'Accounts Receivable', type: 'Asset', currency: 'GHS', balance: 85200.00, status: 'active' },
    { code: '2010', name: 'Accounts Payable', type: 'Liability', currency: 'GHS', balance: 34100.00, status: 'active' },
    { code: '2020', name: 'GRA VAT Clearing', type: 'Liability', currency: 'GHS', balance: 12500.00, status: 'active' },
    { code: '3010', name: 'Shareholder Capital', type: 'Equity', currency: 'GHS', balance: 250000.00, status: 'active' },
    { code: '4010', name: 'Timber Sales Revenue', type: 'Revenue', currency: 'GHS', balance: 312000.00, status: 'active' },
    { code: '4020', name: 'Consulting Services Income', type: 'Revenue', currency: 'USD', balance: 12000.00, status: 'active' },
    { code: '5010', name: 'Concession Logging Costs', type: 'Expense', currency: 'GHS', balance: 98400.00, status: 'active' },
    { code: '5050', name: 'Office Rent & Utilities', type: 'Expense', currency: 'GHS', balance: 15000.00, status: 'active' },
  ];

  const filtered = accounts.filter(acc => {
    const matchesSearch = acc.name.toLowerCase().includes(search.toLowerCase()) || acc.code.includes(search);
    const matchesType = selectedType === 'All' || acc.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-8 py-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Chart of Accounts</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">
              Organize and track your assets, liabilities, equity, revenues, and expenses.
            </p>
          </div>
          <button
            onClick={() => alert('Add Account Modal (Simulation)')}
            className={`flex items-center gap-1.5 rounded-lg ${activeColorBg} px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-105 active:scale-[0.98] transition-all`}
          >
            <Plus size={16} strokeWidth={2.5} />
            New Account
          </button>
        </div>

        {/* Toolbar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 bg-slate-100 p-0.5 rounded-xl border border-slate-200/40 text-xs font-bold text-slate-500">
            {(['All', 'Asset', 'Liability', 'Equity', 'Revenue', 'Expense'] as const).map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                  selectedType === type ? 'bg-white text-slate-800 shadow-xs' : 'hover:text-slate-800'
                }`}
              >
                {type === 'All' ? 'All Types' : type}
              </button>
            ))}
          </div>

          <div className="relative w-64">
            <Search className="absolute left-3.5 top-3 text-slate-400" size={14} />
            <input
              type="text"
              placeholder="Search by code or name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 pl-9.5 pr-4 py-2 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden transition-all bg-slate-50/50"
            />
          </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Account Code</th>
                <th className="px-6 py-4">Account Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Currency</th>
                <th className="px-6 py-4 text-right">Balance</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-400 text-xs font-semibold">
                    No accounts found matching search filters.
                  </td>
                </tr>
              ) : (
                filtered.map(acc => (
                  <tr key={acc.code} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-slate-650">{acc.code}</td>
                    <td className="px-6 py-4 font-semibold text-slate-800">{acc.name}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        acc.type === 'Asset' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                        acc.type === 'Liability' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                        acc.type === 'Equity' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                        acc.type === 'Revenue' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                        'bg-rose-50 text-rose-700 border-rose-100'
                      }`}>
                        {acc.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-400">{acc.currency}</td>
                    <td className="px-6 py-4 text-right font-extrabold text-slate-900">
                      {acc.currency === 'USD' ? '$' : '₵'}{acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" title="Active" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
