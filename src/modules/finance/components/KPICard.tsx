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
  highlightColor?: string; // e.g. 'emerald', 'rose'
}

/**
 * Reusable KPI Summary Card - consistent across all finance sub-modules.
 * Matches the premium card design from General Ledger.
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
  if (variant === 'highlight') {
    return (
      <div className={`group relative overflow-hidden rounded-xl border border-${highlightColor}-200/80 bg-gradient-to-br from-${highlightColor}-50 to-${highlightColor}-100/50 p-5 transition-all hover:border-${highlightColor}-300`}>
        <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-${highlightColor}-400/10 blur-2xl group-hover:bg-${highlightColor}-400/20 transition-all`} />
        <div className="relative z-10 flex items-center justify-between">
          <div className={`text-[11px] font-bold text-${highlightColor}-700/70 uppercase tracking-wider`}>{label}</div>
          <div className={`flex h-7 w-7 items-center justify-center rounded-lg bg-${highlightColor}-200/50 text-${highlightColor}-700`}>
            {icon}
          </div>
        </div>
        <div className="relative z-10 mt-4 flex items-baseline gap-2">
          <div className={`text-2xl font-black tracking-tight text-${highlightColor}-700`}>{value}</div>
        </div>
        {trend && (
          <div className={`relative z-10 mt-2 text-[11px] font-medium text-${highlightColor}-600/80 flex items-center gap-1.5`}>
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-${highlightColor}-400 opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 bg-${highlightColor}-500`}></span>
            </span>
            {trend}
          </div>
        )}
      </div>
    );
  }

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
