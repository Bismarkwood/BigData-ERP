export interface RiskItem {
  id: string;
  title: string;
  description: string;
  category: 'operational' | 'financial' | 'compliance' | 'strategic' | 'cyber';
  likelihood: 'low' | 'medium' | 'high' | 'critical';
  impact: 'low' | 'medium' | 'high' | 'critical';
  owner: string;
  status: 'identified' | 'mitigating' | 'resolved' | 'accepted';
  mitigationPlan: string;
}

export interface ComplianceItem {
  id: string;
  regulation: string;
  requirement: string;
  status: 'compliant' | 'non-compliant' | 'in-progress' | 'not-applicable';
  dueDate: string;
  assignee: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  module: string;
  timestamp: string;
  details: string;
  ipAddress: string;
}
