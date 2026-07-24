'use client';

import React, { useState, useEffect } from 'react';
import { X, MapPin, Loader2, AlertCircle, CheckCircle2, Briefcase, Home, Navigation } from 'lucide-react';
import type { WorkMode } from '../hooks/useAttendance';

interface CheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (params: { workMode: WorkMode; note: string; latitude: number | null; longitude: number | null; locationLabel: string }) => void;
  userName: string;
}

type LocationState = 'idle' | 'loading' | 'success' | 'denied' | 'error';

const workModes: { id: WorkMode; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'Office',  label: 'Office',  icon: <Briefcase size={14} strokeWidth={2.2} />, desc: 'Working on-site' },
  { id: 'Remote',  label: 'Remote',  icon: <Home size={14} strokeWidth={2.2} />,      desc: 'Working from home' },
  { id: 'Field',   label: 'Field',   icon: <Navigation size={14} strokeWidth={2.2} />, desc: 'Working in the field' },
];

export function CheckInModal({ isOpen, onClose, onConfirm, userName }: CheckInModalProps) {
  const [workMode, setWorkMode] = useState<WorkMode>('Office');
  const [note, setNote] = useState('');
  const [locationState, setLocationState] = useState<LocationState>('idle');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationLabel, setLocationLabel] = useState('');
  const [now, setNow] = useState(new Date());

  // Live clock
  useEffect(() => {
    if (!isOpen) return;
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, [isOpen]);

  // Auto-request location when modal opens
  useEffect(() => {
    if (!isOpen) return;
    setLocationState('loading');
    setLatitude(null);
    setLongitude(null);
    setLocationLabel('');

    if (!navigator.geolocation) {
      setLocationState('error');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setLatitude(lat);
        setLongitude(lng);

        // Try reverse geocode via browser-friendly public API
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
          );
          const data = await res.json();
          const city = data.address?.city || data.address?.town || data.address?.village || '';
          const state = data.address?.state || '';
          setLocationLabel(city && state ? `${city}, ${state}` : `${lat.toFixed(4)}, ${lng.toFixed(4)}`);
        } catch {
          setLocationLabel(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
        }
        setLocationState('success');
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) setLocationState('denied');
        else setLocationState('error');
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  }, [isOpen]);

  if (!isOpen) return null;

  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const handleConfirm = () => {
    if (locationState !== 'success') return;
    onConfirm({ workMode, note, latitude, longitude, locationLabel });
    setNote('');
    setWorkMode('Office');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 overflow-hidden">

        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-[#007fff]/8 via-white to-indigo-50/40 px-6 py-5">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#007fff]/5 blur-2xl" />
          <div className="relative flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#007fff] to-indigo-600 shadow-md shadow-blue-500/25">
                  <CheckCircle2 size={17} className="text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-[16px] font-black tracking-tight text-slate-900">Check In</h2>
                  <p className="text-[11px] font-medium text-slate-500">Welcome, {userName}. Confirm your attendance.</p>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-4">

          {/* Time & Date */}
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3.5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Current Time</div>
              <div className="mt-0.5 text-[22px] font-black tracking-tight text-slate-900 tabular-nums">{timeStr}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Date</div>
              <div className="mt-0.5 text-[12px] font-bold text-slate-700">{dateStr}</div>
            </div>
          </div>

          {/* Location */}
          <div className="rounded-xl border border-slate-200 px-4 py-3.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">Location</div>
            {locationState === 'loading' && (
              <div className="flex items-center gap-2 text-[12px] font-medium text-slate-500">
                <Loader2 size={14} className="animate-spin text-[#007fff]" />
                Getting your location...
              </div>
            )}
            {locationState === 'success' && (
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                  <MapPin size={12} className="text-emerald-600" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-[13px] font-bold text-slate-800">{locationLabel}</div>
                  <div className="text-[10px] font-medium text-slate-400">{latitude?.toFixed(4)}, {longitude?.toFixed(4)}</div>
                </div>
                <span className="ml-auto text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Located
                </span>
              </div>
            )}
            {locationState === 'denied' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-rose-600">
                  <AlertCircle size={14} strokeWidth={2.5} />
                  Location permission denied
                </div>
                <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                  Please allow location access in your browser settings, then try again.
                </p>
                <button
                  onClick={() => { setLocationState('loading'); window.location.reload(); }}
                  className="self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Try Again
                </button>
              </div>
            )}
            {locationState === 'error' && (
              <div className="flex items-center gap-2 text-[12px] font-semibold text-amber-600">
                <AlertCircle size={14} strokeWidth={2.5} />
                Could not detect location. Check-in will proceed without it.
              </div>
            )}
          </div>

          {/* Work Mode */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">Work Mode</div>
            <div className="grid grid-cols-3 gap-2">
              {workModes.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setWorkMode(m.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-center transition-all ${
                    workMode === m.id
                      ? 'border-[#007fff] bg-blue-50 text-[#007fff] ring-1 ring-[#007fff]/20'
                      : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className={workMode === m.id ? 'text-[#007fff]' : 'text-slate-400'}>{m.icon}</span>
                  <span className="text-[11px] font-bold">{m.label}</span>
                  <span className="text-[9px] font-medium opacity-70">{m.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Note <span className="normal-case font-medium text-slate-400">(optional)</span></div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="e.g. Working on Q2 finance report..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[12px] font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#007fff] focus:ring-[3px] focus:ring-[#007fff]/10"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/40 px-6 py-4">
          <button onClick={onClose} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-100 transition-all">
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={locationState === 'loading' || locationState === 'denied'}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#007fff] to-indigo-600 px-5 py-2 text-[12px] font-bold text-white shadow-sm shadow-blue-500/20 hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {locationState === 'loading' ? (
              <><Loader2 size={13} className="animate-spin" /> Locating...</>
            ) : (
              <><CheckCircle2 size={13} strokeWidth={2.5} /> Confirm Check-In</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
