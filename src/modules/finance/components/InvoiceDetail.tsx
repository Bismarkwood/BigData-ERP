'use client';

import React, { useState } from 'react';
import {
  ChevronLeft, Send, CheckCircle2, Download, Edit, MoreHorizontal,
  Clock, Plus, FileText, CalendarIcon,
  Shield, Copy, ExternalLink, Printer, Trash2,
  Mail, Phone, MapPin, CreditCard,
} from 'lucide-react';

interface InvoiceDetailProps {
  invoiceId: string;
  onBack: () => void;
  activeColorBg?: string;
  activeColorText?: string;
}

const invoiceData: Record<string, {
  client: string; clientInitials: string; clientType: string;
  email: string; phone: string; address: string; tin: string;
  issued: string; due: string; amount: string; currency: string;
  status: string; statusColor: string; poRef: string; createdBy: string;
  items: { desc: string; sub: string; qty: number; rate: string; amount: string }[];
  subtotal: string; discount: string; tax: string; total: string;
  paid: string; balance: string; paidPct: number;
  activity: { label: string; time: string; color: string; icon: string }[];
}> = {
  'INV-00021': {
    client: 'Ghana Shippers Authority', clientInitials: 'GS', clientType: 'Government Agency',
    email: 'finance@shippers.gov.gh', phone: '+233 302 666 915',
    address: 'No. 12 Shippers House, Ridge, Accra', tin: 'C0001234567',
    issued: '12 May 2026', due: '26 May 2026', amount: 'GHS 12,000.00',
    currency: 'GHS (₵)', status: 'Sent', statusColor: 'blue',
    poRef: 'PO-2026-0089', createdBy: 'Bismark Duah',
    items: [
      { desc: 'ERP System Implementation', sub: 'Full deployment and configuration', qty: 1, rate: 'GHS 8,000.00', amount: 'GHS 8,000.00' },
      { desc: 'Staff Training (5 sessions)', sub: 'On-site training for finance team', qty: 5, rate: 'GHS 500.00', amount: 'GHS 2,500.00' },
      { desc: 'Monthly Support Retainer', sub: 'May 2026 support coverage', qty: 1, rate: 'GHS 1,500.00', amount: 'GHS 1,500.00' },
    ],
    subtotal: 'GHS 12,000.00', discount: 'GHS 0.00', tax: 'GHS 0.00', total: 'GHS 12,000.00',
    paid: 'GHS 0.00', balance: 'GHS 12,000.00', paidPct: 0,
    activity: [
      { label: 'Invoice created', time: '12 May 2026, 09:41 AM', color: 'bg-[#007fff]', icon: 'create' },
      { label: 'Approved by Finance Manager', time: '12 May 2026, 09:58 AM', color: 'bg-emerald-500', icon: 'check' },
      { label: 'Sent to client via email', time: '12 May 2026, 10:15 AM', color: 'bg-amber-500', icon: 'send' },
      { label: 'Client opened invoice', time: '13 May 2026, 02:30 PM', color: 'bg-purple-500', icon: 'eye' },
    ],
  },
  'INV-00022': {
    client: 'Pharmacy Council', clientInitials: 'PC', clientType: 'Regulatory Body',
    email: 'accounts@pharmacycouncil.gov.gh', phone: '+233 302 229 948',
    address: 'Ministries, Accra, Ghana', tin: 'C0009876543',
    issued: '10 May 2026', due: '24 May 2026', amount: 'GHS 8,500.00',
    currency: 'GHS (₵)', status: 'Paid', statusColor: 'emerald',
    poRef: 'PO-2026-0074', createdBy: 'Bismark Duah',
    items: [
      { desc: 'Software License (Annual)', sub: 'BigData ERP Pro — 12 months', qty: 1, rate: 'GHS 6,000.00', amount: 'GHS 6,000.00' },
      { desc: 'Implementation Support', sub: 'Remote setup and configuration', qty: 1, rate: 'GHS 2,500.00', amount: 'GHS 2,500.00' },
    ],
    subtotal: 'GHS 8,500.00', discount: 'GHS 0.00', tax: 'GHS 0.00', total: 'GHS 8,500.00',
    paid: 'GHS 8,500.00', balance: 'GHS 0.00', paidPct: 100,
    activity: [
      { label: 'Invoice created', time: '10 May 2026, 08:20 AM', color: 'bg-[#007fff]', icon: 'create' },
      { label: 'Sent to client', time: '10 May 2026, 09:00 AM', color: 'bg-amber-500', icon: 'send' },
      { label: 'Payment received — GHS 8,500', time: '18 May 2026, 11:45 AM', color: 'bg-emerald-500', icon: 'check' },
    ],
  },
  'INV-00023': {
    client: 'GRA Demo Project', clientInitials: 'GR', clientType: 'Government Revenue',
    email: 'it@gra.gov.gh', phone: '+233 302 221 500',
    address: 'Starlets 91 Road, Accra', tin: 'C0005551234',
    issued: '05 May 2026', due: '19 May 2026', amount: 'USD 2,000.00',
    currency: 'USD ($)', status: 'Overdue', statusColor: 'rose',
    poRef: 'PO-2026-0061', createdBy: 'Bismark Duah',
    items: [
      { desc: 'Custom Module Development', sub: 'Tax reporting integration module', qty: 1, rate: 'USD 2,000.00', amount: 'USD 2,000.00' },
    ],
    subtotal: 'USD 2,000.00', discount: 'USD 0.00', tax: 'USD 0.00', total: 'USD 2,000.00',
    paid: 'USD 500.00', balance: 'USD 1,500.00', paidPct: 25,
    activity: [
      { label: 'Invoice created', time: '05 May 2026, 10:00 AM', color: 'bg-[#007fff]', icon: 'create' },
      { label: 'Sent to client', time: '05 May 2026, 10:30 AM', color: 'bg-amber-500', icon: 'send' },
      { label: 'Partial payment — USD 500', time: '12 May 2026, 03:00 PM', color: 'bg-emerald-500', icon: 'check' },
      { label: 'Overdue — reminder sent', time: '20 May 2026, 09:00 AM', color: 'bg-rose-500', icon: 'alert' },
    ],
  },
  'INV-00024': {
    client: 'NTL Support Contract', clientInitials: 'NT', clientType: 'Private Company',
    email: 'finance@ntl.com.gh', phone: '+233 302 777 001',
    address: 'Airport City, Accra', tin: 'C0003334455',
    issued: '01 May 2026', due: '31 May 2026', amount: 'GHS 5,000.00',
    currency: 'GHS (₵)', status: 'Recurring', statusColor: 'purple',
    poRef: 'PO-2026-0055', createdBy: 'Bismark Duah',
    items: [
      { desc: 'Monthly Maintenance & Support', sub: 'May 2026 — SLA Tier 2', qty: 1, rate: 'GHS 5,000.00', amount: 'GHS 5,000.00' },
    ],
    subtotal: 'GHS 5,000.00', discount: 'GHS 0.00', tax: 'GHS 0.00', total: 'GHS 5,000.00',
    paid: 'GHS 0.00', balance: 'GHS 5,000.00', paidPct: 0,
    activity: [
      { label: 'Recurring invoice generated', time: '01 May 2026, 08:00 AM', color: 'bg-purple-500', icon: 'create' },
      { label: 'Sent to client', time: '01 May 2026, 08:05 AM', color: 'bg-amber-500', icon: 'send' },
    ],
  },
};

