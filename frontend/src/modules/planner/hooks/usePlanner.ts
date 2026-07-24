import { useState } from 'react';
import type { CalendarEvent } from '../types';

export function usePlanner() {
  const [plannerView, setPlannerView] = useState<'calendar' | 'agenda' | 'board'>('calendar');
  const [selectedDate, setSelectedDate] = useState<string>('2026-05-21');
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'e1', title: 'Sprint Planning', date: '2026-05-22', time: '10:00 AM', color: 'bg-blue-500', description: 'Align on tickets and milestones for Sprint 12.' },
    { id: 'e2', title: 'ERP Design Review', date: '2026-05-25', time: '02:00 PM', color: 'bg-purple-500', description: 'Review sidebar navigation designs and animation transitions.' },
    { id: 'e3', title: 'Database Migration Sync', date: '2026-05-28', time: '11:30 AM', color: 'bg-amber-500', description: 'Coordinate schema alterations for bigdata inventory tables.' },
  ]);

  const addEvent = (event: CalendarEvent) => {
    setEvents(prev => [...prev, event]);
  };

  return {
    plannerView,
    setPlannerView,
    selectedDate,
    setSelectedDate,
    events,
    setEvents,
    addEvent,
  };
}
