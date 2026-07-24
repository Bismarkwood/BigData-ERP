'use client';

import React from 'react';
import { ArrowLeft, User, Mail, Briefcase, DollarSign, Calendar, Clock, CheckCircle } from 'lucide-react';

interface EmployeeProfileProps {
  employeeId: string;
  onBack: () => void;
  activeColorBg: string;
  activeColorText: string;
}

export function EmployeeProfile({ employeeId, onBack, activeColorBg, activeColorText }: EmployeeProfileProps) {
  // Hardcoded profile data based on simulation ID or matching standard structure
  const profile = {
    id: employeeId,
    name: employeeId === 'm1' ? 'Bismark Duah' : 'Sarah Chen',
    email: employeeId === 'm1' ? 'bismark@bigdataerp.com' : 'sarah.c@bigdataerp.com',
    role: employeeId === 'm1' ? 'Owner' : 'Admin',
    department: employeeId === 'm1' ? 'Engineering' : 'Product',
    status: 'online',
    initials: employeeId === 'm1' ? 'BD' : 'SC',
    salary: 'GHS 18,500.00',
    joined: 'May 1, 2024',
    loggedHours: '168 hrs',
    leavesLeft: '14 days'
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 font-sans">
      {/* Top Header rail */}
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center gap-4 flex-shrink-0">
        <button
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="text-base font-bold text-slate-800 tracking-tight">Employee Profile</h2>
          <p className="text-[10px] text-slate-400 font-medium">Viewing details for ID: {employeeId}</p>
        </div>
      </div>

      {/* Main card panel */}
      <div className="flex-1 overflow-y-auto p-8 max-w-[800px] mx-auto w-full flex flex-col gap-6">
        
        {/* Profile Card Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row items-center gap-6 shadow-2xs">
          <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-lg border border-slate-200 shrink-0">
            {profile.initials}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-slate-800 leading-tight">{profile.name}</h3>
            <p className="text-xs text-slate-400 font-medium mt-1">{profile.role} • {profile.department}</p>
            <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">
                <CheckCircle size={10} /> Active Staff
              </span>
              <span className="text-[11px] font-medium text-slate-500">{profile.email}</span>
            </div>
          </div>
        </div>

        {/* Detailed Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Work details */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col gap-4 shadow-2xs">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Employment Details</h4>
            
            <div className="flex flex-col gap-3 font-semibold text-slate-700 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 flex items-center gap-2"><Briefcase size={13} /> Job Title</span>
                <span className="text-slate-850 font-bold">{profile.role}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 flex items-center gap-2"><User size={13} /> Department</span>
                <span className="text-slate-850 font-bold">{profile.department}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 flex items-center gap-2"><Calendar size={13} /> Date Joined</span>
                <span className="text-slate-850 font-bold">{profile.joined}</span>
              </div>
            </div>
          </div>

          {/* Compensations & Attendance */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col gap-4 shadow-2xs">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Financials & Attendance</h4>
            
            <div className="flex flex-col gap-3 font-semibold text-slate-700 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 flex items-center gap-2"><DollarSign size={13} /> Monthly Salary</span>
                <span className="text-slate-850 font-bold">{profile.salary}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 flex items-center gap-2"><Clock size={13} /> Attendance Log</span>
                <span className="text-slate-850 font-bold">{profile.loggedHours} (This Month)</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 flex items-center gap-2"><CheckCircle size={13} /> Remaining Leaves</span>
                <span className="text-slate-850 font-bold">{profile.leavesLeft}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
