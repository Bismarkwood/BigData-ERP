'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, ChevronDown, MoreHorizontal, Calendar as CalendarIcon,
  CheckCircle, Clock, XCircle, X, Download, Upload, FileText, ArrowLeft,
  TrendingUp, User, Briefcase, Tag, FileClock, CreditCard
} from 'lucide-react';
import { FormInput } from '@/components/shared/FormInput';
import { ComboSelect } from '@/components/shared/ComboSelect';
import type { ComboOption } from '@/components/shared/ComboSelect';

interface ExpensesProps {
  activeColorBg: string;
  activeColorText: string;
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
  linkedBudgetName?: string;
  expenseAccount?: string;
  amountIsTaxInclusive?: boolean;
  paidThrough?: string;
  tax?: string;
  vendor?: string;
  reference?: string;
  customerName?: string;
  activityLog: { time: string; user: string; action: string }[];
}

interface MiniBudget {
  id: string;
  name: string;
  status: string;
}

const CATEGORIES = [
  'Cloud Services',
  'Transport',
  'Office Supplies',
  'Utilities',
  'Staff Welfare',
  'Project Cost',
  'Training',
  'Software Subscription',
  'Marketing',
  'Professional Fees',
  'Other'
];

const DEPARTMENTS = [
  'IT Operations',
  'Business Dev',
  'Operations',
  'ForestTraceAI',
  'Finance',
  'HR'
];

const EXPENSE_ACCOUNTS = [
  'Advertising & Marketing',
  'Auto & Transport',
  'Bank Fees & Charges',
  'Consulting & Accounting',
  'Cloud Services',
  'Depreciation',
  'Insurance',
  'IT & Internet',
  'Meals & Entertainment',
  'Office Supplies',
  'Postage & Courier',
  'Printing & Stationery',
  'Professional Fees',
  'Rent',
  'Repairs & Maintenance',
  'Salaries & Wages',
  'Software Subscription',
  'Staff Welfare',
  'Telephone',
  'Training',
  'Travel & Accommodation',
  'Utilities',
  'Other'
];

const TAX_OPTIONS = [
  'No Tax',
  'VAT (15%)',
  'NHIL (2.5%)',
  'GETFund (2.5%)',
  'COVID Levy (1%)',
  'CST (5%)',
  'Withholding Tax (5%)',
  'Withholding Tax (10%)'
];

const PAID_THROUGH_ACCOUNTS = [
  'Petty Cash',
  'Main Bank Account',
  'Mobile Money',
  'Company Card',
  'Undeposited Funds',
  'Employee Reimbursement'
];

const initialExpenses: Expense[] = [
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
    linkedBudgetName: 'Marketing Campaign Budget',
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
    linkedBudgetName: 'Marketing Campaign Budget',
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
    linkedBudgetName: 'Marketing Campaign Budget',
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
    linkedBudgetName: 'ForestTraceAI Field Budget',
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
    linkedBudgetName: 'Marketing Campaign Budget',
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
    linkedBudgetName: 'Marketing Campaign Budget',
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
    linkedBudgetName: 'AWS Operations Budget',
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
    linkedBudgetName: 'AWS Operations Budget',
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
    linkedBudgetName: 'AWS Operations Budget',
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
    linkedBudgetName: 'ForestTraceAI Field Budget',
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
    linkedBudgetName: 'ForestTraceAI Field Budget',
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
    linkedBudgetName: 'HR Recruiting Budget',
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
    linkedBudgetName: 'HR Recruiting Budget',
    activityLog: [
      { time: '11 May 2026, 10:00 AM', user: 'HR Team', action: 'Expense submitted' },
      { time: '11 May 2026, 01:30 PM', user: 'Finance Lead', action: 'Expense approved' }
    ]
  }
];

