'use client';

import React from 'react';
import { Calendar, CheckCircle, Clock, AlertCircle, Plus } from 'lucide-react';

interface LeaveModuleProps {
  activeColorBg?: string;
  activeColorText?: string;
}

export function LeaveModule({ activeColorBg = 'bg-blue-600', activeColorText = 'text-blue-600' }: LeaveModuleProps) {
  const requests = [
    { id: 'LR-201', staff: 'David Miller', type: 'Annual Leave', range: 'Jun 22, 2026 – Jul 03, 2026', days: '10 days', status: 'pending', reason: 'Summer vacation' },
    { id: 'LR-202', staff: 'Sarah Chen', type: 'Casual Leave', range: 'Jun 10, 2026 – Jun 12, 2026', days: '3 days', status: 'approved', reason: 'Personal errands' },
    { id: 'LR-203', staff: 'Jessica Vance', type: 'Sick Leave', range: 'May 14, 2026 – May 16, 2026', days: '2 days', status: 'approved', reason: 'Medical appointment' },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-8 py-6 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Leave Management</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">
              Track employee leave allocations, approve requests, and maintain the company holiday planner.
            </p>
          </div>
          <button
            onClick={() => alert('New Leave Request Form (Simulation)')}
            className={`flex items-center gap-1.5 rounded-lg ${activeColorBg} px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-105 active:scale-[0.98] transition-all`}
          >
            <Plus size={16} />
            Apply for Leave
          </button>
        </div>

        {/* Leave status KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-sans">Staff on Leave</span>
            <span className="text-lg font-black text-slate-850 mt-1">3 staff</span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">Currently active out-of-office</span>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-sans">Pending Approvals</span>
            <span className="text-lg font-black text-slate-850 mt-1 flex items-center gap-1.5 text-amber-600">
              <Clock size={18} /> 1 request
            </span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">Requires management review</span>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-sans">Avg Utilisation</span>
            <span className="text-lg font-black text-slate-850 mt-1">45%</span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">Percentage of annual leave consumed</span>
          </div>
        </div>
      </div>

      {/* Requests table */}
      <div className="flex-1 overflow-y-auto p-8">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Leave Request Log</h3>
        
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Request ID</th>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Leave Type</th>
                <th className="px-6 py-4">Date Range</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Reason / Notes</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {requests.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-slate-655">{r.id}</td>
                  <td className="px-6 py-4 font-bold text-slate-850">{r.staff}</td>
                  <td className="px-6 py-4 font-semibold text-slate-600">{r.type}</td>
                  <td className="px-6 py-4 font-medium text-slate-500">{r.range}</td>
                  <td className="px-6 py-4 font-bold text-slate-805">{r.days}</td>
                  <td className="px-6 py-4 font-medium text-slate-500 max-w-xs truncate" title={r.reason}>{r.reason}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      r.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {r.status === 'pending' ? (
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => alert(`Approve leave request ${r.id} (Simulation)`)}
                          className="px-2 py-1 rounded bg-emerald-600 text-white font-bold text-[10px] hover:brightness-105"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => alert(`Reject leave request ${r.id} (Simulation)`)}
                          className="px-2 py-1 rounded bg-rose-600 text-white font-bold text-[10px] hover:brightness-105"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-bold">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
