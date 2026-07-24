'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  AlertTriangle,
  Folder,
  Calendar,
  DollarSign,
  Download,
  CheckSquare,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { Project, Task, Milestone } from '../types';

interface ProjectsModuleProps {
  activeTab: 'lifecycle' | 'tasks-milestones' | 'timesheets' | 'resource-allocation' | 'budget-burn' | 'deliverables' | 'risk-tracking' | 'client-billing';
}

// Initial Mock Data
const initialProjects: Project[] = [
  {
    id: 'PRJ-001',
    name: 'ERP Dashboard Redesign',
    description: 'Create a ClickUp-style dashboard system to unify finance, HCM, procurement, and risk workflows with premium visual themes and transitions.',
    client: 'Bismark Wood Co.',
    status: 'active',
    startDate: '2026-05-01',
    endDate: '2026-07-15',
    budget: 120000,
    spent: 48000,
    progress: 65,
    teamMembers: ['Priscilla Fianu', 'David Miller', 'Bismark Duah']
  },
  {
    id: 'PRJ-002',
    name: 'GIS Land Survey Platform',
    description: 'Build a GIS data portal for mapping and classification of timber concession plots, verifying coordinates, and tracking tree species distribution.',
    client: 'Ghana Forestry Commission',
    status: 'at-risk',
    startDate: '2026-04-10',
    endDate: '2026-08-30',
    budget: 200000,
    spent: 180000,
    progress: 90,
    teamMembers: ['Eva Mensah', 'Kwame Asante', 'Bismark Duah']
  },
  {
    id: 'PRJ-003',
    name: 'IT Asset Management Suite',
    description: 'Internal tool to track hardware inventories, software licenses, network nodes, server warranties, and IT department ticket allocations.',
    client: 'Internal Operations',
    status: 'planning',
    startDate: '2026-06-01',
    endDate: '2026-11-30',
    budget: 50000,
    spent: 4200,
    progress: 10,
    teamMembers: ['Robert Koffi', 'Kwame Asante']
  }
];

const initialTasks: Task[] = [
  {
    id: 'TSK-101',
    projectId: 'PRJ-001',
    title: 'Design high-fidelity sidebar rails',
    description: 'Ensure clean hover animations, active indicators, and support for expanded/collapsed states.',
    assignee: 'David Miller',
    status: 'done',
    priority: 'high',
    dueDate: '2026-05-20',
    estimatedHours: 16,
    loggedHours: 18
  },
  {
    id: 'TSK-102',
    projectId: 'PRJ-001',
    title: 'Wire up employee performance tab',
    description: 'Connect main Performance panel states to the individual Employee Profile view tabs.',
    assignee: 'Priscilla Fianu',
    status: 'in-progress',
    priority: 'critical',
    dueDate: '2026-05-28',
    estimatedHours: 24,
    loggedHours: 16
  },
  {
    id: 'TSK-103',
    projectId: 'PRJ-001',
    title: 'Build timesheet logger widget',
    description: 'Provide interactive forms for choosing project, task, logging daily hours, and viewing logs history.',
    assignee: 'Priscilla Fianu',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-06-05',
    estimatedHours: 12,
    loggedHours: 0
  },
  {
    id: 'TSK-104',
    projectId: 'PRJ-002',
    title: 'Verify GPS coordinate mappings',
    description: 'Audit mapping coordinates in plot 4B to match legal timber concession boundaries.',
    assignee: 'Kwame Asante',
    status: 'review',
    priority: 'high',
    dueDate: '2026-05-25',
    estimatedHours: 32,
    loggedHours: 35
  },
  {
    id: 'TSK-105',
    projectId: 'PRJ-002',
    title: 'Implement SVG map export',
    description: 'Allow forestry coordinators to export concession maps to vector SVG files with tree labels.',
    assignee: 'Eva Mensah',
    status: 'done',
    priority: 'medium',
    dueDate: '2026-05-18',
    estimatedHours: 20,
    loggedHours: 22
  },
  {
    id: 'TSK-106',
    projectId: 'PRJ-003',
    title: 'Draft IT inventory schema',
    description: 'Design relational tables for machines, locations, license keys, and warranties.',
    assignee: 'Robert Koffi',
    status: 'in-progress',
    priority: 'low',
    dueDate: '2026-06-10',
    estimatedHours: 8,
    loggedHours: 2
  }
];

const initialMilestones: Milestone[] = [
  { id: 'MS-201', projectId: 'PRJ-001', title: 'UI/UX Design Signoff', dueDate: '2026-05-15', status: 'completed', deliverables: ['Figma styles library', 'Dashboard prototypes'] },
  { id: 'MS-202', projectId: 'PRJ-001', title: 'HCM Integration Complete', dueDate: '2026-06-15', status: 'in-progress', deliverables: ['Employee personal edit flow', 'Performance review cards'] },
  { id: 'MS-203', projectId: 'PRJ-002', title: 'GPS Concession Plot Audit', dueDate: '2026-05-24', status: 'overdue', deliverables: ['Audited plot report PDF', 'GIS database seed script'] },
  { id: 'MS-204', projectId: 'PRJ-003', title: 'Requirements Documentation', dueDate: '2026-06-10', status: 'upcoming', deliverables: ['Asset schema specification v1'] }
];

interface TimesheetEntry {
  id: string;
  projectId: string;
  taskId: string;
  employeeName: string;
  hours: number;
  date: string;
  description: string;
  status: 'pending' | 'approved';
}

const initialTimesheets: TimesheetEntry[] = [
  { id: 'TS-301', projectId: 'PRJ-001', taskId: 'TSK-102', employeeName: 'Priscilla Fianu', hours: 8, date: '2026-05-22', description: 'Coded performance tab routing state handlers and layout cards.', status: 'approved' },
  { id: 'TS-302', projectId: 'PRJ-001', taskId: 'TSK-102', employeeName: 'Priscilla Fianu', hours: 8, date: '2026-05-23', description: 'Debugged ESLint any types and unescaped HTML characters.', status: 'approved' },
  { id: 'TS-303', projectId: 'PRJ-002', taskId: 'TSK-104', employeeName: 'Kwame Asante', hours: 7.5, date: '2026-05-23', description: 'Re-aligned coordinates for plot boundary overlap sectors.', status: 'pending' },
  { id: 'TS-304', projectId: 'PRJ-003', taskId: 'TSK-106', employeeName: 'Robert Koffi', hours: 2, date: '2026-05-24', description: 'Drafted UML tables for machine allocation.', status: 'pending' }
];

interface ResourceAllocation {
  id: string;
  employeeName: string;
  role: string;
  projectId: string;
  percentage: number;
  tasksCount: number;
}

