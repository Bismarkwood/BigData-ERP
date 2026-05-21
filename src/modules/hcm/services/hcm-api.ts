import type { Employee, Payroll, LeaveRequest, Attendance } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_HCM_SERVICE_URL || '/api/hcm';

/**
 * HCM Microservice API Client
 */
export const hcmApi = {
  async getEmployees(): Promise<Employee[]> {
    const res = await fetch(`${BASE_URL}/employees`);
    return res.json();
  },

  async getPayroll(period?: string): Promise<Payroll[]> {
    const url = period ? `${BASE_URL}/payroll?period=${period}` : `${BASE_URL}/payroll`;
    const res = await fetch(url);
    return res.json();
  },

  async getLeaveRequests(status?: string): Promise<LeaveRequest[]> {
    const url = status ? `${BASE_URL}/leave?status=${status}` : `${BASE_URL}/leave`;
    const res = await fetch(url);
    return res.json();
  },

  async getAttendance(date?: string): Promise<Attendance[]> {
    const url = date ? `${BASE_URL}/attendance?date=${date}` : `${BASE_URL}/attendance`;
    const res = await fetch(url);
    return res.json();
  },
};
