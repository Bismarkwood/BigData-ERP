'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, ChevronDown, MoreHorizontal, Calendar as CalendarIcon,
  CheckCircle, XCircle, X, Download, Upload, FileText, ArrowLeft,
  TrendingUp, User, Briefcase, Tag, FileClock, Percent, AlertCircle, Trash2,
  DollarSign
} from 'lucide-react';
import { FormInput } from '@/components/shared/FormInput';
import { FormTextarea } from '@/components/shared/FormTextarea';
import { ComboSelect } from '@/components/shared/ComboSelect';
import type { ComboOption } from '@/components/shared/ComboSelect';

interface BudgetsProps {
  activeColorBg: string;
  activeColorText: string;
}

type BudgetStatus = 'Draft' | 'Active' | 'Near Limit' | 'Over Budget' | 'Closed';
type BudgetType = 'Department' | 'Project' | 'Company-wide';

interface BudgetCategorySplit {
  category: string;
  allocated: number;
  spent: number;
}

interface LinkedExpense {
  id: string;
  description: string;
  amount: number;
  date: string;
  status?: string;
}

interface Budget {
  id: string;
  name: string;
  type: BudgetType;
  owner: string;
  departmentProject: string;
  period: string;
  startDate: string;
  endDate: string;
  budgetAmount: number;
  spent: number;
  currency: string;
  status: BudgetStatus;
  alertLevel: number; // e.g. 80
  notifyTargets: string[]; // e.g. ['Budget Owner', 'Finance Manager']
  categorySplits: BudgetCategorySplit[];
  linkedExpenses: LinkedExpense[];
  activityLog: { time: string; user: string; action: string }[];
  notes?: string;
}

type ExpenseStatus = 'Pending' | 'Approved' | 'Paid' | 'Rejected';

interface Expense {
  id: string;
  date: string;
  description: string;
  category: string;
  submittedBy: string;
  departmentProject: string;
  amount: number;
  currency: string;
  status: ExpenseStatus;
  paidBy: 'Staff' | 'Company' | 'Vendor';
  paymentMethod: 'Cash' | 'Bank Transfer' | 'Mobile Money' | 'Card';
  receiptUrl?: string;
  receiptName?: string;
  note?: string;
  linkedBudgetId?: string;
  linkedBudsetName?: string;
  activityLog: { time: string; user: string; action: string }[];
}

const BUDGET_CATEGORIES = [
  'Marketing',
  'Transport',
  'Software Tools',
  'Events',
  'Cloud Infrastructure',
  'Backup & Recovery',
  'Software Licensing',
  'Field Allowances',
  'Transport & Fuel',
  'Equipment Rental',
  'HR Services',
  'Recruiting Fees',
  'Office Supplies',
  'Consulting',
  'Other'
];

const DEPARTMENTS_PROJECTS = [
  'IT Operations',
  'GIS Team',
  'Marketing',
  'HR',
  'Operations',
  'Finance',
  'ForestTraceAI'
];

const OWNERS = [
  'IT Lead',
  'GIS Lead',
  'Marketing Lead',
  'HR Lead',
  'Finance Manager',
  'Admin'
];

const initialBudgets: Budget[] = [
  {
    id: 'BGT-001',
    name: 'AWS Operations Budget',
    type: 'Department',
    owner: 'IT Lead',
    departmentProject: 'IT Operations',
    period: 'May 2026',
    startDate: '2026-05-01',
    endDate: '2026-05-31',
    budgetAmount: 30000,
    spent: 28000,
    currency: 'GHS',
    status: 'Active',
    alertLevel: 80,
    notifyTargets: ['Budget Owner', 'Finance Manager'],
    categorySplits: [
      { category: 'Cloud Infrastructure', allocated: 20000, spent: 14000 },
      { category: 'Backup & Recovery', allocated: 5000, spent: 2400 },
      { category: 'Software Licensing', allocated: 5000, spent: 2000 }
    ],
    linkedExpenses: [],
    activityLog: [
      { time: '01 May 2026, 09:00 AM', user: 'Admin', action: 'Budget created' },
      { time: '01 May 2026, 11:30 AM', user: 'Finance Manager', action: 'Budget activated' }
    ]
  },
  {
    id: 'BGT-002',
    name: 'ForestTraceAI Field Budget',
    type: 'Project',
    owner: 'GIS Lead',
    departmentProject: 'GIS Team',
    period: 'Q2 2026',
    startDate: '2026-04-01',
    endDate: '2026-06-30',
    budgetAmount: 50000,
    spent: 52300,
    currency: 'GHS',
    status: 'Over Budget',
    alertLevel: 90,
    notifyTargets: ['Budget Owner', 'Finance Manager'],
    categorySplits: [
      { category: 'Field Allowances', allocated: 25000, spent: 28000 },
      { category: 'Transport & Fuel', allocated: 15000, spent: 16300 },
      { category: 'Equipment Rental', allocated: 10000, spent: 8000 }
    ],
    linkedExpenses: [],
    activityLog: [
      { time: '01 Apr 2026, 10:00 AM', user: 'GIS Lead', action: 'Budget created' },
      { time: '02 Apr 2026, 09:00 AM', user: 'Finance Manager', action: 'Budget activated' },
      { time: '12 May 2026, 04:15 PM', user: 'System Alert', action: 'Spending reached warning level (90%)' },
      { time: '17 May 2026, 03:00 PM', user: 'System Alert', action: 'Budget limit exceeded (Over Budget)' }
    ]
  },
  {
    id: 'BGT-003',
    name: 'Marketing Campaign Budget',
    type: 'Department',
    owner: 'Marketing Lead',
    departmentProject: 'Marketing',
    period: 'May 2026',
    startDate: '2026-05-01',
    endDate: '2026-05-31',
    budgetAmount: 20000,
    spent: 15000,
    currency: 'GHS',
    status: 'Active',
    alertLevel: 80,
    notifyTargets: ['Budget Owner'],
    categorySplits: [
      { category: 'Marketing', allocated: 8000, spent: 3500 },
      { category: 'Transport', allocated: 3000, spent: 1200 },
      { category: 'Software Tools', allocated: 4000, spent: 1800 },
      { category: 'Events', allocated: 5000, spent: 1000 }
    ],
    linkedExpenses: [],
    activityLog: [
      { time: '01 May 2026, 02:00 PM', user: 'Marketing Lead', action: 'Budget created' },
      { time: '01 May 2026, 04:30 PM', user: 'Finance Manager', action: 'Budget activated' }
    ]
  },
  {
    id: 'BGT-004',
    name: 'HR Recruiting Budget',
    type: 'Department',
    owner: 'HR Lead',
    departmentProject: 'HR',
    period: 'May 2026',
    startDate: '2026-05-01',
    endDate: '2026-05-31',
    budgetAmount: 10000,
    spent: 14200,
    currency: 'GHS',
    status: 'Over Budget',
    alertLevel: 80,
    notifyTargets: ['Budget Owner', 'Finance Manager'],
    categorySplits: [
      { category: 'HR Services', allocated: 5000, spent: 6200 },
      { category: 'Recruiting Fees', allocated: 5000, spent: 8000 }
    ],
    linkedExpenses: [],
    activityLog: [
      { time: '02 May 2026, 09:30 AM', user: 'HR Lead', action: 'Budget created' },
      { time: '02 May 2026, 11:00 AM', user: 'Finance Manager', action: 'Budget activated' },
      { time: '11 May 2026, 02:30 PM', user: 'System Alert', action: 'Spending reached warning level (80%)' },
      { time: '18 May 2026, 10:45 AM', user: 'System Alert', action: 'Budget limit exceeded (Over Budget)' }
    ]
  },
  {
    id: 'BGT-005',
    name: 'IT Infrastructure Upgrade',
    type: 'Department',
    owner: 'IT Lead',
    departmentProject: 'IT Operations',
    period: 'This Year',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    budgetAmount: 80000,
    spent: 0,
    currency: 'GHS',
    status: 'Draft',
    alertLevel: 80,
    notifyTargets: ['Budget Owner'],
    categorySplits: [
      { category: 'Cloud Infrastructure', allocated: 50000, spent: 0 },
      { category: 'Equipment Rental', allocated: 30000, spent: 0 }
    ],
    linkedExpenses: [],
    activityLog: [
      { time: '18 May 2026, 04:00 PM', user: 'IT Lead', action: 'Budget created (Draft)' }
    ]
  },
  {
    id: 'BGT-006',
    name: 'Operations Expansion Budget',
    type: 'Company-wide',
    owner: 'Admin',
    departmentProject: 'Operations',
    period: 'Q1 2026',
    startDate: '2026-01-01',
    endDate: '2026-03-31',
    budgetAmount: 60000,
    spent: 0,
    currency: 'GHS',
    status: 'Closed',
    alertLevel: 80,
    notifyTargets: ['Budget Owner', 'Finance Manager'],
    categorySplits: [
      { category: 'Transport', allocated: 20000, spent: 0 },
      { category: 'Office Supplies', allocated: 20000, spent: 0 },
      { category: 'Consulting', allocated: 20000, spent: 0 }
    ],
    linkedExpenses: [],
    activityLog: [
      { time: '01 Jan 2026, 08:30 AM', user: 'Admin', action: 'Budget created' },
      { time: '01 Jan 2026, 10:00 AM', user: 'Finance Manager', action: 'Budget activated' },
      { time: '31 Mar 2026, 05:00 PM', user: 'Finance Manager', action: 'Budget closed' }
    ]
  }
];

