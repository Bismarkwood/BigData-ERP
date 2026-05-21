'use client';

import React from 'react';

interface ModuleHeaderProps {
  title: string;
  description: string;
  actions?: React.ReactNode;
  children?: React.ReactNode; // For KPI cards and tabs below the header
}

/**
 * Shared Module Header - consistent header layout across all ERP modules.
 * Includes title, description, action buttons, and optional children (KPI cards, tabs).
 */
export function ModuleHeader({ title, description, actions, children }: ModuleHeaderProps) {
  return (
    <div className="border-b border-slate-200 bg-white px-8 py-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-slate-500 max-w-xl">{description}</p>
        </div>
        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
