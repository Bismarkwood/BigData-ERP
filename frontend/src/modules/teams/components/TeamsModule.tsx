'use client';

import React from 'react';

/**
 * Teams Module
 * Team directory, roles, departments, and invitations.
 */
export function TeamsModule() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Teams</h2>
          <p className="mt-2 text-sm text-slate-500">
            Manage team members, roles, and department structure.
          </p>
        </div>
      </div>
    </div>
  );
}
