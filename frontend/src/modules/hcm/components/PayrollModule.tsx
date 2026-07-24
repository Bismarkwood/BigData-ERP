'use client';

import React from 'react';
import { DollarSign, FileText, Download, CheckCircle2, AlertCircle } from 'lucide-react';

interface PayrollModuleProps {
  activeColorBg?: string;
  activeColorText?: string;
}

export function PayrollModule({ activeColorBg = 'bg-blue-600', activeColorText = 'text-blue-600' }: PayrollModuleProps) {
  const payslips = [
    { id: 'PAY-101', period: 'May 2026', baseSalary: 'GHS 128,500.00', allowance: 'GHS 12,000.00', tax: 'GHS 18,500.00', netPay: 'GHS 122,000.00', status: 'processed' },
    { id: 'PAY-102', period: 'April 2026', baseSalary: 'GHS 125,000.00', allowance: 'GHS 10,500.00', tax: 'GHS 18,000.00', netPay: 'GHS 117,500.00', status: 'processed' },
    { id: 'PAY-103', period: 'March 2026', baseSalary: 'GHS 125,000.00', allowance: 'GHS 10,500.00', tax: 'GHS 18,000.00', netPay: 'GHS 117,500.00', status: 'processed' },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-8 py-6 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Payroll Processing</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">
              Process monthly employee payouts, allowance allocations, tax deductions, and download payslips.
            </p>
          </div>
          <button
            onClick={() => alert('Process Payroll Cycle (Simulation)')}
            className={`flex items-center gap-1.5 rounded-lg ${activeColorBg} px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-105 active:scale-[0.98] transition-all`}
          >
            <DollarSign size={16} />
            Run Payroll Cycle
          </button>
        </div>

        {/* Dashboard summary widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Last Month Payout</span>
            <span className="text-lg font-black text-slate-800 mt-1">₵122,000.00</span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">Successfully credited to 48 staff</span>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">SSNIT & Tax Obligations</span>
            <span className="text-lg font-black text-slate-800 mt-1">₵18,500.00</span>
            <span className="text-[9.5px] text-emerald-600 mt-1 font-bold">Cleared on June 15, 2026</span>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Active Payroll Status</span>
            <span className="text-lg font-black text-slate-850 mt-1 flex items-center gap-1.5">
              <CheckCircle2 size={18} className="text-emerald-500" /> Auto-Sync Active
            </span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">Synced with Ecobank Portal API</span>
          </div>
        </div>
      </div>

      {/* Main Table view */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Payroll ID</th>
                <th className="px-6 py-4">Pay Period</th>
                <th className="px-6 py-4">Base Payout</th>
                <th className="px-6 py-4">Allowances</th>
                <th className="px-6 py-4">Tax Deductions</th>
                <th className="px-6 py-4">Net Payout</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {payslips.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-slate-650">{p.id}</td>
                  <td className="px-6 py-4 font-bold text-slate-800">{p.period}</td>
                  <td className="px-6 py-4 font-semibold text-slate-600">{p.baseSalary}</td>
                  <td className="px-6 py-4 font-semibold text-slate-600">{p.allowance}</td>
                  <td className="px-6 py-4 font-bold text-rose-600">{p.tax}</td>
                  <td className="px-6 py-4 font-black text-slate-900">{p.netPay}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full">
                      Processed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => alert(`Downloading payroll batch report ${p.id} (Simulation)`)}
                      className="p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-lg transition-colors"
                      title="Download Ledger Report"
                    >
                      <Download size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
