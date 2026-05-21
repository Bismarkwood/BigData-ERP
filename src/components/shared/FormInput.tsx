'use client';

import React from 'react';

interface FormInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'date' | 'number';
  prefix?: string;
  required?: boolean;
  disabled?: boolean;
}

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
}: FormInputProps) {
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
          className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#007fff] focus:ring-[3px] focus:ring-[#007fff]/10 disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed ${prefix ? 'pl-12' : ''}`}
        />
      </div>
    </div>
  );
}
