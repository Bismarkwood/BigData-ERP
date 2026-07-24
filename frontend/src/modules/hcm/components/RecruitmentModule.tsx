'use client';

import React from 'react';
import { Briefcase, Users, Plus, Check, Clock, FileText } from 'lucide-react';

interface RecruitmentModuleProps {
  activeColorBg?: string;
  activeColorText?: string;
}

export function RecruitmentModule({ activeColorBg = 'bg-blue-600', activeColorText = 'text-blue-600' }: RecruitmentModuleProps) {
  const jobs = [
    { id: 'JOB-401', title: 'Senior GIS Engineer', department: 'Engineering', applicants: 18, status: 'Active' },
    { id: 'JOB-402', title: 'Tax & Compliance Manager', department: 'Finance', applicants: 9, status: 'Active' },
    { id: 'JOB-403', title: 'IT Infrastructure Lead', department: 'IT Operations', applicants: 12, status: 'Active' },
  ];

  const applicants = [
    { name: 'Kofi Boateng', job: 'Senior GIS Engineer', stage: 'Interviewing', appliedDate: 'Jun 14, 2026', matchScore: '94%' },
    { name: 'Abena Mensah', job: 'Tax & Compliance Manager', stage: 'Applied', appliedDate: 'Jun 18, 2026', matchScore: '88%' },
    { name: 'Emmanuel Tetteh', job: 'IT Infrastructure Lead', stage: 'Technical Test', appliedDate: 'Jun 10, 2026', matchScore: '91%' },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-8 py-6 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Recruitment & Job Openings</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">
              Post internal/external job ads, manage applicant pipelines, schedule screening rounds, and track offers.
            </p>
          </div>
          <button
            onClick={() => alert('New Job Requisition Form (Simulation)')}
            className={`flex items-center gap-1.5 rounded-lg ${activeColorBg} px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:brightness-105 active:scale-[0.98] transition-all`}
          >
            <Plus size={16} />
            Post New Job
          </button>
        </div>
      </div>

      {/* Main split dashboard content */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col xl:flex-row gap-8">
        
        {/* Left column: Active requisitions list */}
        <div className="flex-1 flex flex-col gap-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-sans">Active Job Requisitions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {jobs.map(j => (
              <div key={j.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:border-slate-350 transition-colors flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 font-mono tracking-wide">{j.id}</span>
                  <h4 className="text-xs font-bold text-slate-800 mt-1 leading-snug">{j.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{j.department}</p>
                </div>
                
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-slate-655">
                    <Users size={12} className="text-slate-400" />
                    <span>{j.applicants} applicants</span>
                  </div>
                  <span className="text-[9.5px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full">
                    {j.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Applicant tracking pipeline */}
        <div className="w-full xl:w-[480px] bg-white rounded-2xl border border-slate-200 p-6 flex flex-col shadow-2xs">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 font-sans">Applicant Tracking Pipeline</h3>
          
          <div className="flex flex-col gap-3.5">
            {applicants.map(app => (
              <div key={app.name} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-150 bg-slate-55/30 hover:border-slate-250 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-700 border border-slate-200">
                    {app.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <span className="font-bold text-slate-805 block text-xs leading-tight">{app.name}</span>
                    <span className="text-[10px] text-slate-400 block font-medium mt-0.5">{app.job}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-700 block bg-slate-100 px-2 py-0.5 rounded-md text-center">
                      {app.stage}
                    </span>
                    <span className="text-[9px] text-slate-400 block mt-1 font-medium">Applied {app.appliedDate}</span>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-xs font-black text-emerald-600 block">{app.matchScore}</span>
                    <span className="text-[9px] text-slate-400 block font-medium">Match</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
