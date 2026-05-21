'use client';

import React from 'react';
import { Calendar } from 'lucide-react';

interface FormInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'date' | 'number';
  prefix?: string;
  required?: boolean;
  disabled?: boolean;
  activeColorText?: string;
}

// Helper to format YYYY-MM-DD into "D MMM YYYY" consistently without hydration mismatch
const formatDateString = (dateStr: string) => {
  if (!dateStr) return 'Select date';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const [year, month, day] = parts;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = parseInt(month, 10) - 1;
  const monthName = months[monthIdx] || month;
  return `${parseInt(day, 10)} ${monthName} ${year}`;
};

/**
 * Shared Form Input — consistent text/date/number input across all modules.
 */
export function FormInput({
  label,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  prefix,
  required = false,
  disabled = false,
  activeColorText = 'text-[#0D8BFF]',
}: FormInputProps) {
  if (type === 'date') {
    return (
      <div className="flex flex-col gap-1.5 relative">
        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
          {label}{required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
        <div className={`relative flex w-full items-center gap-3 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 shadow-sm hover:border-slate-400 transition-all cursor-pointer ${disabled ? 'bg-slate-50 text-slate-400 cursor-not-allowed opacity-50' : ''}`}>
          <Calendar size={16} className={activeColorText} />
          <span className="text-[13px] font-bold text-slate-800">
            {formatDateString(value)}
          </span>
          <input
            type="date"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full disabled:cursor-not-allowed z-10"
            required={required}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
        {label}{required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] font-bold text-slate-400 pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-400 focus:border-[#007fff] focus:ring-[3px] focus:ring-[#007fff]/10 disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed ${prefix ? 'pl-12' : ''}`}
        />
      </div>
    </div>
  );
}
