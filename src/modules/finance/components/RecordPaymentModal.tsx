'use client';

import React, { useState } from 'react';
import { X, ArrowDownLeft, Upload, CheckCircle2, FileText } from 'lucide-react';
import { FormInput } from '@/components/shared/FormInput';
import { FormTextarea } from '@/components/shared/FormTextarea';
import { ComboSelect } from '@/components/shared/ComboSelect';
import type { ComboOption } from '@/components/shared/ComboSelect';

interface RecordPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeColorBg: string;
  activeColorText: string;
}

const clientOptions: ComboOption[] = [
  { value: 'Ghana Shippers Authority', label: 'Ghana Shippers Authority', sub: 'Government Agency' },
  { value: 'Pharmacy Council', label: 'Pharmacy Council', sub: 'Regulatory Body' },
  { value: 'GRA Demo Project', label: 'GRA Demo Project', sub: 'Government Revenue' },
  { value: 'NTL Support Contract', label: 'NTL Support Contract', sub: 'Private Company' },
];

const invoiceOptions: ComboOption[] = [
  { value: 'INV-00021', label: 'INV-00021', sub: 'Ghana Shippers — GHS 12,000' },
  { value: 'INV-00022', label: 'INV-00022', sub: 'Pharmacy Council — GHS 8,500' },
  { value: 'INV-00023', label: 'INV-00023', sub: 'GRA Demo — USD 2,000' },
  { value: 'INV-00024', label: 'INV-00024', sub: 'NTL Support — GHS 5,000' },
];

const methodOptions: ComboOption[] = [
  { value: 'Bank Transfer', label: 'Bank Transfer' },
  { value: 'Mobile Money', label: 'Mobile Money' },
  { value: 'GhIPSS', label: 'GhIPSS' },
  { value: 'Card', label: 'Card' },
  { value: 'Cash', label: 'Cash' },
  { value: 'Cheque', label: 'Cheque' },
];

export function RecordPaymentModal({ isOpen, onClose, activeColorBg, activeColorText }: RecordPaymentModalProps) {
  const [client, setClient] = useState('');
  const [invoice, setInvoice] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('');
  const [date, setDate] = useState('2026-05-21');
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 overflow-hidden max-h-[90vh] flex flex-col">

        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 bg-gradient-to-br from-emerald-50 to-white px-6 py-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md shadow-emerald-500/30">
              <ArrowDownLeft size={20} className="text-white" strokeWidth={2.2} />
            </div>
            <div>
              <h2 className="text-[17px] font-black tracking-tight text-slate-900">Record Payment</h2>
              <p className="mt-0.5 text-[12px] font-medium text-slate-500">Log a payment received from a client</p>
            </div>
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all">
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-2 gap-4">

            {/* Payment type indicator */}
            <div className="col-span-2 flex items-center gap-2 rounded-xl border-2 border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
              <ArrowDownLeft size={14} className="text-emerald-600" strokeWidth={2.5} />
              <span className="text-[13px] font-bold text-emerald-700">Incoming Payment</span>
              <span className="ml-auto text-[10px] font-medium text-emerald-600">Money Received</span>
            </div>

            <div>
              <ComboSelect
                label="Client"
                value={client}
                onChange={setClient}
                options={clientOptions}
                placeholder="Search or type client name..."
                required
                allowCustom
              />
            </div>

            <div>
              <ComboSelect
                label="Related Invoice"
                value={invoice}
                onChange={setInvoice}
                options={invoiceOptions}
                placeholder="Select invoice..."
                required
              />
            </div>

            <div>
              <FormInput
                label="Amount Received"
                value={amount}
                onChange={setAmount}
                placeholder="0.00"
                prefix="GHS"
                required
              />
            </div>

            <div>
              <ComboSelect
                label="Payment Method"
                value={method}
                onChange={setMethod}
                options={methodOptions}
                placeholder="Select method..."
                required
              />
            </div>

            <div>
              <FormInput
                label="Payment Date"
                value={date}
                onChange={setDate}
                type="date"
                activeColorText={activeColorText}
                required
              />
            </div>

            <div>
              <FormInput
                label="Reference Number"
                value={reference}
                onChange={setReference}
                placeholder="Bank transaction ID"
              />
            </div>

            {/* Upload */}
            <div className="col-span-2">
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-500">Receipt / Proof</div>
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-5 text-[12px] font-semibold text-slate-500 hover:border-[#007fff] hover:bg-blue-50/40 hover:text-[#007fff] transition-all">
                <Upload size={14} strokeWidth={2.5} /> Click to upload or drag a file
              </button>
            </div>

            <div className="col-span-2">
              <FormTextarea
                label="Notes"
                value={notes}
                onChange={setNotes}
                placeholder="Optional payment notes..."
                rows={2}
              />
            </div>

            {/* Info banner */}
            <div className="col-span-2 rounded-xl border border-blue-100 bg-blue-50/40 p-3.5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-blue-600" strokeWidth={2.5} />
                <div className="text-[11px] font-medium text-blue-700 leading-relaxed">
                  Saving this payment will mark the invoice as <strong>Paid</strong> or <strong>Partially Paid</strong>, post a journal entry to the General Ledger, and update AR balances automatically.
                </div>
              </div>
            </div>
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
              <CheckCircle2 size={13} strokeWidth={2.5} /> Save Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
