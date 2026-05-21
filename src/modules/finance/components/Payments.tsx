'use client';

import React, { useState } from 'react';
import {
  Plus, Search, ChevronDown, MoreHorizontal, ArrowDownLeft, ArrowUpRight,
  Clock, XCircle, Wallet, Send, Download,
  CreditCard, Building2, Smartphone, Banknote, FileText,
} from 'lucide-react';
import { RecordPaymentModal } from './RecordPaymentModal';
import { MakePaymentModal } from './MakePaymentModal';

interface PaymentsProps {
  activeColorBg: string;
  activeColorText: string;
}

type PaymentTab = 'all' | 'incoming' | 'outgoing' | 'pending' | 'completed' | 'failed';

interface Payment {
  id: string;
  type: 'incoming' | 'outgoing';
  related: string;
  party: string;
  partyInitials: string;
  partyType: string;
  amount: string;
  amountValue: number;
  method: 'Bank Transfer' | 'Card' | 'GhIPSS' | 'Mobile Money' | 'Cash' | 'Cheque';
  status: 'Completed' | 'Pending' | 'Processing' | 'Failed' | 'Approved' | 'Draft';
  date: string;
  reference: string;
}

const samplePayments: Payment[] = [
  { id: 'PAY-0001', type: 'incoming', related: 'INV-00021', party: 'Ghana Shippers Authority', partyInitials: 'GS', partyType: 'Government Agency', amount: 'GHS 12,000.00', amountValue: 12000, method: 'Bank Transfer', status: 'Completed', date: '21 May 2026', reference: 'TXN-GS-887421' },
  { id: 'PAY-0002', type: 'outgoing', related: 'BILL-00008', party: 'AWS Cloud Services', partyInitials: 'AW', partyType: 'Vendor', amount: 'GHS 4,200.00', amountValue: 4200, method: 'Card', status: 'Pending', date: '21 May 2026', reference: 'CHG-AWS-552' },
  { id: 'PAY-0003', type: 'outgoing', related: 'TAX-00004', party: 'Ghana Revenue Authority', partyInitials: 'GR', partyType: 'Tax Body', amount: 'GHS 6,800.00', amountValue: 6800, method: 'GhIPSS', status: 'Completed', date: '20 May 2026', reference: 'GHIPSS-2026-0044' },
  { id: 'PAY-0004', type: 'incoming', related: 'INV-00022', party: 'Pharmacy Council', partyInitials: 'PC', partyType: 'Regulatory Body', amount: 'GHS 8,500.00', amountValue: 8500, method: 'Bank Transfer', status: 'Completed', date: '18 May 2026', reference: 'TXN-PC-441890' },
  { id: 'PAY-0005', type: 'outgoing', related: 'PAYROLL-05', party: 'Staff Payroll - May', partyInitials: 'SP', partyType: 'Payroll', amount: 'GHS 28,500.00', amountValue: 28500, method: 'Bank Transfer', status: 'Approved', date: '15 May 2026', reference: 'PAYRL-2026-05' },
  { id: 'PAY-0006', type: 'incoming', related: 'INV-00023', party: 'GRA Demo Project', partyInitials: 'GR', partyType: 'Government Revenue', amount: 'USD 500.00', amountValue: 500, method: 'Bank Transfer', status: 'Completed', date: '12 May 2026', reference: 'TXN-GRA-DEMO-01' },
  { id: 'PAY-0007', type: 'outgoing', related: 'BILL-00009', party: 'Vodafone Ghana', partyInitials: 'VF', partyType: 'Vendor', amount: 'GHS 1,250.00', amountValue: 1250, method: 'Mobile Money', status: 'Failed', date: '11 May 2026', reference: 'MOMO-VF-1109' },
  { id: 'PAY-0008', type: 'outgoing', related: 'BILL-00010', party: 'Office Supplies Co.', partyInitials: 'OS', partyType: 'Vendor', amount: 'GHS 850.00', amountValue: 850, method: 'Cheque', status: 'Processing', date: '10 May 2026', reference: 'CHQ-440021' },
];

