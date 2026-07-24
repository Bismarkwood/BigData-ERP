'use client';

import React from 'react';

/**
 * Planner Module
 * Calendar, agenda, and kanban board views for scheduling.
 */
export function PlannerModule() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Planner</h2>
          <p className="mt-2 text-sm text-slate-500">
            Calendar, agenda, and board views for scheduling and planning.
          </p>
        </div>
      </div>
    </div>
  );
}