const initialAllocations: ResourceAllocation[] = [
  { id: 'RA-401', employeeName: 'Priscilla Fianu', role: 'Lead UI/UX Developer', projectId: 'PRJ-001', percentage: 80, tasksCount: 2 },
  { id: 'RA-402', employeeName: 'David Miller', role: 'Frontend Developer', projectId: 'PRJ-001', percentage: 60, tasksCount: 1 },
  { id: 'RA-403', employeeName: 'Eva Mensah', role: 'GIS Developer', projectId: 'PRJ-002', percentage: 100, tasksCount: 1 },
  { id: 'RA-404', employeeName: 'Kwame Asante', role: 'GIS Specialist', projectId: 'PRJ-002', percentage: 110, tasksCount: 2 },
  { id: 'RA-405', employeeName: 'Robert Koffi', role: 'SysOps Administrator', projectId: 'PRJ-003', percentage: 50, tasksCount: 1 },
  { id: 'RA-406', employeeName: 'Bismark Duah', role: 'UI Designer', projectId: 'PRJ-001', percentage: 40, tasksCount: 1 }
];

interface ProjectRisk {
  id: string;
  projectId: string;
  description: string;
  category: 'technical' | 'schedule' | 'budget' | 'resource' | 'external';
  probability: 'high' | 'medium' | 'low';
  impact: 'critical' | 'high' | 'medium' | 'low';
  mitigation: string;
  status: 'active' | 'mitigated' | 'occurred';
}

const initialRisks: ProjectRisk[] = [
  {
    id: 'RSK-501',
    projectId: 'PRJ-002',
    description: 'Delayed boundary sign-off from local authorities at concession boundaries.',
    category: 'external',
    probability: 'high',
    impact: 'critical',
    mitigation: 'Engage in immediate stakeholder dialogue and deploy backup coordinates verification.',
    status: 'active'
  },
  {
    id: 'RSK-502',
    projectId: 'PRJ-001',
    description: 'Resource strain due to concurrent deployment of ERP Core Modules.',
    category: 'resource',
    probability: 'medium',
    impact: 'high',
    mitigation: 'Implement flexible scheduling and leverage cross-functional engineering check-ins.',
    status: 'mitigated'
  }
];

interface Deliverable {
  id: string;
  projectId: string;
  title: string;
  owner: string;
  dueDate: string;
  status: 'draft' | 'pending-review' | 'approved';
  fileUrl?: string;
}

const initialDeliverables: Deliverable[] = [
  { id: 'DL-601', projectId: 'PRJ-001', title: 'Figma Component Toolkit Layout', owner: 'David Miller', dueDate: '2026-05-10', status: 'approved', fileUrl: 'branding_guide.fig' },
  { id: 'DL-602', projectId: 'PRJ-001', title: 'Performance Wizard Stepper mockups', owner: 'Priscilla Fianu', dueDate: '2026-05-26', status: 'draft' },
  { id: 'DL-603', projectId: 'PRJ-002', title: 'Coordinate Audit Sheet Plot 4B', owner: 'Kwame Asante', dueDate: '2026-05-24', status: 'pending-review', fileUrl: 'gps_coordinate_audit.xlsx' }
];

interface ClientBill {
  id: string;
  projectId: string;
  invoiceNo: string;
  amount: number;
  hoursBilled: number;
  dateGenerated: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
}

const initialBilling: ClientBill[] = [
  { id: 'BL-701', projectId: 'PRJ-001', invoiceNo: 'INV-2026-015', amount: 15000, hoursBilled: 120, dateGenerated: '2026-05-15', dueDate: '2026-05-30', status: 'paid' },
  { id: 'BL-702', projectId: 'PRJ-002', invoiceNo: 'INV-2026-016', amount: 45000, hoursBilled: 300, dateGenerated: '2026-05-10', dueDate: '2026-05-25', status: 'sent' },
  { id: 'BL-703', projectId: 'PRJ-002', invoiceNo: 'INV-2026-017', amount: 20000, hoursBilled: 130, dateGenerated: '2026-05-22', dueDate: '2026-06-05', status: 'draft' }
];

type ProjectDetailTab = 'summary' | 'tasks' | 'milestones' | 'timeline' | 'team' | 'budget' | 'risks' | 'deliverables' | 'billing';

