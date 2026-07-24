'use client';

import React from 'react';

/**
 * Sales Module
 * Handles sales orders, customers, quotations, and revenue tracking.
 */
export function SalesModule() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Sales</h2>
          <p className="mt-2 text-sm text-slate-500">
            Manage sales orders, customers, quotations, and revenue.
          </p>
        </div>
      </div>
    </div>
  );
}
