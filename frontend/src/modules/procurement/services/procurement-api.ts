import type { PurchaseOrder, Vendor, ProcurementRequest } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_PROCUREMENT_SERVICE_URL || '/api/procurement';

/**
 * Procurement Microservice API Client
 */
export const procurementApi = {
  async getPurchaseOrders(status?: string): Promise<PurchaseOrder[]> {
    const url = status ? `${BASE_URL}/orders?status=${status}` : `${BASE_URL}/orders`;
    const res = await fetch(url);
    return res.json();
  },

  async createPurchaseOrder(order: Omit<PurchaseOrder, 'id'>): Promise<PurchaseOrder> {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    return res.json();
  },

  async getVendors(): Promise<Vendor[]> {
    const res = await fetch(`${BASE_URL}/vendors`);
    return res.json();
  },

  async getRequests(): Promise<ProcurementRequest[]> {
    const res = await fetch(`${BASE_URL}/requests`);
    return res.json();
  },
};
