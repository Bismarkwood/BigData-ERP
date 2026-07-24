import type { RiskItem, ComplianceItem, AuditLog } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_RISK_SERVICE_URL || '/api/risk';

/**
 * Risk & Compliance Microservice API Client
 */
export const riskApi = {
  async getRisks(category?: string): Promise<RiskItem[]> {
    const url = category ? `${BASE_URL}/risks?category=${category}` : `${BASE_URL}/risks`;
    const res = await fetch(url);
    return res.json();
  },

  async getComplianceItems(): Promise<ComplianceItem[]> {
    const res = await fetch(`${BASE_URL}/compliance`);
    return res.json();
  },

  async getAuditLogs(module?: string): Promise<AuditLog[]> {
    const url = module ? `${BASE_URL}/audit?module=${module}` : `${BASE_URL}/audit`;
    const res = await fetch(url);
    return res.json();
  },
};