export function ProjectsModule({ activeTab }: ProjectsModuleProps) {
  // Main data states
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [timesheets, setTimesheets] = useState<TimesheetEntry[]>(initialTimesheets);
  const [allocations, setAllocations] = useState<ResourceAllocation[]>(initialAllocations);
  const [risks, setRisks] = useState<ProjectRisk[]>(initialRisks);
  const [deliverables] = useState<Deliverable[]>(initialDeliverables);
  const [billing] = useState<ClientBill[]>(initialBilling);

  // Layout navigation states
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>('PRJ-001');
  const [detailTab, setDetailTab] = useState<ProjectDetailTab>('summary');
  const [headerFilter, setHeaderFilter] = useState<'portfolio' | 'my' | 'team' | 'client'>('portfolio');
  const [summaryFilter, setSummaryFilter] = useState<'all' | 'active' | 'pending-tasks' | 'attention'>('all');
  
  // Kanban board sub-view
  const [kanbanSubView, setKanbanSubView] = useState<'board' | 'list'>('board');

  // Modals
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isAddRiskOpen, setIsAddRiskOpen] = useState(false);
  const [isAddMilestoneOpen, setIsAddMilestoneOpen] = useState(false);

  // Forms
  const [newProject, setNewProject] = useState({ name: '', client: '', budget: '', startDate: '', endDate: '', description: '', status: 'active' as Project['status'], owner: 'Priscilla Fianu' });
  const [newTask, setNewTask] = useState({ title: '', projectId: 'PRJ-001', assignee: 'Priscilla Fianu', priority: 'medium' as Task['priority'], estimatedHours: '', dueDate: '', description: '' });
  const [newRisk, setNewRisk] = useState({ projectId: 'PRJ-001', description: '', category: 'technical' as ProjectRisk['category'], probability: 'medium' as ProjectRisk['probability'], impact: 'medium' as ProjectRisk['impact'], mitigation: '' });
  const [newMilestone, setNewMilestone] = useState({ title: '', projectId: 'PRJ-001', dueDate: '', deliverables: '' });
  const [newTimesheet, setNewTimesheet] = useState({ projectId: 'PRJ-001', taskId: '', hours: '', date: '2026-05-24', description: '' });

  // Sync prop changes from dashboard sidebar to selected detail workspace tabs
  useEffect(() => {
    if (activeTab === 'lifecycle') setDetailTab('summary');
    else if (activeTab === 'tasks-milestones') setDetailTab('tasks');
    else if (activeTab === 'timesheets' || activeTab === 'resource-allocation') setDetailTab('team');
    else if (activeTab === 'budget-burn') setDetailTab('budget');
    else if (activeTab === 'deliverables') setDetailTab('deliverables');
    else if (activeTab === 'risk-tracking') setDetailTab('risks');
    else if (activeTab === 'client-billing') setDetailTab('billing');
  }, [activeTab]);

  // Project colors mapping
  const projectColors: Record<string, string> = {
    'PRJ-001': '#7C3AED', // Purple
    'PRJ-002': '#10B981', // Emerald
    'PRJ-003': '#3B82F6', // Blue
  };

  const getProjectColor = (id: string) => projectColors[id] || '#0F766E';

  // Math metrics for summary filters
  const activeProjectsCount = projects.filter(p => p.status === 'active' || p.status === 'at-risk').length;
  const pendingTasksCount = tasks.filter(t => t.status !== 'done').length;
  const totalBudgetVal = projects.reduce((sum, p) => sum + p.budget, 0);
  const overdueMilestonesCount = milestones.filter(m => m.status === 'overdue').length;

  // Filter project cards list based on macro pills
  const filteredProjects = projects.filter(p => {
    // Top right switcher filter
    if (headerFilter === 'my') {
      return p.teamMembers.includes('Priscilla Fianu') || p.id === 'PRJ-001';
    }
    if (headerFilter === 'team') {
      return p.teamMembers.includes('Bismark Duah');
    }
    if (headerFilter === 'client') {
      return p.client !== 'Internal Operations';
    }

    // Top summary filter pills
    if (summaryFilter === 'active') {
      return p.status === 'active' || p.status === 'at-risk';
    }
    if (summaryFilter === 'pending-tasks') {
      const projTasks = tasks.filter(t => t.projectId === p.id && t.status !== 'done');
      return projTasks.length > 0;
    }
    if (summaryFilter === 'attention') {
      const hasOverdueMilestones = milestones.some(m => m.projectId === p.id && m.status === 'overdue');
      const hasHighRisks = risks.some(r => r.projectId === p.id && r.status === 'active' && (r.impact === 'critical' || r.impact === 'high'));
      return p.status === 'at-risk' || hasOverdueMilestones || hasHighRisks;
    }
    return true;
  });

  // Action Handlers
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name || !newProject.client || !newProject.budget) return;
    const newId = `PRJ-00${projects.length + 1}`;
    const added: Project = {
      id: newId,
      name: newProject.name,
      client: newProject.client,
      status: newProject.status,
      startDate: newProject.startDate || '2026-05-24',
      endDate: newProject.endDate || '2026-10-31',
      budget: parseFloat(newProject.budget),
      spent: 0,
      progress: 0,
      description: newProject.description,
      teamMembers: [newProject.owner, 'Bismark Duah']
    };
    projectColors[newId] = ['#F43F5E', '#EC4899', '#8B5CF6', '#06B6D4', '#EAB308'][projects.length % 5];
    setProjects(prev => [...prev, added]);
    setIsAddProjectOpen(false);
    setSelectedProjectId(newId);
    setNewProject({ name: '', client: '', budget: '', startDate: '', endDate: '', description: '', status: 'active', owner: 'Priscilla Fianu' });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.projectId) return;
    const added: Task = {
      id: `TSK-${tasks.length + 101}`,
      projectId: newTask.projectId,
      title: newTask.title,
      description: newTask.description,
      assignee: newTask.assignee,
      status: 'todo',
      priority: newTask.priority,
      dueDate: newTask.dueDate || '2026-06-30',
      estimatedHours: parseFloat(newTask.estimatedHours) || 8,
      loggedHours: 0
    };
    setTasks(prev => [added, ...prev]);

    // Check if assignee is in allocations, otherwise allocate
    if (!allocations.some(a => a.employeeName === newTask.assignee && a.projectId === newTask.projectId)) {
      const memberRole = newTask.assignee === 'Priscilla Fianu' ? 'Lead UI/UX' : 'Engineer';
      const newAllocation: ResourceAllocation = {
        id: `RA-${allocations.length + 401}`,
        employeeName: newTask.assignee,
        role: memberRole,
        projectId: newTask.projectId,
        percentage: 30,
        tasksCount: 1
      };
      setAllocations(prev => [...prev, newAllocation]);
    } else {
      setAllocations(prev => prev.map(a => {
        if (a.employeeName === newTask.assignee && a.projectId === newTask.projectId) {
          return { ...a, tasksCount: a.tasksCount + 1, percentage: Math.min(a.percentage + 20, 110) };
        }
        return a;
      }));
    }

    setIsAddTaskOpen(false);
    setNewTask({ title: '', projectId: 'PRJ-001', assignee: 'Priscilla Fianu', priority: 'medium', estimatedHours: '', dueDate: '', description: '' });
  };

  const handleAddRisk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRisk.description || !newRisk.projectId) return;
    const added: ProjectRisk = {
      id: `RSK-${risks.length + 501}`,
      projectId: newRisk.projectId,
      description: newRisk.description,
      category: newRisk.category,
      probability: newRisk.probability,
      impact: newRisk.impact,
      mitigation: newRisk.mitigation,
      status: 'active'
    };
    setRisks(prev => [added, ...prev]);
    setIsAddRiskOpen(false);
    setNewRisk({ projectId: 'PRJ-001', description: '', category: 'technical', probability: 'medium', impact: 'medium', mitigation: '' });
  };

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestone.title || !newMilestone.projectId) return;
    const added: Milestone = {
      id: `MS-${milestones.length + 201}`,
      projectId: newMilestone.projectId,
      title: newMilestone.title,
      dueDate: newMilestone.dueDate || '2026-06-30',
      status: 'upcoming',
      deliverables: newMilestone.deliverables ? newMilestone.deliverables.split(',').map(d => d.trim()) : []
    };
    setMilestones(prev => [...prev, added]);
    setIsAddMilestoneOpen(false);
    setNewMilestone({ title: '', projectId: 'PRJ-001', dueDate: '', deliverables: '' });
  };

  const handleAddTimesheet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTimesheet.projectId || !newTimesheet.hours || !newTimesheet.taskId) return;
    const hrs = parseFloat(newTimesheet.hours);
    const added: TimesheetEntry = {
      id: `TS-${timesheets.length + 301}`,
      projectId: newTimesheet.projectId,
      taskId: newTimesheet.taskId,
      employeeName: 'Bismark Duah',
      hours: hrs,
      date: newTimesheet.date,
      description: newTimesheet.description,
      status: 'pending'
    };
    setTimesheets(prev => [added, ...prev]);

    setTasks(prev => prev.map(t => {
      if (t.id === newTimesheet.taskId) {
        return { ...t, loggedHours: t.loggedHours + hrs };
      }
      return t;
    }));

    setProjects(prev => prev.map(p => {
      if (p.id === newTimesheet.projectId) {
        return { ...p, spent: p.spent + (hrs * 75) };
      }
      return p;
    }));

    setNewTimesheet({ projectId: 'PRJ-001', taskId: '', hours: '', date: '2026-05-24', description: '' });
  };

  const toggleTaskStatus = (taskId: string, nextStatus: Task['status']) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: nextStatus } : t));
  };

  // Selected project details
  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  return (
    <div className="flex flex-col flex-1 overflow-hidden bg-slate-50 font-sans selection:bg-teal-100 selection:text-teal-900">
      
      {/* ==================== 1. PAGE HEADER ==================== */}
      <header className="bg-white border-b border-slate-200/80 px-6 py-5 flex-shrink-0 flex flex-col gap-4 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#14B8A6] animate-ping shrink-0" />
              Project Management
            </h1>
            <p className="text-xs text-slate-400 font-medium mt-1">
              Plan work, assign teams, track milestones, manage budgets, and deliver client projects on time.
            </p>
          </div>

          {/* Action and Switcher controls */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* View Switcher Tabs */}
            <div className="bg-slate-100 p-0.5 rounded-xl border border-slate-200/40 flex items-center text-xs font-bold text-slate-500">
              {(['portfolio', 'my', 'team', 'client'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setHeaderFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                    headerFilter === tab ? 'bg-white text-teal-800 shadow-xs' : 'hover:text-slate-800'
                  }`}
                >
                  {tab === 'my' ? 'My Projects' : tab === 'team' ? 'Team Projects' : tab === 'client' ? 'Client Projects' : 'Portfolio'}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setNewProject(prev => ({ ...prev, projectId: `PRJ-00${projects.length + 1}` }));
                setIsAddProjectOpen(true);
              }}
              className="flex items-center gap-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold py-2 px-4 text-xs shadow-xs active:scale-[0.98] transition-all"
            >
              <Plus size={14} strokeWidth={2.5} />
              Create Project
            </button>

            <button
              onClick={() => alert('Importing tasks from Excel / CSV (Simulation)')}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 font-bold text-xs shadow-2xs"
            >
              Import Tasks
            </button>

            <button
              onClick={() => alert('Generating Portfolio reports (Simulation)')}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 font-bold text-xs shadow-2xs"
            >
              View Reports
            </button>
          </div>
        </div>

        {/* ==================== 2. WORKSPACE SUMMARY FILTERS ==================== */}
        <div className="flex flex-wrap items-center gap-3 mt-1.5">
          <button
            onClick={() => setSummaryFilter('all')}
            className={`flex items-center gap-2 rounded-full py-1.5 px-4 text-xs font-bold border transition-all ${
              summaryFilter === 'all'
                ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            <span>All Projects</span>
            <span className={`h-4.5 min-w-4.5 px-1 flex items-center justify-center text-[10px] rounded-full ${
              summaryFilter === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
            }`}>{projects.length}</span>
          </button>

          <button
            onClick={() => setSummaryFilter('active')}
            className={`flex items-center gap-2 rounded-full py-1.5 px-4 text-xs font-bold border transition-all ${
              summaryFilter === 'active'
                ? 'bg-teal-50 border-teal-200 text-teal-800 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            <Folder size={13} className="text-teal-600" />
            <span>{activeProjectsCount} Active Projects</span>
          </button>

          <button
            onClick={() => setSummaryFilter('pending-tasks')}
            className={`flex items-center gap-2 rounded-full py-1.5 px-4 text-xs font-bold border transition-all ${
              summaryFilter === 'pending-tasks'
                ? 'bg-blue-50 border-blue-200 text-blue-800 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            <CheckSquare size={13} className="text-blue-600" />
            <span>{pendingTasksCount} Pending Tasks</span>
          </button>

          <div className="flex items-center gap-2 rounded-full py-1.5 px-4 text-xs font-bold border border-slate-200 bg-white text-slate-600">
            <DollarSign size={13} className="text-emerald-600" />
            <span>${(totalBudgetVal/1000).toFixed(0)}k Portfolio Value</span>
          </div>

          <button
            onClick={() => setSummaryFilter('attention')}
            className={`flex items-center gap-2 rounded-full py-1.5 px-4 text-xs font-bold border transition-all ${
              summaryFilter === 'attention'
                ? 'bg-rose-50 border-rose-200 text-rose-800 shadow-sm animate-pulse'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            <AlertTriangle size={13} className="text-rose-600" />
            <span>{overdueMilestonesCount} Needs Attention</span>
          </button>
        </div>
      </header>

      {/* ==================== Main View Split Grid ==================== */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 no-scrollbar">

        {/* ==================== 3. PORTFOLIO BOARD ==================== */}
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider">Portfolio Board</h2>
            <p className="text-xs text-slate-400 font-medium">View and manage concession plots and client deliverables.</p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProjects.map(p => {
              const colorTheme = getProjectColor(p.id);
              const isSelected = selectedProjectId === p.id;
              return (
                <ProjectCard
                  key={p.id}
                  project={p}
                  selected={isSelected}
                  onSelect={() => setSelectedProjectId(p.id)}
                  style={{
                    borderLeftColor: colorTheme,
                    borderLeftWidth: '5px',
                    boxShadow: isSelected ? '0 18px 48px rgba(15,23,42,0.09)' : '0 12px 30px rgba(15,23,42,0.05)'
                  }}
                />
              );
            })}
          </div>
        </section>

        {/* ==================== 4. SELECTED PROJECT WORKSPACE ==================== */}
        {currentProject && (
          <section className="bg-white rounded-[24px] border border-slate-200 shadow-md overflow-hidden flex flex-col mt-2">
            
            {/* Project Workspace Header */}
            <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-55 to-slate-100/10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                
                {/* Meta details */}
                <div className="flex-1 min-w-[280px]">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 font-mono uppercase">
                    <span>{currentProject.client}</span>
                    <span>•</span>
                    <span className="text-teal-700">{currentProject.id}</span>
                  </div>
                  
                  <h2 className="text-lg font-black text-slate-800 mt-1.5 flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: getProjectColor(currentProject.id) }} />
                    {currentProject.name}
                  </h2>

                  <p className="text-xs text-slate-500 mt-2 font-medium leading-relaxed max-w-2xl">
                    {currentProject.description}
                  </p>
                </div>

                {/* Header Actions */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setIsAddTaskOpen(true)}
                    className="flex items-center gap-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 font-extrabold py-2 px-3.5 text-xs shadow-2xs hover:bg-teal-100/50 active:scale-[0.98] transition-all"
                  >
                    <Plus size={13} strokeWidth={2.5} />
                    Add Task
                  </button>

                  <button
                    onClick={() => setIsAddMilestoneOpen(true)}
                    className="flex items-center gap-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 font-extrabold py-2 px-3.5 text-xs shadow-2xs hover:bg-teal-100/50 active:scale-[0.98] transition-all"
                  >
                    <Plus size={13} strokeWidth={2.5} />
                    Add Milestone
                  </button>

                  <button
                    onClick={() => setIsAddRiskOpen(true)}
                    className="flex items-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-extrabold py-2 px-3.5 text-xs shadow-2xs hover:bg-slate-100 active:scale-[0.98] transition-all"
                  >
                    <AlertTriangle size={13} />
                    Log Risk
                  </button>
                </div>
              </div>

              {/* Meta information chips */}
              <div className="flex flex-wrap items-center gap-2.5 mt-5">
                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600">
                  <span className="text-[10px] text-slate-400 uppercase">Owner:</span>
                  <span className="text-slate-800 font-extrabold">
                    {currentProject.id === 'PRJ-001' && 'Priscilla Fianu'}
                    {currentProject.id === 'PRJ-002' && 'Eva Mensah'}
                    {currentProject.id === 'PRJ-003' && 'Robert Koffi'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600">
                  <span className="text-[10px] text-slate-400 uppercase">Budget:</span>
                  <span className="text-slate-800 font-extrabold">${currentProject.budget.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600">
                  <span className="text-[10px] text-slate-400 uppercase">Spent:</span>
                  <span className="text-teal-700 font-extrabold">${currentProject.spent.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600">
                  <span className="text-[10px] text-slate-400 uppercase">Progress:</span>
                  <span className="text-teal-800 font-extrabold">{currentProject.progress}%</span>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600">
                  <span className="text-[10px] text-slate-400 uppercase">Risk Level:</span>
                  <span className={`font-extrabold ${
                    currentProject.status === 'at-risk' ? 'text-amber-600' : 'text-emerald-600'
                  }`}>
                    {currentProject.status === 'at-risk' ? 'Medium' : 'Low'}
                  </span>
                </div>
              </div>
            </div>

            {/* ==================== Project Detail Sub Tabs selector ==================== */}
            <div className="px-6 bg-slate-50/50 border-b border-slate-200/80 flex items-center overflow-x-auto no-scrollbar">
              <div className="flex h-11 items-end gap-5 text-xs font-bold text-slate-400 whitespace-nowrap">
                {(['summary', 'tasks', 'milestones', 'timeline', 'team', 'budget', 'risks', 'deliverables', 'billing'] as ProjectDetailTab[]).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setDetailTab(tab)}
                    className={`relative pb-3 px-1.5 capitalize transition-all border-b-2 ${
                      detailTab === tab
                        ? 'border-teal-700 text-teal-800 font-extrabold'
                        : 'border-transparent hover:text-slate-700 font-semibold'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Workspace tab content panels */}
            <div className="p-6 min-h-[350px]">
              
              {/* -------------------- Tab 1: Summary (Split Pane) -------------------- */}
              {detailTab === 'summary' && (() => {
                const projMilestones = milestones.filter(m => m.projectId === currentProject.id);
                const projAllocations = allocations.filter(a => a.projectId === currentProject.id);

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Left Pane: Project Brief & Roster */}
                    <div className="flex flex-col gap-6">
                      <div>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Project Brief</h4>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed bg-white/70 backdrop-blur-lg border border-slate-200 rounded-2xl p-4 shadow-md">
                          {currentProject.description}
                          <br /><br />
                          This client concession project starts on <strong className="text-slate-800">{currentProject.startDate}</strong> and is set to launch on <strong className="text-slate-800">{currentProject.endDate}</strong>.
                        </p>
                      </div>

                      {/* Team Roster */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Team Roster</h4>
                          <button onClick={() => setDetailTab('team')} className="text-[10px] font-extrabold text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-0.5">
                            View resource allocation <ChevronRight size={10} />
                          </button>
                        </div>

                        <div className="flex flex-col gap-2.5">
                          {projAllocations.length === 0 ? (
                            <p className="text-xs text-slate-400 italic">No resources allocated.</p>
                          ) : (
                            projAllocations.map(al => (
                              <div key={al.id} className="flex items-center justify-between bg-slate-55/40 border border-slate-150 p-2.5 rounded-xl text-xs font-semibold text-slate-700 shadow-2xs">
                                <div className="flex items-center gap-2">
                                  <div className="h-7 w-7 rounded-full bg-teal-600 text-white font-extrabold text-[10px] flex items-center justify-center">
                                    {al.employeeName.slice(0, 2).toUpperCase()}
                                  </div>
                                  <div>
                                    <span className="font-extrabold text-slate-800 block leading-tight">{al.employeeName}</span>
                                    <span className="text-[10px] text-slate-400 block font-medium">{al.role}</span>
                                  </div>
                                </div>
                                <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-md ${
                                  al.percentage > 100 ? 'bg-rose-50 text-rose-700' : 'bg-teal-50 text-teal-700'
                                }`}>
                                  {al.percentage}% load
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Pane: Milestone track & Next Actions */}
                    <div className="flex flex-col gap-6">
                      
                      {/* Vertical Milestones track */}
                      <div>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-4">Milestone Timeline</h4>
                        <div className="relative border-l-2 border-slate-100 pl-4 ml-2.5 flex flex-col gap-4">
                          {projMilestones.length === 0 ? (
                            <p className="text-xs text-slate-400 italic">No milestones defined.</p>
                          ) : (
                            projMilestones.map(m => {
                              const milestoneDots: Record<string, string> = {
                                completed: 'bg-emerald-500 ring-emerald-100',
                                'in-progress': 'bg-purple-500 ring-purple-100',
                                overdue: 'bg-rose-500 ring-rose-100 animate-pulse',
                                upcoming: 'bg-blue-500 ring-blue-100'
                              };
                              const dotColor = milestoneDots[m.status] || milestoneDots.upcoming;

                              return (
                                <div key={m.id} className="relative">
                                  <div className={`absolute -left-[22px] top-1 h-2.5 w-2.5 rounded-full ring-4 ${dotColor}`} />
                                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center justify-between text-xs font-bold gap-3 shadow-3xs">
                                    <div>
                                      <h5 className="text-slate-800 font-extrabold">{m.title}</h5>
                                      <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">Due: {m.dueDate}</p>
                                    </div>
                                    <span className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                      m.status === 'completed' ? 'bg-emerald-50 text-emerald-700'
                                      : m.status === 'overdue' ? 'bg-rose-50 text-rose-700'
                                      : m.status === 'in-progress' ? 'bg-purple-50 text-purple-700'
                                      : 'bg-blue-50 text-blue-700'
                                    }`}>{m.status}</span>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>

                      {/* Next Actions checklist */}
                      <div>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">Next Actions</h4>
                        <div className="flex flex-col gap-2">
                          {tasks.filter(t => t.projectId === currentProject.id && t.status !== 'done').slice(0, 3).map(t => (
                            <div key={t.id} className="flex items-center gap-2.5 bg-slate-50/50 border border-slate-100 p-2.5 rounded-xl text-xs font-semibold text-slate-700">
                              <CheckSquare size={13} className="text-teal-600 shrink-0" />
                              <span className="font-extrabold flex-1 truncate">{t.title}</span>
                              <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">Due {t.dueDate}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* -------------------- Tab 2: Tasks (Kanban Board vs List Table) -------------------- */}
              {detailTab === 'tasks' && (() => {
                const projTasks = tasks.filter(t => t.projectId === currentProject.id);

                return (
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-2">
                      <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200/50 flex items-center text-xs font-bold text-slate-500">
                        <button
                          onClick={() => setKanbanSubView('board')}
                          className={`px-3 py-1 rounded-md transition-all ${kanbanSubView === 'board' ? 'bg-white text-teal-800 shadow-3xs' : 'hover:text-slate-800'}`}
                        >
                          Kanban Board
                        </button>
                        <button
                          onClick={() => setKanbanSubView('list')}
                          className={`px-3 py-1 rounded-md transition-all ${kanbanSubView === 'list' ? 'bg-white text-teal-800 shadow-3xs' : 'hover:text-slate-800'}`}
                        >
                          Tasks List
                        </button>
                      </div>
                    </div>

                    {kanbanSubView === 'board' ? (
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto pb-4">
                        {(['todo', 'in-progress', 'review', 'done'] as Task['status'][]).map(statusCol => {
                          const colTasks = projTasks.filter(t => t.status === statusCol);
                          const headerStyles = {
                            todo: 'bg-slate-50 border-slate-200 text-slate-500',
                            'in-progress': 'bg-blue-50/50 border-blue-200 text-blue-800',
                            review: 'bg-amber-50/50 border-amber-200 text-amber-800',
                            done: 'bg-emerald-50/50 border-emerald-200 text-emerald-800'
                          };

                          return (
                            <div key={statusCol} className="flex flex-col min-w-[220px] bg-slate-100/40 rounded-2xl border border-slate-200/40 p-3 min-h-[300px]">
                              <div className={`p-2 rounded-xl border text-[11px] font-black uppercase tracking-wider mb-3 flex items-center justify-between shadow-3xs ${headerStyles[statusCol]}`}>
                                <span>{statusCol.replace('-', ' ')}</span>
                                <span className="bg-white/90 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold">{colTasks.length}</span>
                              </div>

                              <div className="flex flex-col gap-2 overflow-y-auto no-scrollbar">
                                {colTasks.map(t => (
                                  <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-3xs hover:border-slate-300 transition-all flex flex-col gap-3">
                                    <div>
                                      <h5 className="text-[12px] font-black text-slate-800 leading-snug">{t.title}</h5>
                                    </div>
                                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100 font-bold">
                                      <span>{t.dueDate}</span>
                                      <span className="text-teal-600 font-extrabold">{t.assignee}</span>
                                    </div>
                                    <div className="flex items-center gap-1 justify-end mt-1 pt-1.5 border-t border-slate-100">
                                      {(['todo', 'in-progress', 'review', 'done'] as Task['status'][]).filter(s => s !== statusCol).map(next => (
                                        <button
                                          key={next}
                                          onClick={() => toggleTaskStatus(t.id, next)}
                                          className="text-[9px] font-bold bg-slate-50 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 rounded px-1.5 py-0.5 capitalize transition-all"
                                        >
                                          {next.split('-')[0]}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-slate-200 bg-slate-50/50 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
                                <th className="px-6 py-3">Task Title</th>
                                <th className="px-6 py-3">Assignee</th>
                                <th className="px-6 py-3">Priority</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Due Date</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                              {projTasks.map(t => (
                                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                                  <td className="px-6 py-4">
                                    <div className="font-extrabold text-slate-800">{t.title}</div>
                                  </td>
                                  <td className="px-6 py-4">{t.assignee}</td>
                                  <td className="px-6 py-4 capitalize font-bold text-slate-600">{t.priority}</td>
                                  <td className="px-6 py-4">
                                    <span className="bg-teal-50 text-teal-700 px-2 py-0.5 rounded text-[10px] font-extrabold capitalize">{t.status.replace('-', ' ')}</span>
                                  </td>
                                  <td className="px-6 py-4 text-slate-400">{t.dueDate}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* -------------------- Tab 3: Milestones Checklist -------------------- */}
              {detailTab === 'milestones' && (() => {
                const projMilestones = milestones.filter(m => m.projectId === currentProject.id);

                return (
                  <div className="flex flex-col gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/50 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
                              <th className="px-6 py-3">Milestone Name</th>
                              <th className="px-6 py-3">Deliverables due</th>
                              <th className="px-6 py-3">Due Date</th>
                              <th className="px-6 py-3 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                            {projMilestones.map(m => (
                              <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                  <div className="font-extrabold text-slate-800">{m.title}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-500 font-medium">{m.deliverables.join(', ')}</td>
                                <td className="px-6 py-4 text-slate-400 font-bold">{m.dueDate}</td>
                                <td className="px-6 py-4 text-right">
                                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold capitalize ${
                                    m.status === 'completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                                  }`}>{m.status}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* -------------------- Tab 4: Timeline (Horizontal Phases Bar) -------------------- */}
              {detailTab === 'timeline' && (() => {
                return (
                  <div className="flex flex-col gap-6 bg-white border border-slate-200 p-6 rounded-2xl shadow-3xs">
                    <div>
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Project Execution Timeline</h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">Visualization of concession milestones and development phases.</p>
                    </div>

                    <div className="flex flex-col gap-5 mt-4">
                      {/* Phase 1 */}
                      <div className="flex items-center gap-4">
                        <span className="w-24 text-xs font-bold text-slate-500 whitespace-nowrap">Phase 1: Planning</span>
                        <div className="flex-1 h-6 bg-slate-100 rounded-lg overflow-hidden relative border border-slate-200/40">
                          <div className="absolute top-0 left-[5%] w-[35%] h-full bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center rounded-lg shadow-2xs">
                            Completed (100%)
                          </div>
                        </div>
                      </div>

                      {/* Phase 2 */}
                      <div className="flex items-center gap-4">
                        <span className="w-24 text-xs font-bold text-slate-500 whitespace-nowrap">Phase 2: Execution</span>
                        <div className="flex-1 h-6 bg-slate-100 rounded-lg overflow-hidden relative border border-slate-200/40">
                          <div className="absolute top-0 left-[35%] w-[45%] h-full bg-teal-600 text-white text-[10px] font-black flex items-center justify-center rounded-lg shadow-2xs animate-pulse">
                            In Progress (65%)
                          </div>
                        </div>
                      </div>

                      {/* Phase 3 */}
                      <div className="flex items-center gap-4">
                        <span className="w-24 text-xs font-bold text-slate-500 whitespace-nowrap">Phase 3: Launch</span>
                        <div className="flex-1 h-6 bg-slate-100 rounded-lg overflow-hidden relative border border-slate-200/40">
                          <div className="absolute top-0 left-[80%] w-[15%] h-full bg-slate-300 text-slate-600 text-[10px] font-black flex items-center justify-center rounded-lg">
                            Upcoming
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* -------------------- Tab 5: Team allocations -------------------- */}
              {detailTab === 'team' && (() => {
                const projAllocations = allocations.filter(a => a.projectId === currentProject.id);

                return (
                  <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Left: Allocations Table */}
                      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-slate-200 bg-slate-50/50 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
                                <th className="px-6 py-3">Team Member</th>
                                <th className="px-6 py-3">Role</th>
                                <th className="px-6 py-3">Load allocation</th>
                                <th className="px-6 py-3 text-right">Tasks</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                              {projAllocations.map(al => (
                                <tr key={al.id} className="hover:bg-slate-50/50 transition-colors">
                                  <td className="px-6 py-4 font-extrabold text-slate-800">{al.employeeName}</td>
                                  <td className="px-6 py-4 text-slate-400 font-bold">{al.role}</td>
                                  <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                      <span className="font-extrabold text-slate-800">{al.percentage}%</span>
                                      <div className="h-2 w-16 bg-slate-100 rounded-full overflow-hidden shrink-0">
                                        <div className={`h-full bg-teal-600 rounded-full`} style={{ width: `${Math.min(al.percentage, 100)}%` }} />
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-6 py-4 text-right font-extrabold">{al.tasksCount} active</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Right: Quick log timesheet form */}
                      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs flex flex-col gap-4">
                        <div>
                          <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Timesheet Quick Entry</h4>
                          <p className="text-[11.5px] text-slate-400 font-medium">Submit worked billable hours against project tasks.</p>
                        </div>
                        <form onSubmit={handleAddTimesheet} className="flex flex-col gap-3">
                          <div className="flex flex-col gap-1">
                            <label className="text-[9.5px] font-bold text-slate-400 uppercase">Select Task</label>
                            <select
                              required
                              value={newTimesheet.taskId}
                              onChange={(e) => setNewTimesheet({ ...newTimesheet, taskId: e.target.value, projectId: currentProject.id })}
                              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-teal-500 text-slate-700 font-semibold"
                            >
                              <option value="">-- Choose Task --</option>
                              {tasks.filter(t => t.projectId === currentProject.id).map(t => (
                                <option key={t.id} value={t.id}>{t.title}</option>
                              ))}
                            </select>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col gap-1">
                              <label className="text-[9.5px] font-bold text-slate-400 uppercase">Hours</label>
                              <input
                                type="number"
                                required
                                value={newTimesheet.hours}
                                onChange={(e) => setNewTimesheet({ ...newTimesheet, hours: e.target.value })}
                                placeholder="e.g. 8"
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-teal-500"
                              />
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="text-[9.5px] font-bold text-slate-400 uppercase">Date</label>
                              <input
                                type="date"
                                required
                                value={newTimesheet.date}
                                onChange={(e) => setNewTimesheet({ ...newTimesheet, date: e.target.value })}
                                className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-semibold outline-none focus:border-teal-500"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col gap-1">
                            <label className="text-[9.5px] font-bold text-slate-400 uppercase">Description</label>
                            <input
                              type="text"
                              required
                              value={newTimesheet.description}
                              onChange={(e) => setNewTimesheet({ ...newTimesheet, description: e.target.value })}
                              placeholder="Brief description of work done..."
                              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-teal-500"
                            />
                          </div>

                          <button type="submit" className="w-full py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-lg shadow-2xs active:scale-[0.98] transition-all">
                            Submit Log
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* -------------------- Tab 6: Budget Burn Rate -------------------- */}
              {detailTab === 'budget' && (() => {
                const burnRatePct = (currentProject.spent / currentProject.budget) * 100;
                
                return (
                  <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col gap-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase leading-none">Concession Budget</span>
                        <span className="text-base font-black text-slate-800">${currentProject.budget.toLocaleString()}</span>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col gap-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase leading-none">Net Cost Spent</span>
                        <span className="text-base font-black text-teal-800">${currentProject.spent.toLocaleString()}</span>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col gap-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase leading-none">Remaining Funds</span>
                        <span className="text-base font-black text-slate-800">${(currentProject.budget - currentProject.spent).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs flex flex-col gap-4">
                      <div>
                        <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Financial Burn Analysis</h4>
                        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mt-2 mb-1">
                          <span>Burn Rate Percentage</span>
                          <span>{burnRatePct.toFixed(0)}%</span>
                        </div>
                        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-500 ${
                            burnRatePct > 90 ? 'bg-rose-500' : burnRatePct > 70 ? 'bg-amber-500' : 'bg-teal-600'
                          }`} style={{ width: `${Math.min(burnRatePct, 100)}%` }} />
                        </div>
                      </div>

                      {burnRatePct > 80 && (
                        <div className="bg-rose-50 border border-rose-200/50 p-4 rounded-xl flex items-start gap-3 mt-2">
                          <AlertTriangle className="text-rose-600 shrink-0" size={16} />
                          <div className="text-xs font-bold text-rose-800">
                            High Burn warning: This project concession has consumed {burnRatePct.toFixed(0)}% of its allocated funds. Ensure deliverables are aligned before requesting additional budget extensions.
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* -------------------- Tab 7: Risks register -------------------- */}
              {detailTab === 'risks' && (() => {
                const projRisks = risks.filter(r => r.projectId === currentProject.id);

                return (
                  <div className="flex flex-col gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/50 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
                              <th className="px-6 py-3">Risk Factor</th>
                              <th className="px-6 py-3">Category</th>
                              <th className="px-6 py-3">Prob / Impact</th>
                              <th className="px-6 py-3">Mitigation Action</th>
                              <th className="px-6 py-3 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                            {projRisks.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-slate-400 italic">No risks logged.</td>
                              </tr>
                            ) : (
                              projRisks.map(r => (
                                <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                                  <td className="px-6 py-4 font-extrabold text-slate-800">{r.description}</td>
                                  <td className="px-6 py-4 text-slate-500 font-bold uppercase">{r.category}</td>
                                  <td className="px-6 py-4 text-slate-600 font-bold">
                                    P: {r.probability} / I: <span className={r.impact === 'critical' || r.impact === 'high' ? 'text-rose-600' : ''}>{r.impact}</span>
                                  </td>
                                  <td className="px-6 py-4 text-slate-500 font-medium max-w-xs truncate">{r.mitigation}</td>
                                  <td className="px-6 py-4 text-right">
                                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase ${
                                      r.status === 'active' ? 'bg-rose-50 text-rose-700' : 'bg-teal-50 text-teal-700'
                                    }`}>{r.status}</span>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* -------------------- Tab 8: Deliverables -------------------- */}
              {detailTab === 'deliverables' && (() => {
                const projDeliverables = deliverables.filter(d => d.projectId === currentProject.id);

                return (
                  <div className="flex flex-col gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/50 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
                              <th className="px-6 py-3">Outcome deliverable</th>
                              <th className="px-6 py-3">Owner</th>
                              <th className="px-6 py-3">Due Date</th>
                              <th className="px-6 py-3 text-right">Download Link</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                            {projDeliverables.map(dl => (
                              <tr key={dl.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4 font-extrabold text-slate-800">{dl.title}</td>
                                <td className="px-6 py-4 font-bold text-slate-600">{dl.owner}</td>
                                <td className="px-6 py-4 text-slate-400">{dl.dueDate}</td>
                                <td className="px-6 py-4 text-right">
                                  {dl.fileUrl ? (
                                    <a
                                      href="#"
                                      onClick={(e) => { e.preventDefault(); alert(`Simulated download of deliverable: ${dl.fileUrl}`); }}
                                      className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600 hover:text-teal-700 transition-colors"
                                    >
                                      <Download size={12} /> {dl.fileUrl}
                                    </a>
                                  ) : (
                                    <span className="text-slate-400 italic text-[11px]">Unlinked</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* -------------------- Tab 9: Client Billing -------------------- */}
              {detailTab === 'billing' && (() => {
                const projBilling = billing.filter(b => b.projectId === currentProject.id);

                return (
                  <div className="flex flex-col gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/50 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
                              <th className="px-6 py-3">Invoice No</th>
                              <th className="px-6 py-3">Billed Amount</th>
                              <th className="px-6 py-3">Hours Billed</th>
                              <th className="px-6 py-3">Due Date</th>
                              <th className="px-6 py-3 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                            {projBilling.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-slate-400 italic">No invoices generated.</td>
                              </tr>
                            ) : (
                              projBilling.map(bill => (
                                <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors">
                                  <td className="px-6 py-4 font-mono text-[10.5px] text-slate-500 font-bold">{bill.invoiceNo}</td>
                                  <td className="px-6 py-4 font-extrabold text-slate-700">${bill.amount.toLocaleString()}.00</td>
                                  <td className="px-6 py-4 font-bold text-slate-500">{bill.hoursBilled} hrs</td>
                                  <td className="px-6 py-4 text-slate-400">{bill.dueDate}</td>
                                  <td className="px-6 py-4 text-right">
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase ${
                                      bill.status === 'paid' ? 'bg-teal-50 text-teal-700' : 'bg-blue-50 text-blue-700'
                                    }`}>{bill.status}</span>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                );
              })()}

            </div>
          </section>
        )}
      </div>

      {/* ==================== 5. MODAL POPUPS ==================== */}

      {/* MODAL A: CREATE PROJECT */}
      {isAddProjectOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[22px] border border-slate-200 bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-black text-slate-800">Add Concession Project</h3>
              <button onClick={() => setIsAddProjectOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>
            
            <form onSubmit={handleAddProject} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Project Title</label>
                <input
                  type="text"
                  required
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  placeholder="e.g. GIS Mapping Concession"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Client</label>
                <input
                  type="text"
                  required
                  value={newProject.client}
                  onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
                  placeholder="e.g. Ghana Forestry Commission"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Total Budget ($)</label>
                  <input
                    type="number"
                    required
                    value={newProject.budget}
                    onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                    placeholder="e.g. 150000"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Project Owner</label>
                  <select
                    value={newProject.owner}
                    onChange={(e) => setNewProject({ ...newProject, owner: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="Priscilla Fianu">Priscilla Fianu</option>
                    <option value="Eva Mensah">Eva Mensah</option>
                    <option value="Robert Koffi">Robert Koffi</option>
                    <option value="Bismark Duah">Bismark Duah</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Start Date</label>
                  <input
                    type="date"
                    required
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold outline-none focus:border-teal-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">End Date</label>
                  <input
                    type="date"
                    required
                    value={newProject.endDate}
                    onChange={(e) => setNewProject({ ...newProject, endDate: e.target.value })}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Initial Status</label>
                  <select
                    value={newProject.status}
                    onChange={(e) => setNewProject({ ...newProject, status: e.target.value as Project['status'] })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="active">Active</option>
                    <option value="planning">Planning</option>
                    <option value="at-risk">At Risk</option>
                    <option value="on-hold">On Hold</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Scope Brief Description</label>
                <textarea
                  rows={3}
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  placeholder="Define scope parameters..."
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddProjectOpen(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL B: CREATE TASK */}
      {isAddTaskOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[22px] border border-slate-200 bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-black text-slate-800">Add Project Task</h3>
              <button onClick={() => setIsAddTaskOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>
            
            <form onSubmit={handleAddTask} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Task Title</label>
                <input
                  type="text"
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="e.g. Code database schema seeders"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Project Link</label>
                <select
                  value={newTask.projectId}
                  onChange={(e) => setNewTask({ ...newTask, projectId: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Assignee</label>
                  <select
                    value={newTask.assignee}
                    onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="Priscilla Fianu">Priscilla Fianu</option>
                    <option value="David Miller">David Miller</option>
                    <option value="Eva Mensah">Eva Mensah</option>
                    <option value="Kwame Asante">Kwame Asante</option>
                    <option value="Robert Koffi">Robert Koffi</option>
                    <option value="Bismark Duah">Bismark Duah</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as Task['priority'] })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Est. Hours</label>
                  <input
                    type="number"
                    required
                    value={newTask.estimatedHours}
                    onChange={(e) => setNewTask({ ...newTask, estimatedHours: e.target.value })}
                    placeholder="e.g. 16"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Due Date</label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Scope description</label>
                <textarea
                  rows={2}
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  placeholder="Task specs..."
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddTaskOpen(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL C: LOG RISK */}
      {isAddRiskOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[22px] border border-slate-200 bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-black text-slate-800">Log Project Risk</h3>
              <button onClick={() => setIsAddRiskOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>
            
            <form onSubmit={handleAddRisk} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Risk Description</label>
                <input
                  type="text"
                  required
                  value={newRisk.description}
                  onChange={(e) => setNewRisk({ ...newRisk, description: e.target.value })}
                  placeholder="e.g. Concession plot coordinate overlaps..."
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Linked Project</label>
                <select
                  value={newRisk.projectId}
                  onChange={(e) => setNewRisk({ ...newRisk, projectId: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Category</label>
                  <select
                    value={newRisk.category}
                    onChange={(e) => setNewRisk({ ...newRisk, category: e.target.value as ProjectRisk['category'] })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="technical">Technical</option>
                    <option value="schedule">Schedule</option>
                    <option value="budget">Budget</option>
                    <option value="resource">Resource</option>
                    <option value="external">External</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Probability</label>
                  <select
                    value={newRisk.probability}
                    onChange={(e) => setNewRisk({ ...newRisk, probability: e.target.value as ProjectRisk['probability'] })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Impact</label>
                  <select
                    value={newRisk.impact}
                    onChange={(e) => setNewRisk({ ...newRisk, impact: e.target.value as ProjectRisk['impact'] })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Mitigation Action</label>
                <textarea
                  rows={2}
                  value={newRisk.mitigation}
                  onChange={(e) => setNewRisk({ ...newRisk, mitigation: e.target.value })}
                  placeholder="Mitigation steps..."
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddRiskOpen(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs"
                >
                  Save Risk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL D: CREATE MILESTONE */}
      {isAddMilestoneOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[22px] border border-slate-200 bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-black text-slate-800">Add Milestone</h3>
              <button onClick={() => setIsAddMilestoneOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>
            
            <form onSubmit={handleAddMilestone} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Milestone Title</label>
                <input
                  type="text"
                  required
                  value={newMilestone.title}
                  onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                  placeholder="e.g. Phase 2 Concession Signoff"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Project Link</label>
                <select
                  value={newMilestone.projectId}
                  onChange={(e) => setNewMilestone({ ...newMilestone, projectId: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Target Due Date</label>
                <input
                  type="date"
                  required
                  value={newMilestone.dueDate}
                  onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value })}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Expected Deliverables (Comma-separated)</label>
                <input
                  type="text"
                  value={newMilestone.deliverables}
                  onChange={(e) => setNewMilestone({ ...newMilestone, deliverables: e.target.value })}
                  placeholder="e.g. Audit checklist, boundary map"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddMilestoneOpen(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
