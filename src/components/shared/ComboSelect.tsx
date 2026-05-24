'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check, X } from 'lucide-react';

export interface ComboOption {
  value: string;
  label: string;
  sub?: string;
  icon?: React.ReactNode;
}

interface ComboSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: ComboOption[];
  placeholder?: string;
  required?: boolean;
  searchable?: boolean;
  allowCustom?: boolean;
  emptyMessage?: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
}

/**
 * Shared ComboSelect — custom searchable dropdown with type-ahead.
 * Supports icons, subtitles, custom values, and keyboard navigation.
 */
export function ComboSelect({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select...',
  required = false,
  searchable = true,
  allowCustom = false,
  emptyMessage = 'No results found',
  disabled = false,
  error = false,
  helperText,
}: ComboSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = options.filter(o =>
    o.label.toLowerCase().includes(query.toLowerCase()) ||
    (o.sub && o.sub.toLowerCase().includes(query.toLowerCase()))
  );

  const selectedOption = options.find(o => o.value === value);
  const displayLabel = selectedOption?.label || value || '';

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setQuery('');
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Reset highlight when query changes
  useEffect(() => {
    setHighlightIdx(0);
  }, [query]);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
    setQuery('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx(i => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[highlightIdx]) {
        handleSelect(filtered[highlightIdx].value);
      } else if (allowCustom && query.trim()) {
        handleSelect(query.trim());
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setQuery('');
    }
  };

  return (
    <div className="flex flex-col gap-2" ref={containerRef}>
      <label className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#64748B] select-none">
        {label}{required && <span className="ml-0.5 text-[#DC2626] font-bold">*</span>}
      </label>

      {/* Trigger */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          setIsOpen(v => !v);
          setTimeout(() => inputRef.current?.focus(), 50);
        }}
        className={[
          'relative flex w-full h-[48px] items-center justify-between px-4 rounded-[12px] border text-left text-[13px] font-medium outline-none transition-all',
          isOpen
            ? 'border-[#2563EB] ring-[4px] ring-[rgba(37, 99, 235, 0.10)]'
            : error
            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[4px] focus:ring-[rgba(220,38,38,0.08)]'
            : 'border-[#CBD5E1] hover:border-[#94A3B8]',
          disabled
            ? 'bg-[#F8FAFC] text-[#94A3B8] border-[#E2E8F0] cursor-not-allowed'
            : 'bg-[#FFFFFF]',
          value && !disabled ? 'text-[#0F172A]' : 'text-[#94A3B8]',
        ].join(' ')}
      >
        <span className="flex items-center gap-2 truncate">
          {selectedOption?.icon}
          {displayLabel || placeholder}
        </span>
        <div className="flex items-center gap-1.5">
          {value && !disabled && (
            <span
              onClick={(e) => { e.stopPropagation(); onChange(''); }}
              className="flex h-4.5 w-4.5 items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={12} strokeWidth={3} />
            </span>
          )}
          <ChevronDown size={14} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#2563EB]' : ''}`} />
        </div>
      </button>

      {helperText && (
        <span className={`text-[11px] font-medium mt-1 ${error ? 'text-[#DC2626]' : 'text-[#94A3B8]'}`}>
          {helperText}
        </span>
      )}

      {/* Dropdown */}
      {isOpen && (
        <div className="relative z-50">
          <div className="absolute left-0 right-0 top-1 max-h-64 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {/* Search input */}
            {searchable && (
              <div className="border-b border-slate-100 p-2">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={allowCustom ? 'Type to search or add...' : 'Type to search...'}
                    className="w-full rounded-lg bg-slate-50 py-2 pl-8 pr-3 text-[12px] font-medium text-slate-800 outline-none placeholder:text-slate-400 focus:bg-white focus:ring-1 focus:ring-[#007fff]/20"
                  />
                </div>
              </div>
            )}

            {/* Options list */}
            <div className="max-h-48 overflow-y-auto p-1.5">
              {filtered.map((opt, idx) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors ${
                    idx === highlightIdx ? 'bg-blue-50' : 'hover:bg-slate-50'
                  }`}
                >
                  {opt.icon && <span className="flex-shrink-0 text-slate-500">{opt.icon}</span>}
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-semibold text-slate-800 truncate">{opt.label}</div>
                    {opt.sub && <div className="text-[10px] font-medium text-slate-400 truncate">{opt.sub}</div>}
                  </div>
                  {opt.value === value && (
                    <Check size={14} className="flex-shrink-0 text-[#007fff]" strokeWidth={3} />
                  )}
                </button>
              ))}

              {filtered.length === 0 && !allowCustom && (
                <div className="px-3 py-4 text-center text-[12px] font-medium text-slate-400">
                  {emptyMessage}
                </div>
              )}

              {filtered.length === 0 && allowCustom && query.trim() && (
                <button
                  type="button"
                  onClick={() => handleSelect(query.trim())}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left hover:bg-blue-50 transition-colors"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                    <span className="text-[11px] font-black">+</span>
                  </span>
                  <span className="text-[12px] font-semibold text-slate-700">
                    Add &quot;{query.trim()}&quot;
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
