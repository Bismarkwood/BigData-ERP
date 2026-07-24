'use client';

import React from 'react';

/**
 * IT Asset Management Module
 * Handles hardware/software inventory, licenses, and maintenance.
 */
export function ITAssetModule() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">IT Asset Management</h2>
          <p className="mt-2 text-sm text-slate-500">
            Track hardware, software licenses, and maintenance schedules.
          </p>
        </div>
      </div>
    </div>
  );
}
