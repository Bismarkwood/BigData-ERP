'use client';

import React from 'react';
import { Plus } from 'lucide-react';

interface GeneralLedgerProps {
  glTab: 'entries' | 'accounts';
  setGlTab: (tab: 'entries' | 'accounts') => void;
  isNewEntryOpen: boolean;
  setIsNewEntryOpen: (open: boolean) => void;
}

/**
 * General Ledger - Journal entries and chart of accounts.
 * Extracted from the monolith dashboard page.
 */
export function GeneralLedger({ glTab, setGlTab, setIsNewEntryOpen }: GeneralLedgerProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="border-b border-slate-200 bg-white px-8 py-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">General Ledger</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">
              The main accounting book for recording and reviewing all company financial transactions.
            </p>
          </div>
          <button
            onClick={() => setIsNewEntryOpen(true)}
            className="flex items-center gap-1.5 rounded-lg bg-[#007fff] px-4 py-2.5 text-sm font-semibold text-white shadow-none hover:brightness-105 active:scale-[0.98] transition-all"
          >
            <Plus size={16} strokeWidth={2.5} />
            New Entry
          </button>
        </div>

        {/* Nav Tabs */}
        <div className="mt-6 flex items-center gap-6 border-b border-slate-200/60">
          {([
            { id: 'entries' as const, label: 'Entries' },
            { id: 'accounts' as const, label: 'Accounts' },
          ]).map(tab => (
            <button
              key={tab.id}
              onClick={() => setGlTab(tab.id)}
              className={`relative pb-3 text-sm font-medium transition-all ${
                glTab === tab.id
                  ? 'text-blue-600'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
              {glTab === tab.id && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] rounded-t-full bg-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <p className="text-sm text-slate-500">
          {glTab === 'entries' ? 'Journal entries will be displayed here.' : 'Chart of accounts will be displayed here.'}
        </p>
      </div>
    </div>
  );
}
