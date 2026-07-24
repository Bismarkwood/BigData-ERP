'use client';

import React, { useState } from 'react';
import { FileText, Download, BarChart3, TrendingUp, Calendar, ArrowRight } from 'lucide-react';

interface ReportsProps {
  activeColorBg?: string;
  activeColorText?: string;
}

export function Reports({ activeColorBg = 'bg-blue-600', activeColorText = 'text-blue-600' }: ReportsProps) {
  const [selectedReport, setSelectedReport] = useState<'pnl' | 'balance-sheet' | 'cash-flow' | 'trial-balance'>('pnl');

  const reportCards = [
    { id: 'pnl', title: 'Profit & Loss Statement', desc: 'Income, cost of sales, operating expenses, and net profit margins.', icon: <TrendingUp size={16} /> },
    { id: 'balance-sheet', title: 'Balance Sheet', desc: 'Financial snapshot listing assets, liabilities, and shareholder equity.', icon: <FileText size={16} /> },
    { id: 'cash-flow', title: 'Statement of Cash Flows', desc: 'Inflow and outflow of cash from operating, investing, and financing activities.', icon: <BarChart3 size={16} /> },
    { id: 'trial-balance', title: 'Trial Balance Ledger', desc: 'Audit sheet listing credit and debit balances of all ledger accounts.', icon: <FileText size={16} /> },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-8 py-6 flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Financial Reports</h1>
          <p className="mt-1 text-sm text-slate-500 max-w-xl">
            Generate and export verified financial reports, ledgers, and statement audits.
          </p>
        </div>
      </div>

      {/* Content split */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Report selector */}
        <div className="w-full lg:w-[320px] flex flex-col gap-4 flex-shrink-0">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Statement Types</h3>
          
          <div className="flex flex-col gap-3">
            {reportCards.map(rc => {
              const isSelected = selectedReport === rc.id;
              return (
                <div
                  key={rc.id}
                  onClick={() => setSelectedReport(rc.id as any)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/20 ring-1 ring-blue-600/10'
                      : 'border-slate-200 bg-white hover:border-slate-350 hover:bg-slate-50/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                      isSelected ? `${activeColorBg} text-white` : 'bg-slate-100 text-slate-500'
                    }`}>
                      {rc.icon}
                    </div>
                    <span className="font-bold text-slate-800 text-xs tracking-tight">{rc.title}</span>
                  </div>
                  <p className="mt-2 text-[10.5px] font-medium text-slate-400 leading-relaxed">
                    {rc.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Report detail / generator preview */}
        <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs flex flex-col">
          <div className="flex items-start justify-between border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2 text-[10.5px] font-bold text-slate-400 font-mono uppercase">
                <span>Verified Audit Report</span>
                <span>•</span>
                <span className="text-emerald-600">FY 2026 Q2</span>
              </div>
              <h2 className="text-base font-bold text-slate-800 mt-1">
                {reportCards.find(r => r.id === selectedReport)?.title}
              </h2>
            </div>
            
            <button
              onClick={() => alert(`Exporting ${selectedReport} to PDF (Simulation)`)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 shadow-2xs"
            >
              <Download size={13} />
              Export PDF
            </button>
          </div>

          {/* Statement preview body */}
          <div className="flex-1 mt-6 flex flex-col justify-between">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div className="flex items-center gap-2 font-medium text-slate-600">
                  <Calendar size={13} className="text-slate-400" />
                  <span>Reporting Period:</span>
                  <span className="font-bold text-slate-800">April 1, 2026 – June 30, 2026</span>
                </div>
                <span className="font-bold text-slate-400">Currency: GHS</span>
              </div>

              {selectedReport === 'pnl' && (
                <div className="flex flex-col gap-3 font-semibold text-slate-700 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Sales Revenue</span>
                    <span className="text-slate-900 font-extrabold">₵312,000.00</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Cost of Goods Sold (COGS)</span>
                    <span className="text-slate-900 font-extrabold">(₵98,400.00)</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b-2 border-slate-200 bg-slate-50 px-2 rounded-md font-bold text-slate-850">
                    <span>Gross Profit</span>
                    <span>₵213,600.00</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Operating Expenses (Admin & Utilities)</span>
                    <span className="text-slate-900 font-extrabold">(₵15,000.00)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Tax Allocations</span>
                    <span className="text-slate-900 font-extrabold">(₵12,500.00)</span>
                  </div>
                  <div className="flex justify-between py-2 border-b-2 border-double border-slate-300 bg-emerald-50 px-2 rounded-md font-black text-emerald-800 text-sm">
                    <span>Net Income</span>
                    <span>₵186,100.00</span>
                  </div>
                </div>
              )}

              {selectedReport === 'balance-sheet' && (
                <div className="flex flex-col gap-3 font-semibold text-slate-700 text-xs">
                  <div className="py-0.5 font-black text-slate-400 uppercase tracking-wider text-[10px]">Assets</div>
                  <div className="flex justify-between py-1 border-b border-slate-100 pl-3">
                    <span className="text-slate-500">Cash and Cash Equivalents</span>
                    <span className="text-slate-900 font-extrabold">₵330,400.50</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100 pl-3">
                    <span className="text-slate-500">Accounts Receivable</span>
                    <span className="text-slate-900 font-extrabold">₵85,200.00</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b-2 border-slate-250 bg-slate-50 px-2 rounded-md font-bold text-slate-800">
                    <span>Total Assets</span>
                    <span>₵415,600.50</span>
                  </div>

                  <div className="py-0.5 font-black text-slate-400 uppercase tracking-wider text-[10px] mt-2">Liabilities & Equity</div>
                  <div className="flex justify-between py-1 border-b border-slate-100 pl-3">
                    <span className="text-slate-500">Accounts Payable</span>
                    <span className="text-slate-900 font-extrabold">₵46,600.00</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100 pl-3">
                    <span className="text-slate-500">Shareholder Equity</span>
                    <span className="text-slate-900 font-extrabold">₵369,000.50</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b-2 border-slate-250 bg-slate-50 px-2 rounded-md font-bold text-slate-800">
                    <span>Total Liabilities & Equity</span>
                    <span>₵415,600.50</span>
                  </div>
                </div>
              )}

              {(selectedReport === 'cash-flow' || selectedReport === 'trial-balance') && (
                <div className="py-12 flex flex-col items-center justify-center text-center text-slate-400">
                  <BarChart3 size={32} className="text-slate-300 mb-2" />
                  <p className="text-xs font-semibold">Report is ready for export.</p>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-[280px]">
                    Click the Export button to download the full transaction history and cash ledger reports.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-slate-100 pt-4 flex justify-between items-center text-[10.5px] font-semibold text-slate-400">
              <span>Prepared by Bismark Duah</span>
              <span className="flex items-center gap-1 hover:text-slate-655 cursor-pointer">
                View audit ledger history <ArrowRight size={11} />
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
