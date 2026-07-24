'use client';

import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconBgClass?: string;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  variant?: 'default' | 'highlight';
  highlightColor?: 'emerald' | 'rose' | 'amber' | 'blue' | 'indigo' | 'purple';
}

/**
 * Shared KPI Summary Card - reusable across all ERP modules.
 * Provides consistent premium card styling with icon, value, and trend indicator.
 */
export function KPICard({
  label,
  value,
  icon,
  iconBgClass = 'bg-blue-50 text-blue-600',
  trend,
  trendDirection = 'neutral',
  variant = 'default',
  highlightColor = 'emerald',
}: KPICardProps) {
  // Highlight variant (used for status cards like "Balanced" or "Overdue")
  if (variant === 'highlight') {
    const colorMap: Record<string, { border: string; bg: string; blur: string; label: string; value: string; iconBg: string; iconText: string; trendText: string; ping: string; dot: string }> = {
      emerald: { border: 'border-emerald-200/80', bg: 'from-emerald-50 to-emerald-100/50', blur: 'bg-emerald-400/10 group-hover:bg-emerald-400/20', label: 'text-emerald-700/70', value: 'text-emerald-700', iconBg: 'bg-emerald-200/50', iconText: 'text-emerald-700', trendText: 'text-emerald-600/80', ping: 'bg-emerald-400', dot: 'bg-emerald-500' },
      rose: { border: 'border-rose-200/80', bg: 'from-rose-50 to-rose-100/50', blur: 'bg-rose-400/10 group-hover:bg-rose-400/20', label: 'text-rose-700/70', value: 'text-rose-700', iconBg: 'bg-rose-200/50', iconText: 'text-rose-700', trendText: 'text-rose-600/80', ping: 'bg-rose-400', dot: 'bg-rose-500' },
      amber: { border: 'border-amber-200/80', bg: 'from-amber-50 to-amber-100/50', blur: 'bg-amber-400/10 group-hover:bg-amber-400/20', label: 'text-amber-700/70', value: 'text-amber-700', iconBg: 'bg-amber-200/50', iconText: 'text-amber-700', trendText: 'text-amber-600/80', ping: 'bg-amber-400', dot: 'bg-amber-500' },
      blue: { border: 'border-blue-200/80', bg: 'from-blue-50 to-blue-100/50', blur: 'bg-blue-400/10 group-hover:bg-blue-400/20', label: 'text-blue-700/70', value: 'text-blue-700', iconBg: 'bg-blue-200/50', iconText: 'text-blue-700', trendText: 'text-blue-600/80', ping: 'bg-blue-400', dot: 'bg-blue-500' },
      indigo: { border: 'border-indigo-200/80', bg: 'from-indigo-50 to-indigo-100/50', blur: 'bg-indigo-400/10 group-hover:bg-indigo-400/20', label: 'text-indigo-700/70', value: 'text-indigo-700', iconBg: 'bg-indigo-200/50', iconText: 'text-indigo-700', trendText: 'text-indigo-600/80', ping: 'bg-indigo-400', dot: 'bg-indigo-500' },
      purple: { border: 'border-purple-200/80', bg: 'from-purple-50 to-purple-100/50', blur: 'bg-purple-400/10 group-hover:bg-purple-400/20', label: 'text-purple-700/70', value: 'text-purple-700', iconBg: 'bg-purple-200/50', iconText: 'text-purple-700', trendText: 'text-purple-600/80', ping: 'bg-purple-400', dot: 'bg-purple-500' },
    };

    const c = colorMap[highlightColor] || colorMap.emerald;

    return (
      <div className={`group relative overflow-hidden rounded-xl border ${c.border} bg-gradient-to-br ${c.bg} p-5 transition-all hover:border-opacity-100`}>
        <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${c.blur} blur-2xl transition-all`} />
        <div className="relative z-10 flex items-center justify-between">
          <div className={`text-[11px] font-bold ${c.label} uppercase tracking-wider`}>{label}</div>
          <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${c.iconBg} ${c.iconText}`}>
            {icon}
          </div>
        </div>
        <div className="relative z-10 mt-4 flex items-baseline gap-2">
          <div className={`text-2xl font-black tracking-tight ${c.value}`}>{value}</div>
        </div>
        {trend && (
          <div className={`relative z-10 mt-2 text-[11px] font-medium ${c.trendText} flex items-center gap-1.5`}>
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${c.ping} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${c.dot}`}></span>
            </span>
            {trend}
          </div>
        )}
      </div>
    );
  }

  // Default variant
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{label}</div>
        <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${iconBgClass}`}>
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <div className="text-2xl font-black tracking-tight text-slate-800">{value}</div>
      </div>
      {trend && (
        <div className={`mt-2 text-[11px] font-medium flex items-center gap-1 ${
          trendDirection === 'up' ? 'text-emerald-600' :
          trendDirection === 'down' ? 'text-rose-600' :
          'text-slate-400'
        }`}>
          {trendDirection === 'up' && (
            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-100">
              <ArrowUpRight size={8} strokeWidth={3} />
            </span>
          )}
          {trendDirection === 'down' && (
            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-rose-100">
              <ArrowDownRight size={8} strokeWidth={3} />
            </span>
          )}
          {trend}
        </div>
      )}
    </div>
  );
}
