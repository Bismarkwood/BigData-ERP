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
  mono?: boolean;
  error?: boolean;
  helperText?: string;
}

/**
 * Shared Form Input — consistent, visible text/date/number input across all modules.
 * Uses Manrope font with clear borders and focus states.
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
  mono = false,
  error = false,
  helperText,
}: FormInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#64748B] select-none">
        {label}{required && <span className="ml-0.5 text-[#DC2626] font-bold">*</span>}
      </label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[13px] font-bold text-[#64748B] pointer-events-none select-none">
            {prefix}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={[
            'w-full h-[48px] px-4 rounded-[12px] border text-[13px] font-medium outline-none transition-all',
            error
              ? 'border-[#DC2626] bg-[#FFFFFF] text-[#DC2626] focus:border-[#DC2626] focus:ring-[4px] focus:ring-[rgba(220,38,38,0.08)]'
              : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] hover:border-[#94A3B8] focus:border-[#2563EB] focus:ring-[4px] focus:ring-[rgba(37,99,235,0.10)]',
            'placeholder-[#94A3B8] placeholder:font-normal',
            'disabled:bg-[#F8FAFC] disabled:text-[#94A3B8] disabled:border-[#E2E8F0] disabled:cursor-not-allowed',
            prefix ? 'pl-12' : '',
            mono ? 'font-mono' : '',
          ].join(' ')}
        />
      </div>
      {helperText && (
        <span className={`text-[11px] font-medium mt-1 ${error ? 'text-[#DC2626]' : 'text-slate-400'}`}>
          {helperText}
        </span>
      )}
    </div>
  );
}
