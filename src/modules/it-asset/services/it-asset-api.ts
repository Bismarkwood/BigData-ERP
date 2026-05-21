import type { Asset, License, MaintenanceTicket } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_IT_ASSET_SERVICE_URL || '/api/it-assets';

/**
 * IT Asset Microservice API Client
 */
export const itAssetApi = {
  async getAssets(category?: string): Promise<Asset[]> {
    const url = category ? `${BASE_URL}/assets?category=${category}` : `${BASE_URL}/assets`;
    const res = await fetch(url);
    return res.json();
  },

  async getLicenses(): Promise<License[]> {
    const res = await fetch(`${BASE_URL}/licenses`);
    return res.json();
  },

  async getMaintenanceTickets(status?: string): Promise<MaintenanceTicket[]> {
    const url = status ? `${BASE_URL}/maintenance?status=${status}` : `${BASE_URL}/maintenance`;
    const res = await fetch(url);
    return res.json();
  },

  async createTicket(ticket: Omit<MaintenanceTicket, 'id'>): Promise<MaintenanceTicket> {
    const res = await fetch(`${BASE_URL}/maintenance`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticket),
    });
    return res.json();
  },
};
