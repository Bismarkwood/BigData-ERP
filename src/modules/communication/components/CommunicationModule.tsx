'use client';

import React from 'react';

/**
 * Communication Module
 * Handles channels, direct messages, and team chat.
 */
export function CommunicationModule() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Communication</h2>
          <p className="mt-2 text-sm text-slate-500">
            Team channels, direct messages, and real-time collaboration.
          </p>
        </div>
      </div>
    </div>
  );
}
