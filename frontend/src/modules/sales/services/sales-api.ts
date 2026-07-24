import type { SalesOrder, Customer, Quotation } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_SALES_SERVICE_URL || '/api/sales';

/**
 * Sales Microservice API Client
 */
export const salesApi = {
  async getOrders(status?: string): Promise<SalesOrder[]> {
    const url = status ? `${BASE_URL}/orders?status=${status}` : `${BASE_URL}/orders`;
    const res = await fetch(url);
    return res.json();
  },

  async createOrder(order: Omit<SalesOrder, 'id'>): Promise<SalesOrder> {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    return res.json();
  },

  async getCustomers(): Promise<Customer[]> {
    const res = await fetch(`${BASE_URL}/customers`);
    return res.json();
  },

  async getQuotations(): Promise<Quotation[]> {
    const res = await fetch(`${BASE_URL}/quotations`);
    return res.json();
  },

  async createQuotation(quote: Omit<Quotation, 'id'>): Promise<Quotation> {
    const res = await fetch(`${BASE_URL}/quotations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quote),
    });
    return res.json();
  },
};
