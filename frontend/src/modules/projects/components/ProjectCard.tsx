'use client';

import React from 'react';
import { Calendar, DollarSign, Users, CheckCircle } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  selected: boolean;
  onSelect: () => void;
  style?: React.CSSProperties;
}

export function ProjectCard({ project, selected, onSelect, style }: ProjectCardProps) {
  // Status color mapper
  const getStatusBadgeClass = (status: Project['status']) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'at-risk':
        return 'bg-rose-50 text-rose-700 border-rose-100 animate-pulse';
      case 'planning':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'completed':
        return 'bg-slate-50 text-slate-700 border-slate-100';
      case 'cancelled':
        return 'bg-slate-100 text-slate-500 border-slate-200';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-150';
    }
  };

  return (
    <div
      onClick={onSelect}
      style={style}
      className={`relative flex flex-col justify-between p-5 rounded-2xl border bg-white cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
        selected ? 'border-slate-300 ring-2 ring-teal-600/10' : 'border-slate-200/80 hover:border-slate-300'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-slate-400 font-mono tracking-wider uppercase">
            {project.client}
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeClass(project.status)}`}>
            {project.status.replace('-', ' ')}
          </span>
        </div>

        <h3 className="mt-2.5 font-bold text-slate-800 text-sm tracking-tight leading-snug line-clamp-1">
          {project.name}
        </h3>

        <p className="mt-2 text-xs text-slate-400 font-medium leading-relaxed line-clamp-2">
          {project.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100">
        {/* Progress */}
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-bold text-slate-400">Progress</span>
          <span className="font-extrabold text-slate-700">{project.progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              project.status === 'at-risk' ? 'bg-rose-500' : 'bg-teal-600'
            }`}
            style={{ width: `${project.progress}%` }}
          />
        </div>

        {/* Budget vs Spent */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
            <DollarSign size={12} className="text-slate-400" />
            <span>
              ${(project.spent / 1000).toFixed(0)}k <span className="text-slate-400 font-medium">/ ${(project.budget / 1000).toFixed(0)}k</span>
            </span>
          </div>

          {/* Dates & Members */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
              <Calendar size={11} />
              <span>{project.endDate.split('-').slice(1).join('/')}</span>
            </div>
            
            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded-md">
              <Users size={11} className="text-slate-400" />
              <span>{project.teamMembers.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
