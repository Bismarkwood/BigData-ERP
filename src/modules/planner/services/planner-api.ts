import type { CalendarEvent } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_PLANNER_SERVICE_URL || '/api/planner';

/**
 * Planner Microservice API Client
 */
export const plannerApi = {
  async getEvents(dateRange?: { start: string; end: string }): Promise<CalendarEvent[]> {
    const params = dateRange
      ? `?start=${dateRange.start}&end=${dateRange.end}`
      : '';
    const res = await fetch(`${BASE_URL}/events${params}`);
    return res.json();
  },

  async createEvent(event: Omit<CalendarEvent, 'id'>): Promise<CalendarEvent> {
    const res = await fetch(`${BASE_URL}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
    });
    return res.json();
  },

  async deleteEvent(id: string): Promise<void> {
    await fetch(`${BASE_URL}/events/${id}`, { method: 'DELETE' });
  },
};
