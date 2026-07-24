'use client';

import React from 'react';

/**
 * HCM (Human Capital Management) Module
 * Handles employees, payroll, leave, attendance, and recruitment.
 */
export function HCMModule() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Human Capital Management</h2>
          <p className="mt-2 text-sm text-slate-500">
            Manage employees, payroll, leave requests, and attendance.
          </p>
        </div>
      </div>
    </div>
  );
}