const statusConfig: Record<string, { bg: string; text: string; ring: string; dot: string; label: string }> = {
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   ring: 'ring-blue-600/15',   dot: 'bg-blue-500',   label: 'Sent' },
  emerald:{ bg: 'bg-emerald-50',text: 'text-emerald-700',ring: 'ring-emerald-600/15',dot: 'bg-emerald-500',label: 'Paid' },
  rose:   { bg: 'bg-rose-50',   text: 'text-rose-700',   ring: 'ring-rose-600/15',   dot: 'bg-rose-500',   label: 'Overdue' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-700', ring: 'ring-purple-600/15', dot: 'bg-purple-500', label: 'Recurring' },
  amber:  { bg: 'bg-amber-50',  text: 'text-amber-700',  ring: 'ring-amber-600/15',  dot: 'bg-amber-500',  label: 'Draft' },
};

export function InvoiceDetail({ invoiceId, onBack, activeColorBg = 'bg-[#007fff]' }: InvoiceDetailProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const inv = invoiceData[invoiceId] ?? invoiceData['INV-00021'];
  const sc = statusConfig[inv.statusColor] ?? statusConfig.blue;

  const progressSteps = [
    { label: 'Created',  done: true,  active: false },
    { label: 'Sent',     done: inv.statusColor !== 'amber', active: false },
    { label: 'Viewed',   done: ['emerald','rose'].includes(inv.statusColor), active: inv.statusColor === 'blue' },
    { label: 'Paid',     done: inv.statusColor === 'emerald', active: false },
  ];

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#F8FAFC]">
      {/* ── TOP HEADER ── */}
      <div className="flex-shrink-0 border-b border-[#E4EAF3] bg-white">
        {/* Breadcrumb row */}
        <div className="flex items-center justify-between px-8 pt-4 pb-0">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[12px] font-semibold text-slate-400 hover:text-[#007fff] hover:bg-blue-50/60 transition-all"
          >
            <ChevronLeft size={14} strokeWidth={2.5} />
            Invoices
          </button>
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
            <span>Last updated:</span>
            <span className="font-semibold text-slate-600">{inv.activity[inv.activity.length - 1]?.time ?? '—'}</span>
          </div>
        </div>

        {/* Main header */}
        <div className="px-8 pt-4 pb-6">
          <div className="flex items-start justify-between gap-6">
            {/* Left: icon + title */}
            <div className="flex items-start gap-4">
              <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#007fff] to-indigo-600 shadow-lg shadow-blue-500/25">
                <FileText size={22} className="text-white" strokeWidth={2} />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[20px] font-black tracking-tight text-slate-900">{invoiceId}</h2>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest ring-1 ring-inset ${sc.bg} ${sc.text} ${sc.ring}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${sc.dot} ${inv.statusColor === 'blue' ? 'animate-pulse' : ''}`}></span>
                    {sc.label}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] font-semibold text-slate-500">{inv.client}</p>
                <div className="mt-2 flex items-center gap-3">
                  <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <CalendarIcon size={11} strokeWidth={2} />
                    Issued {inv.issued}
                  </span>
                  <span className="h-3 w-px bg-slate-200" />
                  <span className={`flex items-center gap-1 text-[11px] font-semibold ${inv.statusColor === 'rose' ? 'text-rose-600' : 'text-amber-600'}`}>
                    <Clock size={11} strokeWidth={2} />
                    Due {inv.due}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: amount */}
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Amount Due</span>
              <span className="text-[26px] font-black leading-none tracking-tight text-slate-900">{inv.total}</span>
              <div className="mt-1 flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${inv.paidPct === 100 ? 'bg-emerald-400' : inv.statusColor === 'rose' ? 'bg-rose-400' : 'bg-amber-400'}`}></span>
                <span className={`text-[11px] font-bold ${inv.paidPct === 100 ? 'text-emerald-600' : inv.statusColor === 'rose' ? 'text-rose-600' : 'text-amber-600'}`}>
                  {inv.paidPct === 100 ? 'Fully paid' : inv.paidPct > 0 ? `${inv.paidPct}% paid` : 'Payment pending'}
                </span>
              </div>
            </div>
          </div>

          {/* Action bar */}
          <div className="mt-5 flex items-center gap-2">
            <button className={`flex items-center gap-2 rounded-xl ${activeColorBg} px-4 py-2 text-[12px] font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}>
              <Send size={13} strokeWidth={2.5} /> Send Reminder
            </button>
            <button className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-[12px] font-bold text-emerald-700 hover:bg-emerald-100 transition-all">
              <CheckCircle2 size={13} strokeWidth={2.5} /> Record Payment
            </button>
            <button className="flex items-center gap-2 rounded-xl border border-[#D8E0EC] bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              <Download size={13} strokeWidth={2.5} /> Download PDF
            </button>
            <button className="flex items-center gap-2 rounded-xl border border-[#D8E0EC] bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              <Edit size={13} strokeWidth={2.5} /> Edit
            </button>
            <div className="relative ml-auto">
              <button
                onClick={() => setMoreOpen(v => !v)}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#D8E0EC] bg-white text-slate-400 hover:text-slate-700 hover:border-slate-300 transition-all shadow-sm"
              >
                <MoreHorizontal size={15} />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-10 z-50 w-44 rounded-xl border border-[#E4EAF3] bg-white py-1.5 shadow-xl shadow-slate-200/60">
                  {[
                    { icon: <Copy size={13} />, label: 'Duplicate' },
                    { icon: <Printer size={13} />, label: 'Print' },
                    { icon: <ExternalLink size={13} />, label: 'Share link' },
                    { icon: <Trash2 size={13} className="text-rose-500" />, label: 'Delete', danger: true },
                  ].map(item => (
                    <button key={item.label} onClick={() => setMoreOpen(false)}
                      className={`flex w-full items-center gap-2.5 px-3.5 py-2 text-[12px] font-semibold transition-colors ${item.danger ? 'text-rose-600 hover:bg-rose-50' : 'text-slate-700 hover:bg-slate-50'}`}>
                      {item.icon}{item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-3 gap-5 p-8">

          {/* ── LEFT / MAIN COLUMN ── */}
          <div className="col-span-2 flex flex-col gap-5">

            {/* Progress tracker */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Invoice Progress</span>
                <span className="text-[11px] font-bold text-[#007fff]">
                  {progressSteps.filter(s => s.done).length} of {progressSteps.length} steps complete
                </span>
              </div>
              <div className="flex items-center">
                {progressSteps.map((step, i) => (
                  <React.Fragment key={step.label}>
                    <div className="flex flex-col items-center gap-2">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                        step.done
                          ? 'bg-emerald-500 shadow-sm shadow-emerald-500/30'
                          : step.active
                          ? 'border-2 border-[#007fff] bg-blue-50'
                          : 'border-2 border-slate-200 bg-white'
                      }`}>
                        {step.done
                          ? <CheckCircle2 size={14} className="text-white" strokeWidth={3} />
                          : step.active
                          ? <Clock size={12} className="text-[#007fff]" strokeWidth={2.5} />
                          : <span className="h-2 w-2 rounded-full bg-slate-300" />
                        }
                      </div>
                      <span className={`text-[10px] font-bold ${step.done ? 'text-emerald-600' : step.active ? 'text-[#007fff]' : 'text-slate-400'}`}>
                        {step.label}
                      </span>
                    </div>
                    {i < progressSteps.length - 1 && (
                      <div className={`h-0.5 flex-1 mx-1 rounded-full transition-all ${step.done ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Line items table */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#E4EAF3] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-[12px] font-bold uppercase tracking-widest text-slate-700">Line Items</h3>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">{inv.items.length}</span>
                </div>
              </div>
              <table className="w-full text-left">
                <thead className="border-b border-[#E4EAF3] bg-slate-50/70">
                  <tr>
                    <th className="px-6 py-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 w-[45%]">Description</th>
                    <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-center">Qty</th>
                    <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-right">Rate</th>
                    <th className="px-6 py-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F7]">
                  {inv.items.map((item, i) => (
                    <tr key={i} className="group hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-[13px] font-semibold text-slate-800">{item.desc}</div>
                        <div className="mt-0.5 text-[11px] text-slate-400">{item.sub}</div>
                      </td>
                      <td className="px-4 py-4 text-center text-[13px] font-semibold text-slate-600">{item.qty}</td>
                      <td className="px-4 py-4 text-right text-[13px] font-medium text-slate-600">{item.rate}</td>
                      <td className="px-6 py-4 text-right text-[13px] font-bold text-slate-900">{item.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Totals */}
              <div className="border-t border-[#E4EAF3] bg-slate-50/40 px-6 py-5">
                <div className="flex justify-end">
                  <div className="w-72 flex flex-col gap-2.5">
                    <div className="flex justify-between text-[12px]">
                      <span className="font-medium text-slate-400">Subtotal</span>
                      <span className="font-semibold text-slate-700">{inv.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[12px]">
                      <span className="font-medium text-slate-400">Discount</span>
                      <span className="font-semibold text-slate-700">{inv.discount}</span>
                    </div>
                    <div className="flex justify-between text-[12px]">
                      <span className="font-medium text-slate-400">VAT (0%)</span>
                      <span className="font-semibold text-slate-700">{inv.tax}</span>
                    </div>
                    <div className="mt-1 flex justify-between border-t border-[#E4EAF3] pt-3">
                      <span className="text-[14px] font-bold text-slate-700">Total Due</span>
                      <span className="text-[15px] font-black text-slate-900">{inv.total}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment history */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#E4EAF3] px-6 py-4">
                <h3 className="text-[12px] font-bold uppercase tracking-widest text-slate-700">Payment History</h3>
                <button className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 transition-all ring-1 ring-emerald-200/60">
                  <Plus size={11} strokeWidth={3} /> Record Payment
                </button>
              </div>
              {inv.paidPct > 0 ? (
                <div className="divide-y divide-[#EEF2F7]">
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">
                        <CreditCard size={15} className="text-emerald-600" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-slate-800">Bank Transfer</p>
                        <p className="text-[11px] font-medium text-slate-400">Ref: TXN-{invoiceId}-001</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[13px] font-black text-emerald-600">{inv.paid}</p>
                      <p className="text-[11px] font-medium text-slate-400">18 May 2026</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                    <Clock size={24} className="text-slate-300" strokeWidth={1.5} />
                  </div>
                  <p className="mt-3 text-[13px] font-bold text-slate-500">No payments recorded</p>
                  <p className="mt-1 text-[11px] text-slate-400">Payments will appear here once recorded.</p>
                </div>
              )}
            </div>

            {/* Notes & bank details */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-[12px] font-bold uppercase tracking-widest text-slate-700">Notes & Terms</h3>
              <p className="rounded-xl bg-slate-50 px-4 py-3.5 text-[12px] font-medium leading-relaxed text-slate-600">
                Payment is due within 14 days of invoice date. Please make payment via bank transfer to the account details below.
                A late fee of 2% per month will be applied to overdue invoices.
              </p>
              <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-4">
                <p className="mb-2.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Bank Details</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[12px]">
                  {[
                    ['Bank', 'GCB Bank Ltd'], ['Branch', 'Accra Main'],
                    ['Account No.', '1234567890'], ['Swift Code', 'GCBLGHAC'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-400">{k}:</span>
                      <span className="font-semibold text-slate-700">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <div className="flex flex-col gap-5">

            {/* Payment summary card */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-gradient-to-br from-white to-blue-50/20 p-5 shadow-sm">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Payment Summary</p>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-slate-500">Invoice Total</span>
                  <span className="text-[13px] font-bold text-slate-800">{inv.total}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-slate-500">Amount Paid</span>
                  <span className="text-[13px] font-bold text-emerald-600">{inv.paid}</span>
                </div>
                <div className="h-px bg-[#E4EAF3]" />
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-slate-700">Balance Due</span>
                  <span className="text-[15px] font-black text-slate-900">{inv.balance}</span>
                </div>
              </div>
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Collected</span>
                  <span className="text-[10px] font-bold text-slate-500">{inv.paidPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all ${inv.paidPct === 100 ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-[#007fff] to-indigo-500'}`}
                    style={{ width: `${inv.paidPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Client card */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Client</p>
                <button className="text-[11px] font-bold text-[#007fff] hover:underline">View Profile</button>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-[13px] font-black text-indigo-700">
                  {inv.clientInitials}
                </div>
                <div>
                  <p className="text-[13px] font-bold text-slate-800">{inv.client}</p>
                  <p className="text-[11px] font-medium text-slate-400">{inv.clientType}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2.5 border-t border-[#E4EAF3] pt-4">
                {[
                  { icon: <Mail size={11} />, val: inv.email, link: true },
                  { icon: <Phone size={11} />, val: inv.phone },
                  { icon: <MapPin size={11} />, val: inv.address },
                  { icon: <Shield size={11} />, val: `TIN: ${inv.tin}` },
                ].map((row, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 flex-shrink-0 text-slate-400">{row.icon}</span>
                    <span className={`text-[11px] font-medium leading-snug ${row.link ? 'text-[#007fff]' : 'text-slate-600'}`}>{row.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Invoice metadata */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-white p-5 shadow-sm">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Details</p>
              <div className="flex flex-col gap-2.5">
                {[
                  ['Invoice No.', invoiceId],
                  ['Issue Date', inv.issued],
                  ['Due Date', inv.due],
                  ['Currency', inv.currency],
                  ['PO Reference', inv.poRef],
                  ['Created By', inv.createdBy],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-400">{k}</span>
                    <span className={`text-[11px] font-bold ${k === 'Due Date' && inv.statusColor === 'rose' ? 'text-rose-600' : k === 'Due Date' ? 'text-amber-600' : 'text-slate-700'}`}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity timeline */}
            <div className="rounded-2xl border border-[#E4EAF3] bg-white p-5 shadow-sm">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Activity</p>
              <div className="relative flex flex-col gap-0">
                <div className="absolute left-[7px] top-2 bottom-4 w-[1.5px] bg-gradient-to-b from-slate-200 to-transparent" />
                {inv.activity.map((act, i) => (
                  <div key={i} className="relative flex gap-3.5 pb-5 last:pb-0">
                    <div className={`relative z-10 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full ring-[3px] ring-white shadow-sm ${act.color}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-slate-800">{act.label}</p>
                      <p className="text-[10px] font-medium text-slate-400">{act.time}</p>
                    </div>
                  </div>
                ))}
                <div className="relative flex gap-3.5">
                  <div className="relative z-10 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-white ring-[3px] ring-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  </div>
                  <p className="text-[11px] font-medium text-slate-400">Awaiting next action…</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