const fallbackExpenses: Expense[] = [
  {
    id: 'EXP-001',
    date: '2026-05-21',
    description: 'Social media ads',
    category: 'Marketing',
    submittedBy: 'Eva',
    departmentProject: 'Marketing',
    amount: 5000,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Card',
    receiptName: 'fb-ads-receipt.pdf',
    note: 'Facebook and Google campaign advertising costs.',
    linkedBudgetId: 'BGT-003',
    linkedBudsetName: 'Marketing Campaign Budget',
    activityLog: [
      { time: '21 May 2026, 09:00 AM', user: 'Eva', action: 'Expense submitted' },
      { time: '21 May 2026, 11:30 AM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-002',
    date: '2026-05-20',
    description: 'Video production',
    category: 'Marketing',
    submittedBy: 'Eva',
    departmentProject: 'Marketing',
    amount: 4500,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Bank Transfer',
    receiptName: 'video-invoice.pdf',
    note: 'Promo video shoot and editing services.',
    linkedBudgetId: 'BGT-003',
    linkedBudsetName: 'Marketing Campaign Budget',
    activityLog: [
      { time: '20 May 2026, 10:00 AM', user: 'Eva', action: 'Expense submitted' },
      { time: '20 May 2026, 02:00 PM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-003',
    date: '2026-05-19',
    description: 'Event printing',
    category: 'Marketing',
    submittedBy: 'Eva',
    departmentProject: 'Marketing',
    amount: 3000,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Card',
    receiptName: 'flyers-printing.png',
    note: 'Flyers and banner printing for the product launch.',
    linkedBudgetId: 'BGT-003',
    linkedBudsetName: 'Marketing Campaign Budget',
    activityLog: [
      { time: '19 May 2026, 11:00 AM', user: 'Eva', action: 'Expense submitted' },
      { time: '19 May 2026, 04:00 PM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-004',
    date: '2026-05-17',
    description: 'Field data collection',
    category: 'Project Cost',
    submittedBy: 'GIS Team',
    departmentProject: 'ForestTraceAI',
    amount: 2500,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Staff',
    paymentMethod: 'Cash',
    receiptName: 'field-allowances-sig.pdf',
    note: 'Per diem allowances and vehicle fueling for site visits.',
    linkedBudgetId: 'BGT-002',
    linkedBudsetName: 'ForestTraceAI Field Budget',
    activityLog: [
      { time: '17 May 2026, 08:30 AM', user: 'GIS Team', action: 'Expense submitted' },
      { time: '17 May 2026, 03:00 PM', user: 'Project Manager', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-005',
    date: '2026-05-20',
    description: 'Client meeting transport',
    category: 'Transport',
    submittedBy: 'Eva',
    departmentProject: 'Business Dev',
    amount: 180,
    currency: 'GHS',
    status: 'Pending',
    paidBy: 'Staff',
    paymentMethod: 'Mobile Money',
    receiptName: 'uber-receipt-4482.png',
    note: 'Uber ride to Ghana Shippers Authority office.',
    linkedBudgetId: 'BGT-003',
    linkedBudsetName: 'Marketing Campaign Budget',
    activityLog: [
      { time: '20 May 2026, 04:15 PM', user: 'Eva', action: 'Expense submitted' }
    ]
  },
  {
    id: 'EXP-006',
    date: '2026-05-14',
    description: 'Marketing consultancy',
    category: 'Marketing',
    submittedBy: 'Eva',
    departmentProject: 'Marketing',
    amount: 2500,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Bank Transfer',
    receiptName: 'consultancy-receipt.pdf',
    note: 'External expert strategy consulting fees.',
    linkedBudgetId: 'BGT-003',
    linkedBudsetName: 'Marketing Campaign Budget',
    activityLog: [
      { time: '14 May 2026, 09:30 AM', user: 'Eva', action: 'Expense submitted' },
      { time: '14 May 2026, 01:00 PM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-007',
    date: '2026-05-21',
    description: 'AWS hosting bill',
    category: 'Cloud Services',
    submittedBy: 'Ransford',
    departmentProject: 'IT Operations',
    amount: 24000,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Card',
    receiptName: 'aws-billing-may2026.pdf',
    note: 'Monthly recurring charges for application servers.',
    linkedBudgetId: 'BGT-001',
    linkedBudsetName: 'AWS Operations Budget',
    activityLog: [
      { time: '21 May 2026, 09:00 AM', user: 'Ransford', action: 'Expense submitted' },
      { time: '21 May 2026, 11:30 AM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-008',
    date: '2026-05-18',
    description: 'Office internet',
    category: 'Utilities',
    submittedBy: 'Admin',
    departmentProject: 'Operations',
    amount: 950,
    currency: 'GHS',
    status: 'Paid',
    paidBy: 'Company',
    paymentMethod: 'Bank Transfer',
    receiptName: 'telecom-invoice-utilities.pdf',
    note: 'Fibre broadband subscription payment for HQ.',
    linkedBudgetId: 'BGT-001',
    linkedBudsetName: 'AWS Operations Budget',
    activityLog: [
      { time: '18 May 2026, 10:00 AM', user: 'Admin', action: 'Expense submitted' },
      { time: '18 May 2026, 01:00 PM', user: 'Finance Lead', action: 'Expense approved' },
      { time: '19 May 2026, 09:30 AM', user: 'Accounts Clerk', action: 'Marked as Paid' }
    ]
  },
  {
    id: 'EXP-009',
    date: '2026-05-15',
    description: 'Cloud database cluster subscription',
    category: 'Cloud Services',
    submittedBy: 'Ransford',
    departmentProject: 'IT Operations',
    amount: 3050,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Card',
    receiptName: 'db-cluster-receipt.pdf',
    note: 'Cloud database cluster subscription billing.',
    linkedBudgetId: 'BGT-001',
    linkedBudsetName: 'AWS Operations Budget',
    activityLog: [
      { time: '15 May 2026, 10:00 AM', user: 'Ransford', action: 'Expense submitted' },
      { time: '15 May 2026, 03:00 PM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-011',
    date: '2026-05-12',
    description: 'Field surveying vehicle fuel',
    category: 'Transport',
    submittedBy: 'GIS Team',
    departmentProject: 'ForestTraceAI',
    amount: 16300,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Bank Transfer',
    receiptName: 'fuel-coupon-billing.pdf',
    note: 'Fuel supply coupons for project site trucks.',
    linkedBudgetId: 'BGT-002',
    linkedBudsetName: 'ForestTraceAI Field Budget',
    activityLog: [
      { time: '12 May 2026, 09:00 AM', user: 'GIS Team', action: 'Expense submitted' },
      { time: '12 May 2026, 02:00 PM', user: 'Project Manager', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-012',
    date: '2026-05-08',
    description: 'Deep forest satellite mapping contract',
    category: 'Project Cost',
    submittedBy: 'GIS Team',
    departmentProject: 'ForestTraceAI',
    amount: 33500,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Bank Transfer',
    receiptName: 'satellite-mapping-invoice.pdf',
    note: 'Payment to satellite provider for high-resolution images.',
    linkedBudgetId: 'BGT-002',
    linkedBudsetName: 'ForestTraceAI Field Budget',
    activityLog: [
      { time: '08 May 2026, 11:00 AM', user: 'GIS Team', action: 'Expense submitted' },
      { time: '08 May 2026, 04:00 PM', user: 'Project Manager', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-014',
    date: '2026-05-18',
    description: 'Engineering hiring agency retainer',
    category: 'Professional Fees',
    submittedBy: 'HR Team',
    departmentProject: 'HR Operations',
    amount: 8000,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Bank Transfer',
    receiptName: 'recruiter-invoice.pdf',
    note: 'Retainer fee for senior engineering talent acquisition.',
    linkedBudgetId: 'BGT-004',
    linkedBudsetName: 'HR Recruiting Budget',
    activityLog: [
      { time: '18 May 2026, 09:00 AM', user: 'HR Team', action: 'Expense submitted' },
      { time: '18 May 2026, 11:00 AM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  },
  {
    id: 'EXP-015',
    date: '2026-05-11',
    description: 'HR SaaS payroll integration setup',
    category: 'Software Subscription',
    submittedBy: 'HR Team',
    departmentProject: 'HR Operations',
    amount: 6200,
    currency: 'GHS',
    status: 'Approved',
    paidBy: 'Company',
    paymentMethod: 'Card',
    receiptName: 'saas-payroll-setup.pdf',
    note: 'Yearly subscription for remote contractor payroll software.',
    linkedBudgetId: 'BGT-004',
    linkedBudsetName: 'HR Recruiting Budget',
    activityLog: [
      { time: '11 May 2026, 10:00 AM', user: 'HR Team', action: 'Expense submitted' },
      { time: '11 May 2026, 01:30 PM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  }
];

// Helper to determine dynamic spent for specific splits
const getSplitSpent = (budgetId: string, splitCategory: string, budgetExpenses: Expense[]) => {
  const validExpenses = budgetExpenses.filter(e => e.status === 'Approved' || e.status === 'Paid');
  
  return validExpenses.filter(e => {
    const ec = e.category.toLowerCase();
    const sc = splitCategory.toLowerCase();
    
    // Direct match
    if (ec === sc) return true;
    
    // AWS Operations Budget (BGT-001) mapping
    if (budgetId === 'BGT-001') {
      if (splitCategory === 'Cloud Infrastructure' && ec === 'cloud services') return true;
      if (splitCategory === 'Software Licensing' && ec === 'software subscription') return true;
      if (splitCategory === 'Backup & Recovery' && ec === 'utilities') return true;
    }
    // ForestTraceAI Field Budget (BGT-002) mapping
    if (budgetId === 'BGT-002') {
      if (splitCategory === 'Field Allowances' && e.description.toLowerCase().includes('allowance')) return true;
      if (splitCategory === 'Transport & Fuel' && (ec === 'transport' || e.description.toLowerCase().includes('fuel'))) return true;
      if (splitCategory === 'Equipment Rental' && e.description.toLowerCase().includes('mapping')) return true;
    }
    // HR Recruiting Budget (BGT-004) mapping
    if (budgetId === 'BGT-004') {
      if (splitCategory === 'HR Services' && ec === 'software subscription') return true;
      if (splitCategory === 'Recruiting Fees' && ec === 'professional fees') return true;
    }
    
    return false;
  }).reduce((sum, e) => sum + e.amount, 0);
};

export function Budgets({ activeColorBg, activeColorText }: BudgetsProps) {
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'drafts' | 'over' | 'closed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Dropdown filters
  const [periodFilter, setPeriodFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');

  // Modals & Detail page state
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedBudgetId, setSelectedBudgetId] = useState<string | null>(null);
  const [activeRowMenuId, setActiveRowMenuId] = useState<string | null>(null);

  // Wizard state
  const [wizardStep, setWizardStep] = useState<number>(1);

  // New Budget Form State
  const [formName, setFormName] = useState('');
  const [formType, setFormType] = useState<BudgetType>('Department');
  const [formOwner, setFormOwner] = useState('');
  const [formDeptProject, setFormDeptProject] = useState('');
  
  const [formPeriod, setFormPeriod] = useState('Monthly');
  const [formStartDate, setFormStartDate] = useState('2026-05-01');
  const [formEndDate, setFormEndDate] = useState('2026-05-31');
  const [formCurrency] = useState('GHS');
  const [formAmount, setFormAmount] = useState('');

  const [formCategorySplits, setFormCategorySplits] = useState<{ category: string; amount: string }[]>([
    { category: '', amount: '' }
  ]);

  const [formAlertThreshold, setFormAlertThreshold] = useState('80');
  const [formNotifyOwner, setFormNotifyOwner] = useState(true);
  const [formNotifyFinance, setFormNotifyFinance] = useState(true);
  const [formNotes, setFormNotes] = useState('');

  // Selected Budget detail sub-tab state
  const [detailTab, setDetailTab] = useState<'overview' | 'categories' | 'expenses' | 'activity'>('overview');

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedBudgets = localStorage.getItem('bigdata_erp_budgets');
      if (storedBudgets) {
        try {
          setBudgets(JSON.parse(storedBudgets));
        } catch (e) {
          console.error(e);
        }
      }

      const storedExpenses = localStorage.getItem('bigdata_erp_expenses');
      if (storedExpenses) {
        try {
          setExpenses(JSON.parse(storedExpenses));
        } catch (e) {
          console.error(e);
        }
      } else {
        setExpenses(fallbackExpenses);
      }
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      localStorage.setItem('bigdata_erp_budgets', JSON.stringify(budgets));
    }
  }, [budgets, isLoaded]);

  // Toast Helper
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Dynamic spent & status aggregation
  const computedBudgets = budgets.map(b => {
    const budgetExpenses = expenses.filter(e => e.linkedBudgetId === b.id);
    
    // Sum only approved or paid expenses
    const dynamicSpent = budgetExpenses
      .filter(e => e.status === 'Approved' || e.status === 'Paid')
      .reduce((sum, e) => sum + e.amount, 0);

    const usagePercentage = b.budgetAmount > 0 ? (dynamicSpent / b.budgetAmount) * 100 : 0;

    let computedStatus = b.status;
    if (b.status !== 'Closed' && b.status !== 'Draft') {
      if (usagePercentage > 100) {
        computedStatus = 'Over Budget';
      } else if (usagePercentage >= b.alertLevel) {
        computedStatus = 'Near Limit';
      } else {
        computedStatus = 'Active';
      }
    }

    const dynamicCategorySplits = b.categorySplits.map(cat => {
      const splitSpent = getSplitSpent(b.id, cat.category, budgetExpenses);
      return {
        ...cat,
        spent: splitSpent
      };
    });

    const dynamicLinkedExpenses = budgetExpenses.map(e => ({
      id: e.id,
      description: e.description,
      amount: e.amount,
      date: e.date,
      status: e.status
    }));

    return {
      ...b,
      spent: dynamicSpent,
      status: computedStatus,
      categorySplits: dynamicCategorySplits,
      linkedExpenses: dynamicLinkedExpenses
    };
  });

  const selectedBudget = computedBudgets.find(b => b.id === selectedBudgetId);

  // Dropdown helper options
  const typeOptions: ComboOption[] = [
    { value: 'Department', label: 'Department' },
    { value: 'Project', label: 'Project' },
    { value: 'Company-wide', label: 'Company-wide' }
  ];

  const ownerOptions: ComboOption[] = OWNERS.map(o => ({ value: o, label: o }));
  const deptOptions: ComboOption[] = DEPARTMENTS_PROJECTS.map(d => ({ value: d, label: d }));
  const categoryOptions: ComboOption[] = BUDGET_CATEGORIES.map(c => ({ value: c, label: c }));

  const periodOptions: ComboOption[] = [
    { value: 'Monthly', label: 'Monthly' },
    { value: 'Quarterly', label: 'Quarterly' },
    { value: 'Yearly', label: 'Yearly' },
    { value: 'Custom', label: 'Custom' }
  ];

  const alertOptions: ComboOption[] = [
    { value: '70', label: '70% Limit Warning' },
    { value: '80', label: '80% Limit Warning' },
    { value: '90', label: '90% Limit Warning' },
    { value: '100', label: '100% Limit Warning' }
  ];

  // Allocation calculations for Step 3
  const totalBudgetVal = parseFloat(formAmount) || 0;
  const totalAllocatedVal = formCategorySplits.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
  const remainingAllocatedVal = totalBudgetVal - totalAllocatedVal;

  const handleAddFormCategory = () => {
    setFormCategorySplits([...formCategorySplits, { category: '', amount: '' }]);
  };

  const handleRemoveFormCategory = (idx: number) => {
    setFormCategorySplits(formCategorySplits.filter((_, i) => i !== idx));
  };

  const handleUpdateFormCategory = (idx: number, field: 'category' | 'amount', val: string) => {
    const updated = [...formCategorySplits];
    updated[idx] = { ...updated[idx], [field]: val };
    setFormCategorySplits(updated);
  };

  const handleOpenNewBudgetModal = () => {
    setWizardStep(1);
    setFormName('');
    setFormType('Department');
    setFormOwner('');
    setFormDeptProject('');
    setFormPeriod('Monthly');
    setFormStartDate('2026-05-01');
    setFormEndDate('2026-05-31');
    setFormAmount('');
    setFormCategorySplits([{ category: '', amount: '' }]);
    setFormAlertThreshold('80');
    setFormNotifyOwner(true);
    setFormNotifyFinance(true);
    setFormNotes('');
    setIsNewModalOpen(true);
  };

  const handleSaveBudget = (status: 'Draft' | 'Active') => {
    if (!formName || !formAmount) return;

    const nextId = `BGT-00${budgets.length + 1}`;
    const periodString = formPeriod === 'Custom' 
      ? `${formStartDate} to ${formEndDate}`
      : formPeriod === 'Monthly' 
      ? 'May 2026' 
      : formPeriod === 'Quarterly' 
      ? 'Q2 2026' 
      : '2026';

    const notify: string[] = [];
    if (formNotifyOwner) notify.push('Budget Owner');
    if (formNotifyFinance) notify.push('Finance Manager');

    const newRecord: Budget = {
      id: nextId,
      name: formName,
      type: formType,
      owner: formOwner || 'Unassigned',
      departmentProject: formDeptProject || 'Unassigned',
      period: periodString,
      startDate: formStartDate,
      endDate: formEndDate,
      budgetAmount: parseFloat(formAmount) || 0,
      spent: 0,
      currency: 'GHS',
      status: status,
      alertLevel: parseInt(formAlertThreshold, 10) || 80,
      notifyTargets: notify,
      categorySplits: formCategorySplits
        .filter(c => c.category && c.amount)
        .map(c => ({
          category: c.category,
          allocated: parseFloat(c.amount) || 0,
          spent: 0
        })),
      linkedExpenses: [],
      activityLog: [
        { 
          time: '21 May 2026, 04:00 PM', 
          user: 'Current User', 
          action: status === 'Active' ? 'Budget created & activated' : 'Budget created as Draft' 
        }
      ],
      notes: formNotes || undefined
    };

    setBudgets([newRecord, ...budgets]);
    setIsNewModalOpen(false);
    showToast(`Budget ${status === 'Active' ? 'activated' : 'saved as draft'}`);
  };

  const executeCloseBudget = (id: string) => {
    setBudgets(prev => prev.map(b => b.id === id ? {
      ...b,
      status: 'Closed',
      activityLog: [...b.activityLog, { time: '21 May 2026, 04:05 PM', user: 'Finance Manager', action: 'Budget closed manually' }]
    } : b));
    setActiveRowMenuId(null);
    showToast('Budget closed successfully');
  };

  const executeDeleteBudget = (id: string) => {
    if (confirm(`Are you sure you want to delete budget ${id}?`)) {
      setBudgets(prev => prev.filter(b => b.id !== id));
      setActiveRowMenuId(null);
      showToast('Budget deleted successfully');
    }
  };

  // Dynamic filter logic
  const filteredBudgets = computedBudgets.filter(b => {
    // 1. Tab Status Filter
    if (activeTab === 'active' && b.status !== 'Active' && b.status !== 'Near Limit') return false;
    if (activeTab === 'drafts' && b.status !== 'Draft') return false;
    if (activeTab === 'over' && b.status !== 'Over Budget') return false;
    if (activeTab === 'closed' && b.status !== 'Closed') return false;

    // 2. Dropdown Status Filter
    if (statusFilter !== 'All' && b.status.toLowerCase() !== statusFilter.toLowerCase()) return false;

    // 3. Dropdown Period Filter
    if (periodFilter !== 'All') {
      if (periodFilter === 'This Year' && !b.period.includes('2026')) return false;
      if (periodFilter === 'May 2026' && !b.period.includes('May 2026')) return false;
      if (periodFilter === 'Q2 2026' && !b.period.includes('Q2 2026')) return false;
    }

    // 4. Dropdown Type Filter
    if (typeFilter !== 'All' && b.type.toLowerCase() !== typeFilter.toLowerCase()) return false;

    // 5. Dropdown Dept Filter
    if (deptFilter !== 'All' && b.departmentProject !== deptFilter) return false;

    // 6. Search Bar query Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = b.name.toLowerCase().includes(q);
      const matchOwner = b.owner.toLowerCase().includes(q);
      const matchDept = b.departmentProject.toLowerCase().includes(q);
      const matchType = b.type.toLowerCase().includes(q);
      if (!matchName && !matchOwner && !matchDept && !matchType) return false;
    }

    return true;
  });

  // KPI Calculations (aggregated dynamically)
  const computedTotalBudget = computedBudgets.reduce((sum, b) => sum + b.budgetAmount, 0);
  const computedAmountSpent = computedBudgets.reduce((sum, b) => sum + b.spent, 0);
  const computedRemaining = computedTotalBudget - computedAmountSpent;
  const computedOverBudgetCount = computedBudgets.filter(b => b.status === 'Over Budget').length;

  const getStatusBadge = (status: BudgetStatus) => {
    switch (status) {
      case 'Active':
        return 'bg-blue-50 text-blue-700 ring-blue-600/20';
      case 'Draft':
        return 'bg-slate-100 text-slate-600 ring-slate-600/10';
      case 'Near Limit':
        return 'bg-amber-50 text-amber-700 ring-amber-600/20';
      case 'Over Budget':
        return 'bg-rose-50 text-rose-700 ring-rose-600/20';
      case 'Closed':
        return 'bg-slate-200 text-slate-700 ring-slate-700/20';
      default:
        return 'bg-slate-50 text-slate-700 ring-slate-600/10';
    }
  };

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#F8FAFC]">
      {selectedBudget ? (
        /* ── DETAIL DRAWER/VIEW ── */
        <div className="flex h-full flex-col overflow-hidden bg-white">
          {/* Detail Header */}
          <div className="flex-shrink-0 border-b border-slate-200 px-8 py-5 flex items-center justify-between bg-gradient-to-r from-slate-50 to-white">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedBudgetId(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all shadow-sm"
              >
                <ArrowLeft size={16} />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Budget Plan</span>
                  <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${getStatusBadge(selectedBudget.status)}`}>
                    {selectedBudget.status}
                  </span>
                </div>
                <h1 className="text-xl font-black text-slate-800 tracking-tight mt-0.5">{selectedBudget.name}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                <Download size={13} strokeWidth={2.5} /> Export Report
              </button>
              {selectedBudget.status !== 'Closed' && (
                <button
                  onClick={() => executeCloseBudget(selectedBudget.id)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-[12px] font-bold text-slate-700 hover:bg-slate-100 transition-all shadow-sm"
                >
                  <XCircle size={13} strokeWidth={2.5} /> Close Budget
                </button>
              )}
            </div>
          </div>

          {/* Detail Sub-Tabs */}
          <div className="flex-shrink-0 border-b border-slate-200 bg-white px-8">
            <div className="flex gap-6">
              {([
                { id: 'overview', label: 'Overview', icon: <FileText size={14} /> },
                { id: 'categories', label: 'Categories Split', icon: <Tag size={14} /> },
                { id: 'expenses', label: `Linked Expenses (${selectedBudget.linkedExpenses.length})`, icon: <DollarSign size={14} /> },
                { id: 'activity', label: 'Activity History', icon: <FileClock size={14} /> }
              ] as const).map(t => (
                <button
                  key={t.id}
                  onClick={() => setDetailTab(t.id)}
                  className={`relative flex items-center gap-2 pb-3.5 pt-4 text-xs font-bold transition-all ${
                    detailTab === t.id ? `${activeColorText} border-b-2 border-current` : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Detail Body */}
          <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
            <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6">
              
              {/* Left Side Details Content */}
              <div className="col-span-2 flex flex-col gap-6">
                
                {/* 1. Overview Section */}
                {detailTab === 'overview' && (
                  <div className="flex flex-col gap-6">
                    {/* Overspent Warning Banner */}
                    {selectedBudget.status === 'Over Budget' && (
                      <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5 shadow-sm flex flex-col gap-3">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-600 mt-0.5">
                            <AlertCircle size={18} strokeWidth={2.5} />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-rose-800">Over Budget Warning</h4>
                            <p className="text-xs text-rose-700 mt-0.5 leading-relaxed">
                              This budget is over by <span className="font-extrabold">GHS {(selectedBudget.spent - selectedBudget.budgetAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>. You have spent <span className="font-extrabold">{Math.round((selectedBudget.spent / selectedBudget.budgetAmount) * 100)}%</span> of the approved budget.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 pl-12">
                          <button
                            onClick={() => setDetailTab('expenses')}
                            className="rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm hover:bg-rose-700 transition-all"
                          >
                            View Expenses
                          </button>
                          <button
                            onClick={() => showToast('Budget increase request submitted to Finance Lead')}
                            className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-[11px] font-bold text-rose-700 hover:bg-rose-50 transition-all shadow-sm"
                          >
                            Request Budget Increase
                          </button>
                          <button
                              onClick={() => executeCloseBudget(selectedBudget.id)}
                              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
                            >
                              Close Budget
                            </button>
                        </div>
                      </div>
                    )}

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-6">
                      <div>
                        <h3 className="text-sm font-bold text-slate-800">Budget Details</h3>
                        <p className="text-[11px] text-slate-400 font-medium">Core planning properties and spending speed</p>
                      </div>

                      <div className="grid grid-cols-2 gap-y-5 gap-x-4 border-t border-slate-100 pt-5">
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Budget ID</div>
                          <div className="mt-1.5 text-sm font-semibold text-slate-800">{selectedBudget.id}</div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Budget Type</div>
                          <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                            <Briefcase size={13} className="text-slate-400" />
                            {selectedBudget.type}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Owner / Coordinator</div>
                          <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                            <User size={13} className="text-slate-400" />
                            {selectedBudget.owner}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Department / Project</div>
                          <div className="mt-1.5 text-sm font-semibold text-slate-800">{selectedBudget.departmentProject}</div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Timeline Period</div>
                          <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                            <CalendarIcon size={13} className="text-slate-400" />
                            {selectedBudget.period}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Alert Level</div>
                          <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5 text-amber-600 font-bold">
                            <Percent size={13} />
                            {selectedBudget.alertLevel}% limit warning
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-5">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          <span>Spending Progress</span>
                          <span className={selectedBudget.spent > selectedBudget.budgetAmount ? 'text-rose-600 font-black' : 'text-slate-700 font-black'}>
                            {Math.round((selectedBudget.spent / selectedBudget.budgetAmount) * 100 || 0)}%
                          </span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex border border-slate-200/50">
                          <div
                            className={`h-full transition-all ${
                              selectedBudget.status === 'Over Budget' ? 'bg-rose-500' :
                              selectedBudget.status === 'Near Limit' ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${Math.min((selectedBudget.spent / selectedBudget.budgetAmount) * 100, 100) || 0}%` }}
                          />
                        </div>
                        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                          <span>Spent: GHS {selectedBudget.spent.toLocaleString()}</span>
                          <span>Limit: GHS {selectedBudget.budgetAmount.toLocaleString()}</span>
                        </div>
                      </div>

                      {selectedBudget.notes && (
                        <div className="border-t border-slate-100 pt-5">
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description Notes</div>
                          <div className="mt-1.5 text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3.5 leading-relaxed font-medium">
                            {selectedBudget.notes}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. Categories Breakdown Split */}
                {detailTab === 'categories' && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Categories Allocation</h3>
                      <p className="text-[11px] text-slate-400 font-medium">Breakdown of the budget allocated by spending areas</p>
                    </div>

                    <div className="divide-y divide-slate-100 border-t border-slate-100">
                      {selectedBudget.categorySplits.map((cat, idx) => {
                        const usageRatio = cat.allocated ? (cat.spent / cat.allocated) * 100 : 0;
                        const isOver = cat.spent > cat.allocated;
                        return (
                          <div key={idx} className="py-4 flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-700">{cat.category}</span>
                              <span className={`text-xs font-semibold ${isOver ? 'text-rose-600 font-bold' : 'text-slate-500 font-medium'}`}>
                                GHS {cat.spent.toLocaleString()} / GHS {cat.allocated.toLocaleString()} spent
                              </span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden flex border border-slate-100">
                              <div
                                className={`h-full transition-all ${isOver ? 'bg-rose-500' : usageRatio >= selectedBudget.alertLevel ? 'bg-amber-500' : 'bg-blue-500'}`}
                                style={{ width: `${Math.min(usageRatio, 100)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                      {selectedBudget.categorySplits.length === 0 && (
                        <div className="py-8 text-center text-xs text-slate-400 font-medium">No category splits created for this budget.</div>
                      )}
                    </div>
                  </div>
                )}

                {/* 3. Linked Expenses */}
                {detailTab === 'expenses' && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Linked Expense Vouchers</h3>
                      <p className="text-[11px] text-slate-400 font-medium">Approved expenditures charged against this budget allocation</p>
                    </div>

                    <div className="overflow-hidden border border-slate-200 rounded-xl">
                      <table className="w-full text-left text-xs whitespace-nowrap">
                        <thead className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 border-b border-slate-200">
                          <tr>
                            <th className="px-4 py-3">Expense ID</th>
                            <th className="px-4 py-3">Description</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3 text-right">Amount</th>
                            <th className="px-4 py-3 text-center">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-700">
                          {selectedBudget.linkedExpenses.map((exp, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50 font-medium">
                              <td className="px-4 py-3 font-bold text-blue-600">{exp.id}</td>
                              <td className="px-4 py-3 max-w-[200px] truncate">{exp.description}</td>
                              <td className="px-4 py-3 text-slate-400">{exp.date}</td>
                              <td className="px-4 py-3 text-right font-black text-slate-900">GHS {exp.amount.toLocaleString()}</td>
                              <td className="px-4 py-3 text-center">
                                <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ring-1 ring-inset ${
                                  exp.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' :
                                  exp.status === 'Paid' ? 'bg-blue-50 text-blue-700 ring-blue-600/20' :
                                  exp.status === 'Pending' ? 'bg-amber-50 text-amber-700 ring-amber-600/20' :
                                  'bg-rose-50 text-rose-700 ring-rose-600/20'
                                }`}>
                                  {exp.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                          {selectedBudget.linkedExpenses.length === 0 && (
                            <tr>
                              <td colSpan={5} className="px-4 py-8 text-center text-xs text-slate-400 font-semibold">No expenses linked to this budget yet.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 4. Activity Logs */}
                {detailTab === 'activity' && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Budget Audit Trail</h3>
                      <p className="text-[11px] text-slate-400 font-medium">Historic log and lifecycle state transitions</p>
                    </div>

                    <div className="flex flex-col gap-5 border-l-2 border-slate-100 pl-4 ml-2 mt-2">
                      {selectedBudget.activityLog.map((log, idx) => (
                        <div key={idx} className="relative">
                          <span className="absolute -left-[23px] top-1 flex h-2 w-2 items-center justify-center rounded-full bg-blue-500 ring-4 ring-white" />
                          <div className="text-xs font-bold text-slate-800">{log.action}</div>
                          <div className="text-[10px] font-medium text-slate-400 mt-0.5">By {log.user} • {log.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Side Info Card */}
              <div className="flex flex-col gap-6">
                
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-4 text-center">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Variance Status</div>
                  
                  <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full shadow-inner ${
                    selectedBudget.status === 'Over Budget' ? 'bg-rose-50 text-rose-600' :
                    selectedBudget.status === 'Near Limit' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {selectedBudget.status === 'Over Budget' ? (
                      <AlertCircle size={28} strokeWidth={2.2} />
                    ) : (
                      <CheckCircle size={28} strokeWidth={2.2} />
                    )}
                  </div>

                  <div className="text-2xl font-black text-slate-800 tracking-tight">
                    GHS {(selectedBudget.budgetAmount - selectedBudget.spent).toLocaleString()}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-[-6px]">Remaining Balance</div>
                  
                  <div className="border-t border-slate-100 pt-4 flex flex-col gap-2.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">Total Spent</span>
                      <span className="text-slate-800 font-bold">GHS {selectedBudget.spent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">Total Budget</span>
                      <span className="text-slate-800 font-bold">GHS {selectedBudget.budgetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-3">
                  <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Alert Notifications</h4>
                  <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                    When this budget matches or passes the warning threshold of **{selectedBudget.alertLevel}%**, automatic notifications are sent to:
                  </p>
                  <div className="flex flex-col gap-1.5 mt-1">
                    {selectedBudget.notifyTargets.map((t, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-50 rounded-lg p-2 border border-slate-100">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                        {t}
                      </div>
                    ))}
                    {selectedBudget.notifyTargets.length === 0 && (
                      <div className="text-xs font-bold text-slate-400 italic">No alert notifications configured.</div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      ) : (
        /* ── MAIN DASHBOARD INTERFACE ── */
        <div className="flex h-full flex-col overflow-hidden">
          
          {/* Header Actions */}
          <div className="flex-shrink-0 border-b border-slate-200 bg-white px-8 py-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">Budgets</h1>
                <p className="mt-1 text-sm text-slate-500 max-w-2xl">
                  Create and monitor spending plans for departments, projects, and business activities.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button 
                  onClick={() => alert('Importing budgets data...')}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
                >
                  <Upload size={13} strokeWidth={2.5} /> Import Budget
                </button>
                <button 
                  onClick={() => alert('Exporting budget list spreadsheet...')}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
                >
                  <Download size={13} strokeWidth={2.5} /> Export
                </button>
                <button
                  onClick={handleOpenNewBudgetModal}
                  className={`flex items-center gap-2 rounded-xl ${activeColorBg} px-4 py-2.5 text-[13px] font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
                >
                  <Plus size={14} strokeWidth={2.5} /> New Budget
                </button>
              </div>
            </div>

            {/* 4 Summary Cards */}
            <div className="mt-6 grid grid-cols-4 gap-5">
              <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Budget</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <TrendingUp size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">
                  GHS {computedTotalBudget.toLocaleString()}
                </div>
                <div className="mt-2 text-[11px] font-medium text-slate-400">
                  Aggregate planned allocation
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Amount Spent</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <DollarSign size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">
                  GHS {computedAmountSpent.toLocaleString()}
                </div>
                <div className="mt-2 text-[11px] font-medium text-slate-400">
                  Total actual expenditures
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Remaining</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <CheckCircle size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">
                  GHS {computedRemaining.toLocaleString()}
                </div>
                <div className="mt-2 text-[11px] font-medium text-emerald-600">
                  Unspent balance budget buffer
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 to-rose-100/50 p-5 transition-all hover:border-rose-300 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-rose-700/85 uppercase tracking-wider">Over Budget</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200 text-rose-700">
                    <AlertCircle size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="mt-4 text-2xl font-black tracking-tight text-rose-700">
                  {computedOverBudgetCount} budgets
                </div>
                <div className="mt-2 text-[11px] font-bold text-rose-600">
                  Passed approved amounts
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="mt-6 flex items-center gap-6 border-b border-slate-200/60">
              {([
                { id: 'all', label: 'All Budgets' },
                { id: 'active', label: 'Active' },
                { id: 'drafts', label: 'Drafts' },
                { id: 'over', label: 'Over Budget' },
                { id: 'closed', label: 'Closed' }
              ] as const).map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setStatusFilter('All');
                  }}
                  className={`relative pb-3 text-sm font-medium transition-all ${
                    activeTab === tab.id ? activeColorText : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className={`absolute bottom-[-1px] left-0 right-0 h-[2px] rounded-t-full ${activeColorBg}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Table and Filters Section */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              
              {/* Filters header bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
                <div className="relative w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search budget, department, project, or owner..."
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-4 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#0D8BFF] focus:bg-white focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]"
                  />
                </div>
                <div className="flex items-center gap-2.5">
                  
                  {/* Period Filter */}
                  <div className="relative">
                    <select
                      value={periodFilter}
                      onChange={(e) => setPeriodFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="All">Period: This Year</option>
                      <option value="May 2026">May 2026</option>
                      <option value="Q2 2026">Q2 2026</option>
                      <option value="All Time">All</option>
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Type Filter */}
                  <div className="relative">
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="All">Type: All</option>
                      <option value="Department">Department</option>
                      <option value="Project">Project</option>
                      <option value="Company-wide">Company-wide</option>
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Status Filter */}
                  <div className="relative">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="All">Status: All</option>
                      <option value="Draft">Draft</option>
                      <option value="Active">Active</option>
                      <option value="Near Limit">Near Limit</option>
                      <option value="Over Budget">Over Budget</option>
                      <option value="Closed">Closed</option>
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Department Filter */}
                  <div className="relative">
                    <select
                      value={deptFilter}
                      onChange={(e) => setDeptFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="All">Department: All</option>
                      {DEPARTMENTS_PROJECTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="border-b border-slate-200 bg-slate-50/80">
                    <tr>
                      <th className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Budget Name</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-right">Budget Amount</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-right">Spent</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-right">Remaining</th>
                      <th className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Usage</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Status</th>
                      <th className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBudgets.map((b) => {
                      const badgeClass = getStatusBadge(b.status);
                      const remAmt = b.budgetAmount - b.spent;
                      const usagePercentage = b.budgetAmount > 0 ? (b.spent / b.budgetAmount) * 100 : 0;
                      return (
                        <tr
                          key={b.id}
                          onClick={() => { setSelectedBudgetId(b.id); setDetailTab('overview'); }}
                          className="hover:bg-slate-50/70 transition-colors group cursor-pointer"
                        >
                          <td className="px-6 py-4">
                            <div>
                              <div className="text-[13px] font-bold text-slate-900">{b.name}</div>
                              <div className="text-[10px] text-slate-400 font-semibold">{b.id} • {b.owner} • {b.period}</div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-right text-[13px] font-black text-slate-900">
                            GHS {b.budgetAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-4 py-4 text-right text-[13px] font-black text-slate-600">
                            GHS {b.spent.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className={`px-4 py-4 text-right text-[13px] font-black ${remAmt < 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                            {remAmt < 0 ? '-' : ''}GHS {Math.abs(remAmt).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col gap-1 w-32">
                              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                                <span>{Math.round(usagePercentage)}%</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden flex border border-slate-200/30">
                                <div
                                  className={`h-full transition-all ${
                                    b.status === 'Over Budget' ? 'bg-rose-500' :
                                    b.status === 'Near Limit' ? 'bg-amber-500' : 'bg-emerald-500'
                                  }`}
                                  style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${badgeClass}`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center relative" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => setActiveRowMenuId(activeRowMenuId === b.id ? null : b.id)}
                              className="text-slate-400 hover:text-blue-600 transition-colors p-1 rounded-md hover:bg-slate-100"
                            >
                              <MoreHorizontal size={16} />
                            </button>

                            {/* Dropdown Action Menu */}
                            {activeRowMenuId === b.id && (
                              <div className="absolute right-6 top-10 z-30 w-44 rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl shadow-slate-200/80 text-left">
                                <button
                                  onClick={() => { setSelectedBudgetId(b.id); setDetailTab('overview'); setActiveRowMenuId(null); }}
                                  className="flex w-full items-center px-4 py-2 text-[12px] font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                  View Details
                                </button>
                                <button
                                  onClick={() => { alert(`Edit budget: ${b.id}`); setActiveRowMenuId(null); }}
                                  className="flex w-full items-center px-4 py-2 text-[12px] font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                  Edit Budget
                                </button>
                                {b.status !== 'Closed' && (
                                  <button
                                    onClick={() => executeCloseBudget(b.id)}
                                    className="flex w-full items-center px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 border-t border-slate-100"
                                  >
                                    Close Budget
                                  </button>
                                )}
                                <button
                                  onClick={() => executeDeleteBudget(b.id)}
                                  className="flex w-full items-center px-4 py-2 text-[12px] font-bold text-rose-600 hover:bg-rose-50"
                                >
                                  Delete Budget
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}

                    {filteredBudgets.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-6 py-16">
                          <div className="flex flex-col items-center justify-center text-slate-400">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                              <FileText size={26} className="text-slate-300" strokeWidth={1.5} />
                            </div>
                            <p className="mt-3 text-[13px] font-bold text-slate-500">No budgets created yet</p>
                            <p className="mt-1 text-[11px] text-slate-400">Create a budget to plan spending and track actual expenses against approved limits.</p>
                            <button
                              onClick={handleOpenNewBudgetModal}
                              className={`mt-4 rounded-xl ${activeColorBg} px-4 py-2 text-[12px] font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
                            >
                              Create Budget
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4">
                <span className="text-[12px] font-medium text-slate-500">
                  Showing 1 to {filteredBudgets.length} of {filteredBudgets.length} budgets
                </span>
                <div className="flex gap-1.5">
                  <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50" disabled>Previous</button>
                  <button className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-[12px] font-bold text-blue-700">1</button>
                  <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50" disabled>Next</button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ── NEW BUDGET WIZARD MODAL ── */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 backdrop-blur-[8px] p-4">
          <div className="w-full max-w-xl rounded-[24px] border border-slate-200 bg-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95">
            
            {/* Modal Header with wizard indicator */}
            <div className="flex items-start justify-between border-b border-slate-200 bg-gradient-to-br from-blue-50/50 to-white px-6 py-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md shadow-blue-500/20 text-white font-bold text-md">
                  {wizardStep}/5
                </div>
                <div>
                  <h2 className="text-[17px] font-black tracking-tight text-slate-900">
                    {wizardStep === 1 && 'Step 1: Budget Details'}
                    {wizardStep === 2 && 'Step 2: Period & Amount'}
                    {wizardStep === 3 && 'Step 3: Budget Categories'}
                    {wizardStep === 4 && 'Step 4: Alerts'}
                    {wizardStep === 5 && 'Step 5: Review Budget'}
                  </h2>
                  <p className="mt-0.5 text-[12px] font-medium text-slate-500">
                    {wizardStep === 1 && 'Set basic details, type and owners'}
                    {wizardStep === 2 && 'Define period, dates and total amounts'}
                    {wizardStep === 3 && 'Split total budget among departments or spending items'}
                    {wizardStep === 4 && 'Set up automated limits warning thresholds'}
                    {wizardStep === 5 && 'Confirm all budget allocations and details'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsNewModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              
              {/* STEP 1: Details */}
              {wizardStep === 1 && (
                <div className="flex flex-col gap-4">
                  <FormInput
                    label="Budget Name"
                    value={formName}
                    onChange={setFormName}
                    placeholder="e.g. Marketing Campaign Budget"
                    required
                  />

                  <ComboSelect
                    label="Budget Type"
                    value={formType}
                    onChange={(v) => setFormType(v as BudgetType)}
                    options={typeOptions}
                    placeholder="Select budget type"
                    required
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <ComboSelect
                      label="Owner / Responsible Lead"
                      value={formOwner}
                      onChange={setFormOwner}
                      options={ownerOptions}
                      placeholder="Select budget owner"
                      required
                    />

                    <ComboSelect
                      label="Department / Project"
                      value={formDeptProject}
                      onChange={setFormDeptProject}
                      options={deptOptions}
                      placeholder="Select department/project"
                      required
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Period & Amount */}
              {wizardStep === 2 && (
                <div className="flex flex-col gap-4">
                  <ComboSelect
                    label="Budget Period"
                    value={formPeriod}
                    onChange={setFormPeriod}
                    options={periodOptions}
                    placeholder="Select budget period"
                    required
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormInput
                      label="Start Date"
                      value={formStartDate}
                      onChange={setFormStartDate}
                      type="date"
                      activeColorText={activeColorText}
                      required
                    />

                    <FormInput
                      label="End Date"
                      value={formEndDate}
                      onChange={setFormEndDate}
                      type="date"
                      activeColorText={activeColorText}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5 col-span-1">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Currency</label>
                      <input
                        type="text"
                        value={formCurrency}
                        disabled
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[13px] font-bold text-slate-500 cursor-not-allowed outline-none"
                      />
                    </div>

                    <div className="col-span-2">
                      <FormInput
                        label="Budget Amount"
                        value={formAmount}
                        onChange={setFormAmount}
                        placeholder="20,000.00"
                        prefix="GHS"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Categories */}
              {wizardStep === 3 && (
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-4">
                    <div>
                      <div>Total Budget Amount: <span className="text-slate-800 font-extrabold">GHS {totalBudgetVal.toLocaleString()}</span></div>
                      <div className="mt-1 text-[11px] text-slate-400">Allocated Split: GHS {totalAllocatedVal.toLocaleString()}</div>
                    </div>
                    <div>
                      {remainingAllocatedVal === 0 ? (
                        <span className="text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg ring-1 ring-emerald-500/20">Fully Split</span>
                      ) : remainingAllocatedVal > 0 ? (
                        <span className="text-amber-600 font-bold bg-amber-50 px-2.5 py-1 rounded-lg ring-1 ring-amber-500/20">
                          GHS {remainingAllocatedVal.toLocaleString()} Left
                        </span>
                      ) : (
                        <span className="text-rose-600 font-bold bg-rose-50 px-2.5 py-1 rounded-lg ring-1 ring-rose-500/20">
                          Over Allocated: GHS {Math.abs(remainingAllocatedVal).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mt-2">Split Budget Categories</div>
                  <div className="flex flex-col gap-3">
                    {formCategorySplits.map((item, idx) => (
                      <div key={idx} className="flex items-end gap-3 bg-slate-50/50 p-3 rounded-xl border border-slate-200">
                        <div className="flex-1">
                          <ComboSelect
                            label="Category"
                            value={item.category}
                            onChange={(val) => handleUpdateFormCategory(idx, 'category', val)}
                            options={categoryOptions}
                            placeholder="Select Category"
                          />
                        </div>
                        <div className="w-40">
                          <FormInput
                            label="Amount"
                            value={item.amount}
                            onChange={(val) => handleUpdateFormCategory(idx, 'amount', val)}
                            placeholder="0.00"
                            prefix="GHS"
                          />
                        </div>
                        {formCategorySplits.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveFormCategory(idx)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-rose-500 hover:bg-rose-50 hover:border-rose-200 shadow-sm transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleAddFormCategory}
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-white py-3 text-[12px] font-bold text-slate-500 hover:border-blue-500 hover:text-blue-600 transition-all cursor-pointer"
                  >
                    <Plus size={14} /> Add Category Split
                  </button>
                </div>
              )}

              {/* STEP 4: Alerts */}
              {wizardStep === 4 && (
                <div className="flex flex-col gap-5">
                  <ComboSelect
                    label="Alert Me When Spending Reaches"
                    value={formAlertThreshold}
                    onChange={setFormAlertThreshold}
                    options={alertOptions}
                    placeholder="Select threshold percentage"
                    required
                  />

                  <div className="flex flex-col gap-2 mt-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Notify Recipients</label>
                    <div className="flex flex-col gap-2 bg-slate-50 border border-slate-100 rounded-xl p-4">
                      <label className="flex items-center gap-3 text-xs font-bold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formNotifyOwner}
                          onChange={(e) => setFormNotifyOwner(e.target.checked)}
                          className="h-4 w-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                        />
                        <span>Budget Owner / Responsible Person</span>
                      </label>

                      <label className="flex items-center gap-3 text-xs font-bold text-slate-700 cursor-pointer border-t border-slate-200/60 pt-2 mt-1">
                        <input
                          type="checkbox"
                          checked={formNotifyFinance}
                          onChange={(e) => setFormNotifyFinance(e.target.checked)}
                          className="h-4 w-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                        />
                        <span>Finance Manager / Accounting Coordinator</span>
                      </label>
                    </div>
                  </div>

                  <FormTextarea
                    label="Notes / Comments"
                    value={formNotes}
                    onChange={setFormNotes}
                    placeholder="Optional description/notes for the budget setup justification..."
                    rows={3}
                  />
                </div>
              )}

              {/* STEP 5: Review */}
              {wizardStep === 5 && (
                <div className="flex flex-col gap-5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col gap-4">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">Plan Details</h3>
                    <div className="grid grid-cols-2 gap-y-4 text-xs font-semibold">
                      <div>
                        <span className="text-slate-400 block uppercase text-[10px] tracking-widest font-bold">Budget Name</span>
                        <span className="text-slate-800 font-bold mt-1 block">{formName}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase text-[10px] tracking-widest font-bold">Budget Type</span>
                        <span className="text-slate-800 mt-1 block">{formType}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase text-[10px] tracking-widest font-bold">Period / Dates</span>
                        <span className="text-slate-800 mt-1 block">May 2026 ({formStartDate} to {formEndDate})</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase text-[10px] tracking-widest font-bold">Total Budget Amount</span>
                        <span className="text-slate-800 font-black text-sm text-blue-600 mt-0.5 block">GHS {totalBudgetVal.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase text-[10px] tracking-widest font-bold">Owner Lead</span>
                        <span className="text-slate-800 mt-1 block">{formOwner || 'Not Assigned'}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase text-[10px] tracking-widest font-bold">Alert Trigger</span>
                        <span className="text-amber-600 font-bold mt-1 block">{formAlertThreshold}% Threshold Warning</span>
                      </div>
                    </div>
                  </div>

                  {formCategorySplits.filter(c => c.category && c.amount).length > 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col gap-3">
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">Allocated Categories Split</h3>
                      <div className="flex flex-col gap-2 divide-y divide-slate-100 max-h-40 overflow-y-auto pr-1">
                        {formCategorySplits.filter(c => c.category && c.amount).map((cat, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs font-semibold pt-2 first:pt-0">
                            <span className="text-slate-700">{cat.category}</span>
                            <span className="text-slate-900 font-black">GHS {parseFloat(cat.amount).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Modal Footer Controls */}
            <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4.5 bg-slate-50/50">
              
              {/* Back controls */}
              {wizardStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep(wizardStep - 1)}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-bold text-slate-600 hover:bg-slate-100 transition-all shadow-sm"
                >
                  Previous Step
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-bold text-slate-600 hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
              )}

              {/* Next/Save controls */}
              <div className="flex items-center gap-3">
                {wizardStep < 5 ? (
                  <button
                    type="button"
                    disabled={
                      (wizardStep === 1 && (!formName || !formType)) ||
                      (wizardStep === 2 && !formAmount)
                    }
                    onClick={() => setWizardStep(wizardStep + 1)}
                    className={`rounded-xl ${activeColorBg} px-6 py-2.5 text-[12px] font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    Continue
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleSaveBudget('Draft')}
                      className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-bold text-slate-700 hover:bg-slate-100 transition-all shadow-sm"
                    >
                      Save as Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveBudget('Active')}
                      className={`rounded-xl bg-emerald-600 px-6 py-2.5 text-[12px] font-bold text-white shadow-sm hover:bg-emerald-700 active:scale-[0.98] transition-all`}
                    >
                      Activate Budget
                    </button>
                  </>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle size={16} className="text-emerald-400 animate-bounce" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
