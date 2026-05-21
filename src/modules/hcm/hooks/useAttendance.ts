import { useState, useCallback } from 'react';

export type WorkMode = 'Office' | 'Remote' | 'Field';
export type AttendanceStatus = 'idle' | 'checking-in' | 'active' | 'checked-out';

export interface AttendanceRecord {
  userId: string;
  userName: string;
  date: string;
  checkInTime: string;
  checkInTimestamp: number;
  checkOutTime: string | null;
  checkOutTimestamp: number | null;
  latitude: number | null;
  longitude: number | null;
  locationLabel: string;
  workMode: WorkMode;
  note: string;
  status: 'Active' | 'Offline';
  totalHours: string | null;
}

export interface UseAttendanceReturn {
  status: AttendanceStatus;
  record: AttendanceRecord | null;
  checkIn: (params: { workMode: WorkMode; note: string; latitude: number | null; longitude: number | null; locationLabel: string; userName: string }) => void;
  checkOut: () => void;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function calcHours(inTs: number, outTs: number): string {
  const diffMs = outTs - inTs;
  const hours = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  return `${hours}h ${mins}m`;
}

export function useAttendance(userId: string, userName: string): UseAttendanceReturn {
  const [status, setStatus] = useState<AttendanceStatus>('idle');
  const [record, setRecord] = useState<AttendanceRecord | null>(null);

  const checkIn = useCallback(({ workMode, note, latitude, longitude, locationLabel }: {
    workMode: WorkMode; note: string; latitude: number | null; longitude: number | null; locationLabel: string; userName: string;
  }) => {
    const now = new Date();
    setRecord({
      userId,
      userName,
      date: now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      checkInTime: formatTime(now),
      checkInTimestamp: now.getTime(),
      checkOutTime: null,
      checkOutTimestamp: null,
      latitude,
      longitude,
      locationLabel,
      workMode,
      note,
      status: 'Active',
      totalHours: null,
    });
    setStatus('active');
  }, [userId, userName]);

  const checkOut = useCallback(() => {
    const now = new Date();
    setRecord(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        checkOutTime: formatTime(now),
        checkOutTimestamp: now.getTime(),
        status: 'Offline',
        totalHours: calcHours(prev.checkInTimestamp, now.getTime()),
      };
    });
    setStatus('checked-out');
  }, []);

  return { status, record, checkIn, checkOut };
}
