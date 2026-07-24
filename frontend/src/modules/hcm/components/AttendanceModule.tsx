'use client';

import React from 'react';
import { Clock, MapPin, Check, AlertCircle, Play } from 'lucide-react';

interface AttendanceModuleProps {
  activeColorBg?: string;
  activeColorText?: string;
}

export function AttendanceModule({ activeColorBg = 'bg-blue-600', activeColorText = 'text-blue-600' }: AttendanceModuleProps) {
  const attendance = [
    { id: 'ATT-301', staff: 'Bismark Duah', date: 'Jun 21, 2026', checkIn: '08:15 AM', checkOut: '05:30 PM', hours: '9.25 hrs', location: 'Office (Accra)', status: 'On Time' },
    { id: 'ATT-302', staff: 'Sarah Chen', date: 'Jun 21, 2026', checkIn: '08:45 AM', checkOut: '05:00 PM', hours: '8.25 hrs', location: 'Remote', status: 'Late Check-in' },
    { id: 'ATT-303', staff: 'David Miller', date: 'Jun 21, 2026', checkIn: '08:05 AM', checkOut: '05:00 PM', hours: '8.90 hrs', location: 'Office (Accra)', status: 'On Time' },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-8 py-6 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Time & Attendance</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">
              Track team check-in and check-out logs, geofenced location stamps, and monthly overtime summaries.
            </p>
          </div>
          <button
            onClick={() => alert('Manually Log Attendance (Simulation)')}
            className={`flex items-center gap-1.5 rounded-lg ${activeColorBg} px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-105 active:scale-[0.98] transition-all`}
          >
            <Clock size={16} />
            Log Adjustments
          </button>
        </div>

        {/* Dashboard summary widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Checked In Today</span>
            <span className="text-lg font-black text-slate-850 mt-1">42 / 45 Staff</span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">3 on scheduled leave</span>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Late check-ins</span>
            <span className="text-lg font-black text-amber-600 mt-1 flex items-center gap-1.5">
              <AlertCircle size={18} /> 4 arrivals
            </span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">Checked in after 08:30 AM</span>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 bg-white flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Workhours Sync</span>
            <span className="text-lg font-black text-slate-850 mt-1 flex items-center gap-1.5">
              <Check size={18} className="text-emerald-500" /> Active
            </span>
            <span className="text-[9.5px] text-slate-400 mt-1 font-medium">Synced with Slack & ClickUp activity</span>
          </div>
        </div>
      </div>

      {/* Main Table view */}
      <div className="flex-1 overflow-y-auto p-8">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 font-sans">Recent Check-in Logs</h3>
        
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Log ID</th>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Check In</th>
                <th className="px-6 py-4">Check Out</th>
                <th className="px-6 py-4">Total Hours</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {attendance.map(a => (
                <tr key={a.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-slate-655">{a.id}</td>
                  <td className="px-6 py-4 font-bold text-slate-850">{a.staff}</td>
                  <td className="px-6 py-4 font-medium text-slate-550">{a.date}</td>
                  <td className="px-6 py-4 font-semibold text-slate-700">{a.checkIn}</td>
                  <td className="px-6 py-4 font-semibold text-slate-500">{a.checkOut}</td>
                  <td className="px-6 py-4 font-bold text-slate-805">{a.hours}</td>
                  <td className="px-6 py-4 font-medium text-slate-500 flex items-center gap-1.5 py-5.5">
                    <MapPin size={12} className="text-slate-400" /> {a.location}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      a.status === 'On Time' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                    }`}>
                      {a.status}
                    </span>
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
