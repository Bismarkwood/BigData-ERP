'use client';

import React from 'react';

interface FormTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
}

/**
 * Shared Form Textarea — consistent multi-line input with clear borders.
 */
export function FormTextarea({
  label,
  value,
  onChange,
  placeholder = '',
  rows = 3,
  required = false,
  disabled = false,
  error = false,
  helperText,
}: FormTextareaProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#64748B] select-none">
        {label}{required && <span className="ml-0.5 text-[#DC2626] font-bold">*</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className={[
          'w-full min-h-[96px] px-4 py-3 rounded-[12px] border text-[13px] font-medium outline-none transition-all resize-y',
          error
            ? 'border-[#DC2626] bg-[#FFFFFF] text-[#DC2626] focus:border-[#DC2626] focus:ring-[4px] focus:ring-[rgba(220,38,38,0.08)]'
            : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] hover:border-[#94A3B8] focus:border-[#2563EB] focus:ring-[4px] focus:ring-[rgba(37,99,235,0.10)]',
          'placeholder-[#94A3B8] placeholder:font-normal',
          'disabled:bg-[#F8FAFC] disabled:text-[#94A3B8] disabled:border-[#E2E8F0] disabled:cursor-not-allowed',
        ].join(' ')}
      />
      {helperText && (
        <span className={`text-[11px] font-medium mt-1 ${error ? 'text-[#DC2626]' : 'text-slate-400'}`}>
          {helperText}
        </span>
      )}
    </div>
  );
}
