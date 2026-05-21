'use client';

import React, { useState } from 'react';
import { LogIn, LogOut, Loader2 } from 'lucide-react';
import { CheckInModal } from './CheckInModal';
import { useAttendance } from '../hooks/useAttendance';
import type { WorkMode } from '../hooks/useAttendance';

interface CheckInButtonProps {
  userId: string;
  userName: string;
}

export function CheckInButton({ userId, userName }: CheckInButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { status, record, checkIn, checkOut } = useAttendance(userId, userName);

  const handleConfirm = ({ workMode, note, latitude, longitude, locationLabel }: {
    workMode: WorkMode; note: string; latitude: number | null; longitude: number | null; locationLabel: string;
  }) => {
    checkIn({ workMode, note, latitude, longitude, locationLabel, userName });
    setIsModalOpen(false);
  };

  const handleCheckOut = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      checkOut();
      setIsCheckingOut(false);
    }, 600);
  };

  // ── IDLE: show Check In button ──
  if (status === 'idle') {
    return (
      <>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-slate-700 shadow-sm hover:border-[#007fff]/40 hover:bg-blue-50/60 hover:text-[#007fff] transition-all"
        >
          <LogIn size={13} strokeWidth={2.5} />
          Check In
        </button>
        <CheckInModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirm}
          userName={userName}
        />
      </>
    );
  }

  // ── ACTIVE: show status + check out ──
  if (status === 'active' && record) {
    return (
      <div className="flex items-center gap-2.5">
        {/* Status pill */}
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-1.5 ring-1 ring-emerald-200/60">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[11px] font-bold text-emerald-700">Active</span>
          <span className="h-3 w-px bg-emerald-200" />
          <span className="text-[11px] font-semibold text-emerald-600">{record.checkInTime}</span>
        </div>

        {/* Check Out button */}
        <button
          onClick={handleCheckOut}
          disabled={isCheckingOut}
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-bold text-slate-600 shadow-sm hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 transition-all disabled:opacity-60"
        >
          {isCheckingOut
            ? <Loader2 size={12} className="animate-spin" />
            : <LogOut size={12} strokeWidth={2.5} />
          }
          Check Out
        </button>
      </div>
    );
  }

  // ── CHECKED OUT ──
  if (status === 'checked-out' && record) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 ring-1 ring-slate-200/60">
        <span className="h-2 w-2 rounded-full bg-slate-400" />
        <span className="text-[11px] font-bold text-slate-500">Offline</span>
        {record.totalHours && (
          <>
            <span className="h-3 w-px bg-slate-300" />
            <span className="text-[11px] font-medium text-slate-400">{record.totalHours}</span>
          </>
        )}
      </div>
    );
  }

  return null;
}
