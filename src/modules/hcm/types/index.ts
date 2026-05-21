export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  status: 'active' | 'on-leave' | 'terminated';
  hireDate: string;
  salary: number;
  currency: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  period: string;
  grossPay: number;
  deductions: number;
  netPay: number;
  status: 'processed' | 'pending' | 'draft';
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: 'annual' | 'sick' | 'maternity' | 'paternity' | 'unpaid';
  startDate: string;
  endDate: string;
  status: 'approved' | 'pending' | 'rejected';
  reason: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'present' | 'absent' | 'late' | 'half-day';
}
