'use client';

import React from 'react';

/**
 * Finance Overview - Dashboard summary for the finance module.
 * Placeholder for the overview/payments/expenses/taxes/budgets/reports sub-tabs.
 */
export function FinanceOverview() {
  return (
    <div className="flex flex-1 items-center justify-center p-8">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-800">Finance Overview</h2>
        <p className="mt-2 text-sm text-slate-500">
          Select a sub-module from the sidebar to get started.
        </p>
      </div>
    </div>
  );
}