const statusStyles: Record<Payment['status'], { bg: string; text: string; ring: string; dot: string }> = {
  Completed:  { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-600/20', dot: 'bg-emerald-500' },
  Pending:    { bg: 'bg-amber-50',   text: 'text-amber-700',   ring: 'ring-amber-600/20',   dot: 'bg-amber-500' },
  Processing: { bg: 'bg-blue-50',    text: 'text-blue-700',    ring: 'ring-blue-600/20',    dot: 'bg-blue-500' },
  Approved:   { bg: 'bg-indigo-50',  text: 'text-indigo-700',  ring: 'ring-indigo-600/20',  dot: 'bg-indigo-500' },
  Failed:     { bg: 'bg-rose-50',    text: 'text-rose-700',    ring: 'ring-rose-600/20',    dot: 'bg-rose-500' },
  Draft:      { bg: 'bg-slate-50',   text: 'text-slate-600',   ring: 'ring-slate-400/20',   dot: 'bg-slate-400' },
};

const methodIcons: Record<Payment['method'], React.ReactNode> = {
  'Bank Transfer': <Building2 size={12} strokeWidth={2.2} />,
  'Card':          <CreditCard size={12} strokeWidth={2.2} />,
  'GhIPSS':        <Wallet size={12} strokeWidth={2.2} />,
  'Mobile Money':  <Smartphone size={12} strokeWidth={2.2} />,
  'Cash':          <Banknote size={12} strokeWidth={2.2} />,
  'Cheque':        <FileText size={12} strokeWidth={2.2} />,
};

export function Payments({ activeColorBg, activeColorText }: PaymentsProps) {
  const [paymentTab, setPaymentTab] = useState<PaymentTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [isMakeOpen, setIsMakeOpen] = useState(false);

  const tabs: { id: PaymentTab; label: string; count?: number }[] = [
    { id: 'all', label: 'All Payments', count: samplePayments.length },
    { id: 'incoming', label: 'Incoming', count: samplePayments.filter(p => p.type === 'incoming').length },
    { id: 'outgoing', label: 'Outgoing', count: samplePayments.filter(p => p.type === 'outgoing').length },
    { id: 'pending', label: 'Pending', count: samplePayments.filter(p => p.status === 'Pending' || p.status === 'Processing' || p.status === 'Approved').length },
    { id: 'completed', label: 'Completed', count: samplePayments.filter(p => p.status === 'Completed').length },
    { id: 'failed', label: 'Failed', count: samplePayments.filter(p => p.status === 'Failed').length },
  ];

  const filtered = samplePayments.filter(p => {
    if (paymentTab === 'incoming' && p.type !== 'incoming') return false;
    if (paymentTab === 'outgoing' && p.type !== 'outgoing') return false;
    if (paymentTab === 'pending' && !['Pending', 'Processing', 'Approved'].includes(p.status)) return false;
    if (paymentTab === 'completed' && p.status !== 'Completed') return false;
    if (paymentTab === 'failed' && p.status !== 'Failed') return false;
    if (searchQuery && !`${p.id} ${p.party} ${p.related} ${p.reference}`.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const totalReceived = samplePayments.filter(p => p.type === 'incoming' && p.status === 'Completed').reduce((s, p) => s + p.amountValue, 0);
  const totalPaid = samplePayments.filter(p => p.type === 'outgoing' && p.status === 'Completed').reduce((s, p) => s + p.amountValue, 0);
  const pendingAmt = samplePayments.filter(p => ['Pending', 'Processing', 'Approved'].includes(p.status)).reduce((s, p) => s + p.amountValue, 0);
  const failedCount = samplePayments.filter(p => p.status === 'Failed').length;

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#F8FAFC]">
      {/* ── HEADER ── */}
      <div className="flex-shrink-0 border-b border-slate-200 bg-white px-8 py-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Payments</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-2xl">
              Track incoming and outgoing payments across clients, vendors, staff, and statutory obligations.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
              <Download size={13} strokeWidth={2.5} /> Export
            </button>
            <button
              onClick={() => setIsMakeOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
            >
              <Send size={13} strokeWidth={2.5} /> Make Payment
            </button>
            <button
              onClick={() => setIsRecordOpen(true)}
              className={`flex items-center gap-2 rounded-xl ${activeColorBg} px-4 py-2.5 text-[13px] font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
            >
              <Plus size={14} strokeWidth={2.5} /> Record Payment
            </button>
          </div>
        </div>

        {/* KPI Cards - same design system as GL/Invoices */}
        <div className="mt-6 grid grid-cols-4 gap-5">
          <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Received</div>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <ArrowDownLeft size={14} strokeWidth={2.5} />
              </div>
            </div>
            <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">GHS {totalReceived.toLocaleString()}</div>
            <div className="mt-2 text-[11px] font-medium text-emerald-600 flex items-center gap-1">
              <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-100">
                <ArrowDownLeft size={8} strokeWidth={3} />
              </span>
              From 2 completed invoices
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Paid Out</div>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <ArrowUpRight size={14} strokeWidth={2.5} />
              </div>
            </div>
            <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">GHS {totalPaid.toLocaleString()}</div>
            <div className="mt-2 text-[11px] font-medium text-slate-400">
              Across vendors and tax bodies
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Pending Payments</div>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Clock size={14} strokeWidth={2.5} />
              </div>
            </div>
            <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">GHS {pendingAmt.toLocaleString()}</div>
            <div className="mt-2 text-[11px] font-medium text-slate-400">
              Awaiting approval or processing
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-rose-200/80 bg-gradient-to-br from-rose-50 to-rose-100/50 p-5 transition-all hover:border-rose-300">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-rose-400/10 blur-2xl group-hover:bg-rose-400/20 transition-all" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="text-[11px] font-bold text-rose-700/70 uppercase tracking-wider">Failed Payments</div>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200/50 text-rose-700">
                <XCircle size={14} strokeWidth={2.5} />
              </div>
            </div>
            <div className="relative z-10 mt-4 text-2xl font-black tracking-tight text-rose-700">{failedCount}</div>
            <div className="relative z-10 mt-2 text-[11px] font-medium text-rose-600/80 flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              Requires attention
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex items-center gap-6 border-b border-slate-200/60">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setPaymentTab(tab.id)}
              className={`relative flex items-center gap-2 pb-3 text-sm font-medium transition-all ${
                paymentTab === tab.id ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  paymentTab === tab.id ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                }`}>{tab.count}</span>
              )}
              {paymentTab === tab.id && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] rounded-t-full bg-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── BODY: TABLE ── */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          {/* Filter bar */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID, party, invoice, or reference..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#0D8BFF] focus:bg-white focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                Method: All <ChevronDown size={13} className="text-slate-400" />
              </button>
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                Date: This Month <ChevronDown size={13} className="text-slate-400" />
              </button>
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                Currency: All <ChevronDown size={13} className="text-slate-400" />
              </button>
            </div>
          </div>

          {/* Table */}
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80">
              <tr>
                <th className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Payment ID</th>
                <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Type</th>
                <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Related</th>
                <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Party</th>
                <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-right">Amount</th>
                <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Method</th>
                <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Status</th>
                <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Date</th>
                <th className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => {
                const sc = statusStyles[p.status];
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition-colors group cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="text-[13px] font-bold text-slate-900">{p.id}</div>
                      <div className="text-[10px] font-medium text-slate-400">{p.reference}</div>
                    </td>
                    <td className="px-4 py-4">
                      {p.type === 'incoming' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
                          <ArrowDownLeft size={10} strokeWidth={3} /> Incoming
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
                          <ArrowUpRight size={10} strokeWidth={3} /> Outgoing
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-[12px] font-bold ${activeColorText} hover:underline`}>{p.related}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-[10px] font-black ${
                          p.type === 'incoming' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'
                        }`}>{p.partyInitials}</div>
                        <div>
                          <div className="text-[12px] font-semibold text-slate-800">{p.party}</div>
                          <div className="text-[10px] font-medium text-slate-400">{p.partyType}</div>
                        </div>
                      </div>
                    </td>
                    <td className={`px-4 py-4 text-right text-[13px] font-black whitespace-nowrap ${
                      p.type === 'incoming' ? 'text-emerald-600' : 'text-slate-800'
                    }`}>
                      {p.type === 'incoming' ? '+' : '−'} {p.amount}
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600">
                        <span className="text-slate-400">{methodIcons[p.method]}</span>
                        {p.method}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${sc.bg} ${sc.text} ${sc.ring}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[12px] font-medium text-slate-500 whitespace-nowrap">{p.date}</td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-slate-400 hover:text-[#0D8BFF] transition-colors" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-16">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                        <Wallet size={26} className="text-slate-300" strokeWidth={1.5} />
                      </div>
                      <p className="mt-3 text-[13px] font-bold text-slate-500">No payments match your filters</p>
                      <p className="mt-1 text-[11px] text-slate-400">Try adjusting the search or tab.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4">
            <span className="text-[12px] font-medium text-slate-500">
              Showing 1 to {filtered.length} of {filtered.length} payments
            </span>
            <div className="flex gap-1.5">
              <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50" disabled>Previous</button>
              <button className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-[12px] font-bold text-blue-700">1</button>
              <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50" disabled>Next</button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <RecordPaymentModal
        isOpen={isRecordOpen}
        onClose={() => setIsRecordOpen(false)}
        activeColorBg={activeColorBg}
        activeColorText={activeColorText}
      />
      <MakePaymentModal
        isOpen={isMakeOpen}
        onClose={() => setIsMakeOpen(false)}
        activeColorBg={activeColorBg}
      />
    </div>
  );
}
