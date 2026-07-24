'use client';

import React, { useState } from 'react';
import { X, ArrowUpRight, Upload, Send, FileText, AlertCircle } from 'lucide-react';

interface MakePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeColorBg: string;
}

export function MakePaymentModal({ isOpen, onClose, activeColorBg }: MakePaymentModalProps) {
  const [payeeType, setPayeeType] = useState<'vendor' | 'staff' | 'tax' | 'other'>('vendor');
  const [payee, setPayee] = useState('');
  const [related, setRelated] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Bank Transfer');
  const [date, setDate] = useState('2026-05-21');
  const [needsApproval, setNeedsApproval] = useState(true);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const methods = ['Bank Transfer', 'Mobile Money', 'GhIPSS', 'Card', 'Cash', 'Cheque'];
  const payeeTypes = [
    { id: 'vendor' as const, label: 'Vendor' },
    { id: 'staff' as const, label: 'Staff' },
    { id: 'tax' as const, label: 'Tax Body' },
    { id: 'other' as const, label: 'Other' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 bg-gradient-to-br from-indigo-50 to-white px-6 py-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-md shadow-indigo-500/30">
              <ArrowUpRight size={20} className="text-white" strokeWidth={2.2} />
            </div>
            <div>
              <h2 className="text-[17px] font-black tracking-tight text-slate-900">Make Payment</h2>
              <p className="mt-0.5 text-[12px] font-medium text-slate-500">Pay a vendor, staff, or statutory body</p>
            </div>
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all">
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Payment Type</label>
              <div className="flex items-center gap-2 rounded-xl border-2 border-indigo-200 bg-indigo-50 px-3.5 py-2.5">
                <ArrowUpRight size={14} className="text-indigo-600" strokeWidth={2.5} />
                <span className="text-[13px] font-bold text-indigo-700">Outgoing Payment</span>
                <span className="ml-auto text-[10px] font-medium text-indigo-600">Money Out</span>
              </div>
            </div>

            <div className="col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Payee Category</label>
              <div className="grid grid-cols-4 gap-2">
                {payeeTypes.map(t => (
                  <button key={t.id} onClick={() => setPayeeType(t.id)}
                    className={`rounded-lg border px-3 py-2 text-[12px] font-bold transition-all ${
                      payeeType === t.id
                        ? 'border-indigo-300 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Payee *</label>
              <select value={payee} onChange={(e) => setPayee(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-[#0D8BFF] focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]">
                <option value="">Select {payeeType}...</option>
                {payeeType === 'vendor' && (
                  <>
                    <option>AWS Cloud Services</option>
                    <option>Vodafone Ghana</option>
                    <option>Office Supplies Co.</option>
                  </>
                )}
                {payeeType === 'tax' && (
                  <>
                    <option>Ghana Revenue Authority</option>
                    <option>SSNIT</option>
                  </>
                )}
                {payeeType === 'staff' && <option>May 2026 Payroll</option>}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Related Bill / Expense</label>
              <select value={related} onChange={(e) => setRelated(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-[#0D8BFF] focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]">
                <option value="">Select record...</option>
                <option>BILL-00008 — AWS Hosting</option>
                <option>BILL-00009 — Vodafone</option>
                <option>TAX-00004 — VAT May 2026</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Amount *</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] font-bold text-slate-400">GHS</span>
                <input type="text" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00"
                  className="w-full rounded-lg border border-slate-200 bg-white pl-12 pr-3 py-2.5 text-[13px] font-bold text-slate-800 outline-none focus:border-[#0D8BFF] focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]" />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Payment Method *</label>
              <select value={method} onChange={(e) => setMethod(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-[#0D8BFF] focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]">
                {methods.map(m => <option key={m}>{m}</option>)}
              </select>
            </div>

            <div className="col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Payment Date *</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-[#0D8BFF] focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]" />
            </div>

            <div className="col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Supporting Document</label>
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-5 text-[12px] font-semibold text-slate-500 hover:border-[#0D8BFF] hover:bg-blue-50/40 hover:text-[#0D8BFF] transition-all">
                <Upload size={14} strokeWidth={2.5} /> Upload invoice or supporting document
              </button>
            </div>

            <div className="col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-500">Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Optional notes..."
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-[#0D8BFF] focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]" />
            </div>

            <label className="col-span-2 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 cursor-pointer hover:bg-amber-50 transition-all">
              <input type="checkbox" checked={needsApproval} onChange={(e) => setNeedsApproval(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-amber-600" />
              <div>
                <div className="flex items-center gap-1.5">
                  <AlertCircle size={13} className="text-amber-600" strokeWidth={2.5} />
                  <span className="text-[12px] font-bold text-amber-800">Send for approval</span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-amber-700/80 leading-relaxed">
                  Payment will be marked Pending until approved by a finance manager. Required for amounts over GHS 5,000.
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/40 px-6 py-4">
          <button className="flex items-center gap-1.5 text-[12px] font-bold text-slate-500 hover:text-slate-700 transition-all">
            <FileText size={13} strokeWidth={2.5} /> Save as draft
          </button>
          <div className="flex items-center gap-2.5">
            <button onClick={onClose} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-100 transition-all">Cancel</button>
            <button onClick={onClose} className={`flex items-center gap-1.5 rounded-xl ${activeColorBg} px-5 py-2 text-[12px] font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}>
              <Send size={13} strokeWidth={2.5} /> Submit Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
