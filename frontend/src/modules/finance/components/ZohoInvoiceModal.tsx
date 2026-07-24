'use client';

import React, { useState } from 'react';
import { X, Send, Database, Check, Loader2 } from 'lucide-react';

interface ZohoInvoiceModalProps {
  onClose: () => void;
}

export function ZohoInvoiceModal({ onClose }: ZohoInvoiceModalProps) {
  const [customer, setCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('2026-06-30');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !amount) return;

    setIsSubmitting(true);
    // Simulate Zoho API synchronization
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity">
      <div className="relative w-full max-w-[500px] rounded-2xl bg-white shadow-2xl border border-slate-100 overflow-hidden transform transition-all duration-300 scale-100 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Database size={15} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Zoho Invoice Integration</h3>
              <p className="text-[10px] text-slate-400 font-medium">Generate and sync invoice to Zoho Books</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4 scale-100 animate-bounce">
              <Check size={24} strokeWidth={3} />
            </div>
            <h4 className="text-base font-bold text-slate-800">Synced Successfully!</h4>
            <p className="mt-1 text-xs text-slate-500 max-w-[280px]">
              Invoice details have been pushed and synced with your Zoho Books organization.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
            {/* Customer */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Client / Customer</label>
              <input
                type="text"
                required
                placeholder="e.g. Ghana Shippers Authority"
                value={customer}
                onChange={e => setCustomer(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden transition-all"
              />
            </div>

            {/* Amount & Due Date */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Amount (GHS / USD)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 15,000"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Due Date</label>
                <input
                  type="date"
                  required
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:border-blue-500 focus:outline-hidden transition-all"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Notes & Project Reference</label>
              <textarea
                rows={3}
                placeholder="Details of services rendered..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden transition-all resize-none"
              />
            </div>

            {/* Sync Alert info */}
            <div className="flex gap-2.5 rounded-xl bg-blue-50/60 border border-blue-100 p-3.5 mt-2">
              <Database className="text-blue-600 shrink-0 mt-0.5" size={14} />
              <p className="text-[10.5px] text-slate-600 leading-normal font-medium">
                Saving this will record the entry locally and automatically invoke Zoho Books webhooks to log the sales transaction.
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-50 disabled:opacity-50 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !customer || !amount}
                className="flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold px-4.5 py-2 text-xs disabled:opacity-55 transition-all shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={13} className="animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <Send size={13} />
                    Sync & Create
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
