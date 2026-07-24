'use client';

import React, { useState } from 'react';
import { X, UserPlus, Briefcase, Mail, DollarSign, Calendar, Loader2 } from 'lucide-react';

interface AddEmployeeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeColorBg: string;
}

export function AddEmployeeDrawer({ isOpen, onClose, activeColorBg }: AddEmployeeDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Engineering');
  const [role, setRole] = useState('Member');
  const [salary, setSalary] = useState('');
  const [startDate, setStartDate] = useState('2026-06-01');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert(`Employee ${name} added successfully! (Simulation)`);
      onClose();
      // Reset form
      setName('');
      setEmail('');
      setSalary('');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      {/* Backdrop closer */}
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-[450px] bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-350">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-xl text-white ${activeColorBg}`}>
              <UserPlus size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Add New Employee</h3>
              <p className="text-[10px] text-slate-400 font-medium">Create a new employee profile in HCM directory</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Priscilla Fianu"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-805 font-medium focus:border-blue-500 focus:outline-hidden transition-all bg-slate-50/50"
            />
          </div>

          {/* Email Address */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
            <input
              type="email"
              required
              placeholder="e.g. priscilla.f@bigdataerp.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-805 font-medium focus:border-blue-500 focus:outline-hidden transition-all bg-slate-50/50"
            />
          </div>

          {/* Dept & Role */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Department</label>
              <select
                value={department}
                onChange={e => setDepartment(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-805 font-medium focus:border-blue-500 focus:outline-hidden transition-all bg-slate-50/50"
              >
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Product">Product</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">HR</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Access Role</label>
              <select
                value={role}
                onChange={e => setRole(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-805 font-medium focus:border-blue-500 focus:outline-hidden transition-all bg-slate-50/50"
              >
                <option value="Owner">Owner</option>
                <option value="Admin">Admin</option>
                <option value="Member">Member</option>
                <option value="Guest">Guest</option>
              </select>
            </div>
          </div>

          {/* Salary & Start Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Starting Salary (GHS)</label>
              <input
                type="number"
                placeholder="e.g. 12000"
                value={salary}
                onChange={e => setSalary(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-805 font-medium focus:border-blue-500 focus:outline-hidden transition-all bg-slate-50/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Start Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-805 font-medium focus:border-blue-500 focus:outline-hidden transition-all bg-slate-50/50"
              />
            </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-100 flex items-center justify-end gap-3 bg-slate-50/50">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-500 transition-all shadow-2xs"
          >
            Cancel
          </button>
          
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting || !name || !email}
            className={`flex items-center gap-1.5 rounded-xl ${activeColorBg} text-white font-extrabold px-5 py-2.5 text-xs shadow-sm hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-50`}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={13} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <UserPlus size={13} />
                Add Employee
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