export function Expenses({ activeColorBg, activeColorText }: ExpensesProps) {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [isLoaded, setIsLoaded] = useState(false);
  const [availableBudgets, setAvailableBudgets] = useState<MiniBudget[]>([]);
  const [formLinkedBudgetId, setFormLinkedBudgetId] = useState('');
  
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'paid' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Advanced Dropdown Filters
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('This Month');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals & Detail page state
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedExpenseId, setSelectedExpenseId] = useState<string | null>(null);
  const [activeRowMenuId, setActiveRowMenuId] = useState<string | null>(null);

  // New Expense form state
  const [formDate, setFormDate] = useState('2026-05-21');
  const [formDesc, setFormDesc] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formPaidBy, setFormPaidBy] = useState<'Staff' | 'Company' | 'Vendor'>('Staff');
  const [formDeptProject, setFormDeptProject] = useState('');
  const [formPaymentMethod, setFormPaymentMethod] = useState<'Cash' | 'Bank Transfer' | 'Mobile Money' | 'Card'>('Cash');
  const [formNote, setFormNote] = useState('');
  const [attachedFileName, setAttachedFileName] = useState<string>('');

  // New modal fields
  const [formExpenseAccount, setFormExpenseAccount] = useState('');
  const [formAmountTaxInclusive, setFormAmountTaxInclusive] = useState(true);
  const [formPaidThrough, setFormPaidThrough] = useState('');
  const [formTax, setFormTax] = useState('No Tax');
  const [formVendor, setFormVendor] = useState('');
  const [formReference, setFormReference] = useState('');
  const [formCustomerName, setFormCustomerName] = useState('');

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('bigdata_erp_expenses');
      if (stored) {
        try {
          setExpenses(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      localStorage.setItem('bigdata_erp_expenses', JSON.stringify(expenses));
    }
  }, [expenses, isLoaded]);

  // Load available budgets from localStorage when modal is opened or component loads
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedBudgets = localStorage.getItem('bigdata_erp_budgets');
      if (storedBudgets) {
        try {
          const parsed = JSON.parse(storedBudgets);
          // Only show active budgets (not Closed, not Draft)
          const activeBudgets = parsed.filter((b: MiniBudget) => b.status !== 'Closed' && b.status !== 'Draft');
          setAvailableBudgets(activeBudgets);
        } catch (e) {
          console.error(e);
        }
      } else {
        // Fallback active budgets
        const activeBudgets: MiniBudget[] = [
          { id: 'BGT-001', name: 'AWS Operations Budget', status: 'Active' },
          { id: 'BGT-002', name: 'ForestTraceAI Field Budget', status: 'Active' },
          { id: 'BGT-003', name: 'Marketing Campaign Budget', status: 'Active' },
          { id: 'BGT-004', name: 'HR Recruiting Budget', status: 'Active' },
        ];
        setAvailableBudgets(activeBudgets);
      }
    }
  }, [isNewModalOpen, isLoaded]);

  // Selected expense detail tab state
  const [detailTab, setDetailTab] = useState<'details' | 'receipt' | 'timeline' | 'payment'>('details');

  const selectedExpense = expenses.find(e => e.id === selectedExpenseId);

  // Categories & Departments options for ComboSelect
  const expenseAccountOptions: ComboOption[] = EXPENSE_ACCOUNTS.map(a => ({ value: a, label: a }));
  const paidThroughOptions: ComboOption[] = PAID_THROUGH_ACCOUNTS.map(a => ({ value: a, label: a }));
  const taxOptions: ComboOption[] = TAX_OPTIONS.map(t => ({ value: t, label: t }));

  // Form submit handler
  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formExpenseAccount || !formAmount) return;

    const nextId = `EXP-00${expenses.length + 1}`;
    const selectedBudget = availableBudgets.find(b => b.id === formLinkedBudgetId);
    
    const newRecord: Expense = {
      id: nextId,
      date: formDate,
      description: formDesc || formExpenseAccount,
      category: formCategory || formExpenseAccount,
      submittedBy: 'Current User',
      departmentProject: formDeptProject || '',
      amount: parseFloat(formAmount) || 0,
      currency: 'GHS',
      status: 'Pending',
      paidBy: formPaidBy,
      paymentMethod: formPaymentMethod,
      receiptName: attachedFileName || undefined,
      note: formNote || undefined,
      linkedBudgetId: formLinkedBudgetId || undefined,
      linkedBudgetName: selectedBudget ? selectedBudget.name : undefined,
      expenseAccount: formExpenseAccount || undefined,
      amountIsTaxInclusive: formAmountTaxInclusive,
      paidThrough: formPaidThrough || undefined,
      tax: formTax !== 'No Tax' ? formTax : undefined,
      vendor: formVendor || undefined,
      reference: formReference || undefined,
      customerName: formCustomerName || undefined,
      activityLog: [
        { time: '21 May 2026, 03:30 PM', user: 'Current User', action: 'Expense submitted' }
      ]
    };

    setExpenses([newRecord, ...expenses]);
    setIsNewModalOpen(false);

    // Reset Form
    setFormDate('2026-05-21');
    setFormDesc('');
    setFormCategory('');
    setFormAmount('');
    setFormPaidBy('Staff');
    setFormDeptProject('');
    setFormPaymentMethod('Cash');
    setFormNote('');
    setAttachedFileName('');
    setFormLinkedBudgetId('');
    setFormExpenseAccount('');
    setFormAmountTaxInclusive(true);
    setFormPaidThrough('');
    setFormTax('No Tax');
    setFormVendor('');
    setFormReference('');
    setFormCustomerName('');
  };

  // Row actions execution
  const executeApprove = (id: string) => {
    setExpenses(prev => prev.map(e => e.id === id ? {
      ...e,
      status: 'Approved',
      activityLog: [...e.activityLog, { time: '21 May 2026, 03:35 PM', user: 'Finance Lead', action: 'Expense approved' }]
    } : e));
    setActiveRowMenuId(null);
  };

  const executeMarkAsPaid = (id: string) => {
    setExpenses(prev => prev.map(e => e.id === id ? {
      ...e,
      status: 'Paid',
      activityLog: [...e.activityLog, { time: '21 May 2026, 03:35 PM', user: 'Finance Lead', action: 'Marked as Paid' }]
    } : e));
    setActiveRowMenuId(null);
  };

  const executeReject = (id: string) => {
    setExpenses(prev => prev.map(e => e.id === id ? {
      ...e,
      status: 'Rejected',
      activityLog: [...e.activityLog, { time: '21 May 2026, 03:35 PM', user: 'Finance Lead', action: 'Expense rejected' }]
    } : e));
    setActiveRowMenuId(null);
  };

  // Filter logic
  const filteredExpenses = expenses.filter(e => {
    // Tab Filter
    if (activeTab !== 'all' && e.status.toLowerCase() !== activeTab) return false;

    // Advanced filters
    if (statusFilter !== 'All' && e.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    if (categoryFilter !== 'All' && e.category !== categoryFilter) return false;
    if (deptFilter !== 'All' && e.departmentProject !== deptFilter) return false;

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchId = e.id.toLowerCase().includes(q);
      const matchDesc = e.description.toLowerCase().includes(q);
      const matchSubmitter = e.submittedBy.toLowerCase().includes(q);
      const matchCat = e.category.toLowerCase().includes(q);
      const matchDept = e.departmentProject.toLowerCase().includes(q);
      if (!matchId && !matchDesc && !matchSubmitter && !matchCat && !matchDept) return false;
    }

    return true;
  });

  // Calculate metrics dynamically based on current list state
  const totalAmount = expenses.reduce((s, e) => s + e.amount, 0);
  const pendingAmount = expenses.filter(e => e.status === 'Pending').reduce((s, e) => s + e.amount, 0);
  const approvedAmount = expenses.filter(e => e.status === 'Approved').reduce((s, e) => s + e.amount, 0);
  const rejectedAmount = expenses.filter(e => e.status === 'Rejected').reduce((s, e) => s + e.amount, 0);

  // Status badging styles helper
  const getStatusBadge = (status: ExpenseStatus) => {
    switch (status) {
      case 'Approved':
        return 'bg-blue-50 text-blue-700 ring-blue-600/20';
      case 'Paid':
        return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
      case 'Pending':
        return 'bg-amber-50 text-amber-700 ring-amber-600/20';
      case 'Rejected':
        return 'bg-rose-50 text-rose-700 ring-rose-600/20';
      default:
        return 'bg-slate-50 text-slate-700 ring-slate-600/10';
    }
  };

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#F8FAFC]">
      {/* Detail View Layout */}
      {selectedExpense ? (
    <div className="fixed inset-0 flex justify-end bg-black/30 z-50 opacity-100 transition-opacity duration-300 ease-out" onClick={() => setSelectedExpenseId(null)}>
        <div className="flex h-full flex-col overflow-hidden bg-white w-[600px] shadow-xl transform transition-transform duration-300 translate-x-0" onClick={e => e.stopPropagation()}>
          {/* Detail Header */}
          <div className="flex-shrink-0 border-b border-slate-200 px-8 py-5 flex items-center justify-between bg-gradient-to-r from-slate-50 to-white">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedExpenseId(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all"
              >
                <ArrowLeft size={16} />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Expense Profile</span>
                  <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${getStatusBadge(selectedExpense.status)}`}>
                    {selectedExpense.status}
                  </span>
                </div>
                <h1 className="text-xl font-black text-slate-800 tracking-tight mt-0.5">{selectedExpense.id}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              {selectedExpense.receiptName && (
                <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-all">
                  <Download size={13} strokeWidth={2.5} /> Download Receipt
                </button>
              )}
              {selectedExpense.status === 'Pending' && (
                <>
                  <button
                    onClick={() => executeReject(selectedExpense.id)}
                    className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-[12px] font-bold text-rose-600 hover:bg-rose-100 transition-all"
                  >
                    <XCircle size={13} strokeWidth={2.5} /> Reject
                  </button>
                  <button
                    onClick={() => executeApprove(selectedExpense.id)}
                    className={`flex items-center gap-2 rounded-xl ${activeColorBg} px-4 py-2 text-[12px] font-bold text-white hover:brightness-105 active:scale-[0.98] transition-all`}
                  >
                    <CheckCircle size={13} strokeWidth={2.5} /> Approve
                  </button>
                </>
              )}
              {selectedExpense.status === 'Approved' && (
                <button
                  onClick={() => executeMarkAsPaid(selectedExpense.id)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-[12px] font-bold text-white hover:bg-emerald-700 active:scale-[0.98] transition-all"
                >
                  <CheckCircle size={13} strokeWidth={2.5} /> Mark as Paid
                </button>
              )}
            </div>
          </div>

          {/* Detail Tabs */}
          <div className="flex-shrink-0 border-b border-slate-200 bg-white px-8">
            <div className="flex gap-6">
              {([
                { id: 'details', label: 'Expense Details', icon: <FileText size={14} /> },
                { id: 'receipt', label: 'Receipt / Attachment', icon: <Upload size={14} /> },
                { id: 'timeline', label: 'Approval & Activity History', icon: <FileClock size={14} /> }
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
              {/* Left Column: Core Data */}
              <div className="col-span-2 flex flex-col gap-6">
                {detailTab === 'details' && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Basic Information</h3>
                      <p className="text-[11px] text-slate-400">Essential records of this transaction</p>
                    </div>

                    <div className="grid grid-cols-2 gap-y-5 gap-x-4 border-t border-slate-100 pt-5">
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-800">{selectedExpense.description}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                          <Tag size={13} className="text-slate-400" />
                          {selectedExpense.category}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date Submitted</div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                          <CalendarIcon size={13} className="text-slate-400" />
                          {selectedExpense.date}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Submitted By</div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                          <User size={13} className="text-slate-400" />
                          {selectedExpense.submittedBy}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Department / Project</div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                          <Briefcase size={13} className="text-slate-400" />
                          {selectedExpense.departmentProject}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Payment Method</div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                          <CreditCard size={13} className="text-slate-400" />
                          {selectedExpense.paymentMethod}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Paid By</div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-800">{selectedExpense.paidBy}</div>
                      </div>
                      {selectedExpense.linkedBudgetName && (
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Linked Budget</div>
                          <div className="mt-1.5 text-sm font-semibold text-blue-600 flex items-center gap-1.5 font-bold">
                            <Briefcase size={13} className="text-blue-500" />
                            {selectedExpense.linkedBudgetName}
                          </div>
                        </div>
                      )}
                    </div>

                    {selectedExpense.note && (
                      <div className="border-t border-slate-100 pt-5">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Notes</div>
                        <div className="mt-1.5 text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3.5 leading-relaxed font-medium">
                          {selectedExpense.note}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {detailTab === 'receipt' && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Receipt / Attachment</h3>
                      <p className="text-[11px] text-slate-400">Attached proof of payment document</p>
                    </div>

                    <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                          <FileText size={20} strokeWidth={2} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800 truncate max-w-[280px]">
                            {selectedExpense.receiptName || 'no-attachment.pdf'}
                          </div>
                          <div className="text-[10px] font-medium text-slate-400 mt-0.5">Size: 420 KB • Uploaded by {selectedExpense.submittedBy}</div>
                        </div>
                      </div>
                      <button className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 transition-all">
                        View Attachment
                      </button>
                    </div>

                    {/* PDF Mock Display */}
                    <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center py-20 text-slate-400">
                      <FileText size={40} className="text-slate-300 mb-2" />
                      <span className="text-[12px] font-bold text-slate-500">Document Sandbox Preview</span>
                      <span className="text-[10px] text-slate-400 mt-1">Receipt verified successfully</span>
                    </div>
                  </div>
                )}

                {detailTab === 'timeline' && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Approval & Activity Audit</h3>
                      <p className="text-[11px] text-slate-400">Traceable historical logs of this record</p>
                    </div>

                    <div className="flex flex-col gap-5 border-l-2 border-slate-100 pl-4 ml-2 mt-2">
                      {selectedExpense.activityLog.map((log, idx) => (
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

              {/* Right Column: Amount card */}
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-4 text-center">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount Spent</div>
                  <div className="text-3xl font-black text-slate-800 tracking-tight">
                    {selectedExpense.currency} {selectedExpense.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="border-t border-slate-100 pt-4 flex flex-col gap-2.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">Status</span>
                      <span className={`font-bold ${
                        selectedExpense.status === 'Paid' ? 'text-emerald-600' :
                        selectedExpense.status === 'Approved' ? 'text-blue-600' :
                        selectedExpense.status === 'Pending' ? 'text-amber-600' : 'text-rose-600'
                      }`}>{selectedExpense.status}</span>
                    </div>
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">Subtotal</span>
                      <span className="text-slate-800 font-bold">{selectedExpense.currency} {selectedExpense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">Tax</span>
                      <span className="text-slate-800 font-bold">GHS 0.00</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col gap-3">
                  <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Quick Note</h4>
                  <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                    Expenses approved by Finance Lead are immediately accounted for and added to the corresponding General Ledger accounts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>) : (
        <div className="flex h-full flex-col overflow-hidden">
          {/* ── HEADER ── */}
          <div className="flex-shrink-0 border-b border-slate-200 bg-white px-8 py-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">Expenses</h1>
                <p className="mt-1 text-sm text-slate-500 max-w-2xl">
                  Record, review, and track company spending across departments, projects, vendors, and staff.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
                  <Download size={13} strokeWidth={2.5} /> Export
                </button>
                <button
                  onClick={() => setIsNewModalOpen(true)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all"
                >
                  <Upload size={13} strokeWidth={2.5} /> Upload Receipt
                </button>
                <button
                  onClick={() => setIsNewModalOpen(true)}
                  className={`flex items-center gap-2 rounded-xl ${activeColorBg} px-4 py-2.5 text-[13px] font-bold text-white hover:brightness-105 active:scale-[0.98] transition-all`}
                >
                  <Plus size={14} strokeWidth={2.5} /> New Expense
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="mt-6 grid grid-cols-4 gap-5">
              <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Expenses</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <TrendingUp size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">GHS {totalAmount.toLocaleString()}</div>
                <div className="mt-2 text-[11px] font-medium text-slate-400">
                  Full aggregate company spending
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Pending Review</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                    <Clock size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">GHS {pendingAmount.toLocaleString()}</div>
                <div className="mt-2 text-[11px] font-medium text-amber-600 flex items-center gap-1">
                  Requires finance approval
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Approved</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <CheckCircle size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">GHS {approvedAmount.toLocaleString()}</div>
                <div className="mt-2 text-[11px] font-medium text-emerald-600">
                  Accepted & ready to pay
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-rose-200/80 bg-gradient-to-br from-rose-50 to-rose-100/50 p-5 transition-all hover:border-rose-300">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-rose-400/10 blur-2xl group-hover:bg-rose-400/20 transition-all" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="text-[11px] font-bold text-rose-700/70 uppercase tracking-wider">Rejected</div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200/50 text-rose-700">
                    <XCircle size={14} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="relative z-10 mt-4 text-2xl font-black tracking-tight text-rose-700">GHS {rejectedAmount.toLocaleString()}</div>
                <div className="relative z-10 mt-2 text-[11px] font-medium text-rose-600/80 flex items-center gap-1.5">
                  Declined or marked invalid
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="mt-6 flex items-center gap-6 border-b border-slate-200/60">
              {([
                { id: 'all', label: 'All Expenses' },
                { id: 'pending', label: 'Pending' },
                { id: 'approved', label: 'Approved' },
                { id: 'paid', label: 'Paid' },
                { id: 'rejected', label: 'Rejected' }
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

          {/* ── BODY: TABLE & FILTERS ── */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              
              {/* Filter bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
                <div className="relative w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search expense, staff, vendor, or project..."
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-4 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#0D8BFF] focus:bg-white focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]"
                  />
                </div>
                <div className="flex items-center gap-2.5">
                  {/* Status Dropdown */}
                  <div className="relative">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="All">Status: All</option>
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Paid">Paid</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Category Dropdown */}
                  <div className="relative">
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="All">Category: All</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Date Range Selector */}
                  <div className="relative">
                    <select
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="This Month">Date: This Month</option>
                      <option value="Last Month">Last Month</option>
                      <option value="All Time">All Time</option>
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Department Selector */}
                  <div className="relative">
                    <select
                      value={deptFilter}
                      onChange={(e) => setDeptFilter(e.target.value)}
                      className="appearance-none flex items-center gap-2 rounded-full border border-slate-300 bg-white pl-3.5 pr-8 py-1.5 text-[12px] font-bold text-slate-600 hover:border-slate-400 outline-none cursor-pointer"
                    >
                      <option value="All">Department: All</option>
                      {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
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
                      <th className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Expense No.</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Date</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Description</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Category</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Submitted By</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Dept / Project</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-right">Amount</th>
                      <th className="px-4 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Status</th>
                      <th className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredExpenses.map((exp) => {
                      const scClass = getStatusBadge(exp.status);
                      return (
                        <tr
                          key={exp.id}
                          onClick={() => setSelectedExpenseId(exp.id)}
                          className="hover:bg-slate-50/70 transition-colors group cursor-pointer"
                        >
                          <td className="px-6 py-4">
                            <div className="text-[13px] font-bold text-slate-900">{exp.id}</div>
                          </td>
                          <td className="px-4 py-4 text-[12px] font-medium text-slate-500">{exp.date}</td>
                          <td className="px-4 py-4">
                            <div className="text-[12px] font-semibold text-slate-800">{exp.description}</div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-[12px] font-semibold text-slate-600">{exp.category}</div>
                          </td>
                          <td className="px-4 py-4 text-[12px] font-medium text-slate-600">{exp.submittedBy}</td>
                          <td className="px-4 py-4 text-[12px] font-medium text-slate-500">{exp.departmentProject}</td>
                          <td className="px-4 py-4 text-right text-[13px] font-black text-slate-900">
                            GHS {exp.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${scClass}`}>
                              {exp.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center relative" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => setActiveRowMenuId(activeRowMenuId === exp.id ? null : exp.id)}
                              className="text-slate-400 hover:text-blue-600 transition-colors p-1 rounded-md hover:bg-slate-100"
                            >
                              <MoreHorizontal size={16} />
                            </button>

                            {/* Dropdown Action Menu */}
                            {activeRowMenuId === exp.id && (
                              <div className="absolute right-6 top-10 z-30 w-44 rounded-xl border border-slate-200 bg-white py-1.5 text-left">
                                <button
                                  onClick={() => { setSelectedExpenseId(exp.id); setActiveRowMenuId(null); }}
                                  className="flex w-full items-center px-4 py-2 text-[12px] font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                  View Details
                                </button>
                                <button
                                  onClick={() => alert(`Edit ${exp.id}`)}
                                  className="flex w-full items-center px-4 py-2 text-[12px] font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                  Edit Expense
                                </button>
                                {exp.status === 'Pending' && (
                                  <button
                                    onClick={() => executeApprove(exp.id)}
                                    className="flex w-full items-center px-4 py-2 text-[12px] font-bold text-blue-600 hover:bg-blue-50"
                                  >
                                    Approve
                                  </button>
                                )}
                                {exp.status === 'Approved' && (
                                  <button
                                    onClick={() => executeMarkAsPaid(exp.id)}
                                    className="flex w-full items-center px-4 py-2 text-[12px] font-bold text-emerald-600 hover:bg-emerald-50"
                                  >
                                    Mark as Paid
                                  </button>
                                )}
                                {exp.status === 'Pending' && (
                                  <button
                                    onClick={() => executeReject(exp.id)}
                                    className="flex w-full items-center px-4 py-2 text-[12px] font-bold text-rose-600 hover:bg-rose-50"
                                  >
                                    Reject
                                  </button>
                                )}
                                {exp.receiptName && (
                                  <button
                                    onClick={() => alert(`Downloading receipt: ${exp.receiptName}`)}
                                    className="flex w-full items-center px-4 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 border-t border-slate-100"
                                  >
                                    Download Receipt
                                  </button>
                                )}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}

                    {filteredExpenses.length === 0 && (
                      <tr>
                        <td colSpan={9} className="px-6 py-16">
                          <div className="flex flex-col items-center justify-center text-slate-400">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                              <FileText size={26} className="text-slate-300" strokeWidth={1.5} />
                            </div>
                            <p className="mt-3 text-[13px] font-bold text-slate-500">No expenses recorded yet</p>
                            <p className="mt-1 text-[11px] text-slate-400">Start by recording your first company expense.</p>
                            <button
                              onClick={() => setIsNewModalOpen(true)}
                              className={`mt-4 rounded-xl ${activeColorBg} px-4 py-2 text-[12px] font-bold text-white hover:brightness-105 active:scale-[0.98] transition-all`}
                            >
                              Record Expense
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
                  Showing 1 to {filteredExpenses.length} of {filteredExpenses.length} expenses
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

      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 backdrop-blur-[8px] p-4">
          <div className="w-full max-w-xl rounded-[24px] border border-slate-200 bg-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-200 bg-gradient-to-br from-blue-50/50 to-white px-6 py-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md shadow-blue-500/20">
                  <Plus size={20} className="text-white" strokeWidth={2.2} />
                </div>
                <div>
                  <h2 className="text-[17px] font-black tracking-tight text-slate-900">New Expense</h2>
                  <p className="mt-0.5 text-[12px] font-medium text-slate-500">Record an expense with tax details and vendor information</p>
                </div>
              </div>
              <button
                onClick={() => setIsNewModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSaveExpense} className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
              {/* Date */}
              <FormInput
                label="Date"
                value={formDate}
                onChange={setFormDate}
                type="date"
                required
              />

              {/* Expense Account + Itemize */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    Expense Account<span className="ml-0.5 text-rose-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {}}
                    className="text-[11px] font-bold text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1"
                  >
                    <Plus size={12} strokeWidth={2.5} /> Itemize
                  </button>
                </div>
                <ComboSelect
                  label="Expense Account"
                  value={formExpenseAccount}
                  onChange={setFormExpenseAccount}
                  options={expenseAccountOptions}
                  placeholder="Select an expense account"
                  required
                />
              </div>

              {/* Amount */}
              <FormInput
                label="Amount"
                value={formAmount}
                onChange={setFormAmount}
                placeholder="0.00"
                prefix="GHS"
                required
              />

              {/* Amount Is — Tax Toggle */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Amount Is</label>
                <div className="flex items-center gap-0 rounded-xl border border-slate-300 overflow-hidden w-fit">
                  <button
                    type="button"
                    onClick={() => setFormAmountTaxInclusive(true)}
                    className={`px-4 py-2 text-[12px] font-bold transition-all ${
                      formAmountTaxInclusive
                        ? `${activeColorBg} text-white`
                        : 'bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Tax Inclusive
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormAmountTaxInclusive(false)}
                    className={`px-4 py-2 text-[12px] font-bold transition-all border-l border-slate-300 ${
                      !formAmountTaxInclusive
                        ? `${activeColorBg} text-white`
                        : 'bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Tax Exclusive
                  </button>
                </div>
              </div>

              {/* Paid Through & Tax */}
              <div className="grid grid-cols-2 gap-4">
                <ComboSelect
                  label="Paid Through"
                  value={formPaidThrough}
                  onChange={setFormPaidThrough}
                  options={paidThroughOptions}
                  placeholder="Select account"
                />

                <ComboSelect
                  label="Tax"
                  value={formTax}
                  onChange={setFormTax}
                  options={taxOptions}
                  placeholder="Select tax"
                />
              </div>

              {/* Vendor & Reference# */}
              <div className="grid grid-cols-2 gap-4">
                <FormInput
                  label="Vendor"
                  value={formVendor}
                  onChange={setFormVendor}
                  placeholder="Enter vendor name"
                />

                <FormInput
                  label="Reference#"
                  value={formReference}
                  onChange={setFormReference}
                  placeholder="e.g. INV-0042"
                />
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Notes</label>
                  <span className={`text-[10px] font-semibold ${formNote.length > 500 ? 'text-rose-500' : 'text-slate-400'}`}>
                    {formNote.length}/500
                  </span>
                </div>
                <textarea
                  value={formNote}
                  onChange={(e) => setFormNote(e.target.value.slice(0, 500))}
                  placeholder="Add notes for this expense"
                  rows={2}
                  className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-400 focus:border-[#007fff] focus:ring-[3px] focus:ring-[#007fff]/10"
                />
              </div>

              {/* Customer Name */}
              <FormInput
                label="Customer Name"
                value={formCustomerName}
                onChange={setFormCustomerName}
                placeholder="Enter customer name"
              />

              {/* Link to Budget */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Link to Budget</label>
                <div className="relative">
                  <select
                    value={formLinkedBudgetId}
                    onChange={(e) => setFormLinkedBudgetId(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[13px] font-semibold text-slate-800 outline-none transition-all cursor-pointer hover:border-slate-400 focus:border-[#007fff] appearance-none"
                  >
                    <option value="">-- No Linked Budget --</option>
                    {availableBudgets.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Receipt upload box */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5 block">Receipt / Proof</label>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAttachedFileName('receipt_' + Math.floor(Math.random() * 90000 + 10000) + '.png')}
                      className="flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-4 text-[12px] font-semibold text-slate-500 hover:border-[#007fff] hover:bg-blue-50/40 hover:text-[#007fff] transition-all"
                    >
                      <Upload size={14} strokeWidth={2.5} /> Click to upload or drag receipt file
                    </button>
                  </div>
                  {attachedFileName && (
                    <div className="flex items-center justify-between rounded-xl bg-blue-50/50 border border-blue-100 px-3.5 py-2 text-xs font-bold text-blue-700">
                      <span className="flex items-center gap-2 truncate">
                        <FileText size={14} />
                        {attachedFileName}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAttachedFileName('')}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-bold text-slate-600 hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`rounded-xl ${activeColorBg} px-6 py-2.5 text-[12px] font-bold text-white hover:brightness-105 active:scale-[0.98] transition-all`}
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
