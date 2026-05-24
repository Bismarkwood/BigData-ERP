'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { InvoiceDetail } from '@/modules/finance/components/InvoiceDetail';
import { Payments } from '@/modules/finance/components/Payments';
import { ChartOfAccounts } from '@/modules/finance/components/ChartOfAccounts';
import { Expenses } from '@/modules/finance/components/Expenses';
import { Budgets } from '@/modules/finance/components/Budgets';
import { Reports } from '@/modules/finance/components/Reports';
import { CheckInButton } from '@/modules/hcm/components/CheckInButton';
import { AddEmployeeDrawer } from '@/modules/hcm/components/AddEmployeeDrawer';
import { EmployeeProfile } from '@/modules/hcm/components/EmployeeProfile';
import { PayrollModule } from '@/modules/hcm/components/PayrollModule';
import { LeaveModule } from '@/modules/hcm/components/LeaveModule';
import { AttendanceModule } from '@/modules/hcm/components/AttendanceModule';
import { RecruitmentModule } from '@/modules/hcm/components/RecruitmentModule';
import { FormInput } from '@/components/shared/FormInput';
import {
  Home,
  Calendar as CalendarIcon,
  Sparkles,
  Users,
  UserPlus,
  ChevronDown,
  Plus,
  Hash,
  Inbox,
  CornerUpLeft,
  MessageSquare,
  CheckSquare,
  Search,
  Bell,
  Settings,
  Filter,
  ChevronRight,
  LogOut,
  HelpCircle,
  X,
  Send,
  Loader2,
  Clock,
  Flag,
  CheckCircle,
  Trash2,
  ChevronLeft,
  Sliders,
  Shield,
  Layers,
  Sparkle,
  DollarSign,
  Briefcase,
  FolderKanban,
  ShoppingCart,
  BarChart3,
  Monitor,
  BookOpen,
  MessagesSquare,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Download,
  Zap,
} from 'lucide-react';

// Color themes mapping
type ColorTheme = 'blue' | 'teal' | 'indigo' | 'purple' | 'emerald' | 'rose';

const themeColors: Record<ColorTheme, {
  bg: string;
  text: string;
  hover: string;
  border: string;
  activeBg: string;
  ring: string;
}> = {
  blue: { bg: 'bg-[#007fff]', text: 'text-[#007fff]', hover: 'hover:bg-[#007fff]/10', border: 'border-[#007fff]', activeBg: 'bg-[#007fff]/10', ring: 'ring-[#007fff]/20' },
  teal: { bg: 'bg-teal-600', text: 'text-teal-600', hover: 'hover:bg-teal-600/10', border: 'border-teal-600', activeBg: 'bg-teal-600/10', ring: 'ring-teal-600/20' },
  indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600', hover: 'hover:bg-indigo-600/10', border: 'border-indigo-600', activeBg: 'bg-indigo-600/10', ring: 'ring-indigo-600/20' },
  purple: { bg: 'bg-purple-600', text: 'text-purple-600', hover: 'hover:bg-purple-600/10', border: 'border-purple-600', activeBg: 'bg-purple-600/10', ring: 'ring-purple-600/20' },
  emerald: { bg: 'bg-emerald-600', text: 'text-emerald-600', hover: 'hover:bg-emerald-600/10', border: 'border-emerald-600', activeBg: 'bg-emerald-600/10', ring: 'ring-emerald-600/20' },
  rose: { bg: 'bg-rose-600', text: 'text-rose-600', hover: 'hover:bg-rose-600/10', border: 'border-rose-600', activeBg: 'bg-rose-600/10', ring: 'ring-rose-600/20' },
};

// Interface structures
interface TaskComment {
  id: string;
  sender: string;
  initials: string;
  content: string;
  time: string;
}

interface TaskNotification {
  id: string;
  title: string;
  sender: { name: string; initials: string; color: string };
  time: string;
  taskTitle: string;
  status: 'to do' | 'in progress' | 'done';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  cleared: boolean;
  category: 'primary' | 'other' | 'later';
  description: string;
  comments: TaskComment[];
}

interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  color: string; // Tailwind class
  description: string;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Guest';
  department: 'Engineering' | 'Design' | 'Product' | 'Marketing' | 'HR';
  status: 'online' | 'offline' | 'away';
  initials: string;
  avatarColor: string;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
}

type FinanceSubTab = 'overview' | 'general-ledger' | 'chart-of-accounts' | 'invoices' | 'payments' | 'expenses' | 'taxes' | 'budgets' | 'reports';
type HcmSubTab = 'employee-records' | 'payroll' | 'leave' | 'attendance' | 'recruitment' | 'performance' | 'learning' | 'self-service';

export default function DashboardPage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  // Active module states
  const [activeModule, setActiveModule] = useState<'home' | 'finance' | 'hcm' | 'projects' | 'procurement' | 'sales' | 'it-asset' | 'risk' | 'documents' | 'communication' | 'planner' | 'ai' | 'teams' | 'settings'>('home');
  const [modulesExpanded, setModulesExpanded] = useState<boolean>(true);
  const [activeNavTab, setActiveNavTab] = useState<'inbox' | 'replies' | 'comments' | 'tasks'>('inbox');
  const [inboxSubTab, setInboxSubTab] = useState<'primary' | 'other' | 'later' | 'cleared'>('primary');

  // Sidebar expand/collapse states
  const [spacesExpanded, setSpacesExpanded] = useState<boolean>(true);
  const [channelsExpanded, setChannelsExpanded] = useState<boolean>(true);
  const [dmsExpanded, setDmsExpanded] = useState<boolean>(true);

  // Dropdown open states
  const [profileOpen, setProfileOpen] = useState<boolean>(false);
  const [workspaceOpen, setWorkspaceOpen] = useState<boolean>(false);

  // Global search bar query
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Brand customize states
  const [themeColor, setThemeColor] = useState<ColorTheme>('blue');
  const [workspaceName, setWorkspaceName] = useState<string>("Bismark's Workspace");

  // Dynamic lists states
  const [notifications, setNotifications] = useState<TaskNotification[]>([
    {
      id: 'n1',
      title: 'assigned you a task',
      sender: { name: 'Sarah Chen', initials: 'SC', color: 'bg-indigo-600' },
      time: '2 hours ago',
      taskTitle: 'Integrate new ERP Dashboard API endpoints',
      status: 'to do',
      priority: 'urgent',
      cleared: false,
      category: 'primary',
      description: 'We need to wire up the new REST APIs for the sales metrics module. Ensure error states are handled properly and look premium.',
      comments: [
        { id: 'c1', sender: 'Sarah Chen', initials: 'SC', content: 'Let me know if you need the Swagger docs.', time: '2 hours ago' }
      ]
    },
    {
      id: 'n2',
      title: 'mentioned you in a comment',
      sender: { name: 'David Miller', initials: 'DM', color: 'bg-emerald-600' },
      time: '4 hours ago',
      taskTitle: 'Design feedback for login animation screen',
      status: 'in progress',
      priority: 'high',
      cleared: false,
      category: 'primary',
      description: 'The clickup style slide-up logo intro animation looks great, can we make the spring physics slightly smoother?',
      comments: [
        { id: 'c2', sender: 'David Miller', initials: 'DM', content: 'Can we adjust the easing to cubic-bezier(0.16, 1, 0.3, 1)?', time: '4 hours ago' }
      ]
    },
    {
      id: 'n3',
      title: 'added a document link',
      sender: { name: 'Jessica Vance', initials: 'JV', color: 'bg-purple-600' },
      time: 'Yesterday',
      taskTitle: 'ERP Branding Guidelines & Theme Palette',
      status: 'done',
      priority: 'normal',
      cleared: false,
      category: 'other',
      description: 'Updated document with the official brand color guidelines including our HSL values for the blue primary color.',
      comments: []
    },
    {
      id: 'n4',
      title: 'sent task notification link',
      sender: { name: 'Onboarding Bot', initials: 'OB', color: 'bg-slate-600' },
      time: '2 days ago',
      taskTitle: 'Setup profile and invite team members',
      status: 'to do',
      priority: 'low',
      cleared: false,
      category: 'later',
      description: 'Kickstart collaboration in your new ERP workspace. Complete this task by inviting your design and engineering teams.',
      comments: []
    }
  ]);

  // Selected Notification for Drawer
  const [selectedNotificationId, setSelectedNotificationId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState<string>('');

  // Channels state
  const [channels, setChannels] = useState<string[]>(['general', 'welcome', 'engineering-talk']);
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);

  // DMs state
  const [dms, setDms] = useState<{ name: string; initials: string; color: string; status: 'online' | 'offline' | 'away'; unread: number }[]>([
    { name: 'Onboarding Assistant', initials: 'OA', color: 'bg-indigo-100 text-indigo-700', status: 'online', unread: 1 },
    { name: 'Sarah Chen', initials: 'SC', color: 'bg-indigo-600 text-white', status: 'online', unread: 0 },
    { name: 'David Miller', initials: 'DM', color: 'bg-emerald-600 text-white', status: 'away', unread: 0 }
  ]);
  const [selectedDm, setSelectedDm] = useState<string | null>(null);

  // Calendar events state
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'e1', title: 'Sprint Planning', date: '2026-05-22', time: '10:00 AM', color: 'bg-blue-500', description: 'Align on tickets and milestones for Sprint 12.' },
    { id: 'e2', title: 'ERP Design Review', date: '2026-05-25', time: '02:00 PM', color: 'bg-purple-500', description: 'Review sidebar navigation designs and animation transitions.' },
    { id: 'e3', title: 'Database Migration Sync', date: '2026-05-28', time: '11:30 AM', color: 'bg-amber-500', description: 'Coordinate schema alterations for bigdata inventory tables.' }
  ]);
  const [plannerView, setPlannerView] = useState<'calendar' | 'agenda' | 'board'>('calendar');
  const [selectedDate, setSelectedDate] = useState<string>('2026-05-21');

  // AI chat state
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      content: "Hello! I am your AI Workspace Assistant. I can summarize notifications, track your tasks, search the calendar, or draft emails for you. How can I help you today?",
      timestamp: '10:46 AM'
    }
  ]);
  const [aiInput, setAiInput] = useState<string>('');
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);
  const [aiSubTab, setAiSubTab] = useState<'chat' | 'writer' | 'templates'>('chat');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Teams directory state
  const [members, setMembers] = useState<TeamMember[]>([
    { id: 'm1', name: 'Bismark Duah', email: 'bismark@bigdataerp.com', role: 'Owner', department: 'Engineering', status: 'online', initials: 'BD', avatarColor: 'bg-teal-600' },
    { id: 'm2', name: 'Sarah Chen', email: 'sarah.c@bigdataerp.com', role: 'Admin', department: 'Product', status: 'online', initials: 'SC', avatarColor: 'bg-indigo-600' },
    { id: 'm3', name: 'David Miller', email: 'david.m@bigdataerp.com', role: 'Member', department: 'Design', status: 'away', initials: 'DM', avatarColor: 'bg-emerald-600' },
    { id: 'm4', name: 'Jessica Vance', email: 'jessica.v@bigdataerp.com', role: 'Member', department: 'Marketing', status: 'offline', initials: 'JV', avatarColor: 'bg-purple-600' },
    { id: 'm5', name: 'Robert Koffi', email: 'robert.k@bigdataerp.com', role: 'Guest', department: 'Engineering', status: 'online', initials: 'RK', avatarColor: 'bg-orange-500' }
  ]);
  const [teamSubTab, setTeamSubTab] = useState<'all' | 'departments' | 'roles'>('all');
  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string | null>(null);

  // Settings Tab Selector
  const [settingsTab, setSettingsTab] = useState<'general' | 'branding' | 'billing'>('general');
  
  // Finance Sub Tab Selector
  const [financeSubTab, setFinanceSubTab] = useState<FinanceSubTab>('overview');
  const [glTab, setGlTab] = useState<'entries' | 'accounts'>('entries');

  // HCM Sub Tab Selector
  const [hcmSubTab, setHcmSubTab] = useState<HcmSubTab>('employee-records');
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  // Modals visibility states
  const [isAddChannelOpen, setIsAddChannelOpen] = useState<boolean>(false);
  const [isNewMessageOpen, setIsNewMessageOpen] = useState<boolean>(false);
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState<boolean>(false);
  const [isCreateEventOpen, setIsCreateEventOpen] = useState<boolean>(false);
  const [isInviteMemberOpen, setIsInviteMemberOpen] = useState<boolean>(false);
  const [isNewEntryOpen, setIsNewEntryOpen] = useState<boolean>(false);

  // New Entry form fields
  const [entryDate, setEntryDate] = useState<string>('2026-05-21');
  const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false);
  const [entryAccount, setEntryAccount] = useState<string>('');
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState<boolean>(false);
  const [entryDesc, setEntryDesc] = useState<string>('');
  const [entryDebit, setEntryDebit] = useState<string>('0.00');
  const [entryCredit, setEntryCredit] = useState<string>('0.00');

  // GL Filter fields
  const [isStatusFilterOpen, setIsStatusFilterOpen] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<string>('All Statuses');
  const [isDateFilterOpen, setIsDateFilterOpen] = useState<boolean>(false);
  const [dateFilter, setDateFilter] = useState<string>('All Time');

  // Invoices Module states
  const [invoiceTab, setInvoiceTab] = useState<string>('all');
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState<boolean>(false);
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [newInvoiceDate, setNewInvoiceDate] = useState<string>('2026-05-21');
  const [newInvoiceDueDate, setNewInvoiceDueDate] = useState<string>('2026-06-04');

  // Add event form fields
  const [newEventTitle, setNewEventTitle] = useState<string>('');
  const [newEventTime, setNewEventTime] = useState<string>('09:00 AM');
  const [newEventColor, setNewEventColor] = useState<string>('bg-blue-500');
  const [newEventDesc, setNewEventDesc] = useState<string>('');

  // Add task form fields
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskDesc, setNewTaskDesc] = useState<string>('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'normal' | 'high' | 'urgent'>('normal');
  const [newTaskCategory, setNewTaskCategory] = useState<'primary' | 'other' | 'later'>('primary');

  // Invite member form fields
  const [newMemberName, setNewMemberName] = useState<string>('');
  const [newMemberEmail, setNewMemberEmail] = useState<string>('');
  const [newMemberRole, setNewMemberRole] = useState<'Owner' | 'Admin' | 'Member' | 'Guest'>('Member');
  const [newMemberDept, setNewMemberDept] = useState<'Engineering' | 'Design' | 'Product' | 'Marketing' | 'HR'>('Engineering');

  // Add Channel field
  const [newChannelName, setNewChannelName] = useState<string>('');

  // New message DM field
  const [newDmName, setNewDmName] = useState<string>('');

  // Check auth and redirect if token is missing
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token && !isLoading) {
      router.push('/');
    }
  }, [isLoading, router]);

  // Scroll to bottom of AI chat when messages change
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isAiTyping]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="text-sm font-medium text-slate-500">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  // User particulars
  const userInitials = user?.name ? user.name.slice(0, 2).toUpperCase() : 'BD';
  const userName = user?.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : 'Bismark';

  // Active styles helpers
  const activeColor = themeColors[themeColor];

  // AI responses engine
  const handleSendAiMessage = (customText?: string) => {
    const query = customText || aiInput;
    if (!query.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setAiInput('');
    setIsAiTyping(true);

    // AI thinking delay
    setTimeout(() => {
      let aiContent = "";
      const lowerQuery = query.toLowerCase();

      if (lowerQuery.includes('task') || lowerQuery.includes('todo') || lowerQuery.includes('assigned')) {
        const pendingTasks = notifications.filter(n => n.status !== 'done');
        if (pendingTasks.length === 0) {
          aiContent = "You have no pending tasks! Excellent job keeping your slate clean.";
        } else {
          aiContent = `Here are your pending tasks:\n\n` + 
            pendingTasks.map((t, idx) => `${idx + 1}. **${t.taskTitle}** - Priority: *${t.priority.toUpperCase()}* | Status: *${t.status.toUpperCase()}* (${t.time})`).join('\n');
        }
      } else if (lowerQuery.includes('inbox') || lowerQuery.includes('notification') || lowerQuery.includes('summarize')) {
        const primaryNotifs = notifications.filter(n => n.category === 'primary' && !n.cleared);
        if (primaryNotifs.length === 0) {
          aiContent = "Your primary inbox notification stack is cleared.";
        } else {
          aiContent = `Here is a summary of your primary inbox notifications:\n\n` + 
            primaryNotifs.map(n => `• **${n.sender.name}** ${n.title} on task *"${n.taskTitle}"* (${n.time})`).join('\n');
        }
      } else if (lowerQuery.includes('event') || lowerQuery.includes('calendar') || lowerQuery.includes('meeting')) {
        aiContent = `You have ${events.length} events scheduled in your planner calendar:\n\n` + 
          events.map(e => `• **${e.title}** on **${e.date}** at **${e.time}** - *${e.description}*`).join('\n');
      } else if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
        aiContent = `Hi ${userName}! I hope you are having an amazing day. Let me know what information you need from Bismark's Workspace.`;
      } else if (lowerQuery.includes('email') || lowerQuery.includes('draft') || lowerQuery.includes('write')) {
        aiContent = `Here is a draft email based on your request:\n\n` +
          `**Subject:** Update regarding BigData ERP Workspace deployment\n\n` +
          `Dear Team,\n\n` +
          `I am happy to announce that the new ClickUp-inspired dashboard modules (Home/Inbox, Planner, AI Assistant, and Team Directories) are fully integrated and live.\n\n` +
          `Please log in, try out the navigation interfaces, test adding events/tasks/channels, and share your design feedback directly.\n\n` +
          `Best regards,\n` +
          `${userName}`;
      } else {
        aiContent = `I've scanned the workspace resources. You can create tasks using the **+ Create** button in the sidebar, manage events in the **Planner** calendar, chat with teammates in **Channels**, or configure branding inside the **Settings** module. Let me know if you would like me to draft anything else!`;
      }

      const aiMsg: Message = {
        id: Math.random().toString(),
        sender: 'ai',
        content: aiContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsAiTyping(false);
    }, 1200);
  };

  // Add calendar event
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;

    const newEv: CalendarEvent = {
      id: Math.random().toString(),
      title: newEventTitle,
      date: selectedDate,
      time: newEventTime,
      color: newEventColor,
      description: newEventDesc || 'No details provided.'
    };

    setEvents(prev => [...prev, newEv]);
    setNewEventTitle('');
    setNewEventDesc('');
    setIsCreateEventOpen(false);
  };

  // Add Task
  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newT: TaskNotification = {
      id: Math.random().toString(),
      title: 'created this task',
      sender: { name: userName, initials: userInitials, color: activeColor.bg },
      time: 'Just now',
      taskTitle: newTaskTitle,
      status: 'to do',
      priority: newTaskPriority,
      cleared: false,
      category: newTaskCategory,
      description: newTaskDesc || 'No description provided.',
      comments: []
    };

    setNotifications(prev => [newT, ...prev]);
    setNewTaskTitle('');
    setNewTaskDesc('');
    setNewTaskPriority('normal');
    setNewTaskCategory('primary');
    setIsCreateTaskOpen(false);
  };

  // Add Channel
  const handleAddChannel = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = newChannelName.trim().toLowerCase().replace(/\s+/g, '-');
    if (!formatted) return;

    if (!channels.includes(formatted)) {
      setChannels(prev => [...prev, formatted]);
    }
    setNewChannelName('');
    setIsAddChannelOpen(false);
    setSelectedChannel(formatted);
    setSelectedDm(null);
  };

  // Add Direct Message chat
  const handleAddDm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDmName.trim()) return;

    const initials = newDmName.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const newChat = {
      name: newDmName,
      initials,
      color: 'bg-violet-600 text-white',
      status: 'online' as const,
      unread: 0
    };

    setDms(prev => [...prev, newChat]);
    setNewDmName('');
    setIsNewMessageOpen(false);
    setSelectedDm(newDmName);
    setSelectedChannel(null);
  };

  // Invite Team Member
  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim() || !newMemberEmail.trim()) return;

    const initials = newMemberName.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const bgColors = ['bg-indigo-600', 'bg-teal-600', 'bg-rose-500', 'bg-orange-500', 'bg-violet-600', 'bg-fuchsia-600'];
    const randomColor = bgColors[Math.floor(Math.random() * bgColors.length)];

    const newM: TeamMember = {
      id: Math.random().toString(),
      name: newMemberName,
      email: newMemberEmail,
      role: newMemberRole,
      department: newMemberDept,
      status: 'online',
      initials,
      avatarColor: randomColor
    };

    setMembers(prev => [...prev, newM]);
    setNewMemberName('');
    setNewMemberEmail('');
    setNewMemberRole('Member');
    setNewMemberDept('Engineering');
    setIsInviteMemberOpen(false);
  };

  // Add comments to task details
  const handleAddComment = (taskId: string) => {
    if (!newCommentText.trim()) return;

    setNotifications(prev =>
      prev.map(t => {
        if (t.id === taskId) {
          return {
            ...t,
            comments: [
              ...t.comments,
              {
                id: Math.random().toString(),
                sender: userName,
                initials: userInitials,
                content: newCommentText,
                time: 'Just now'
              }
            ]
          };
        }
        return t;
      })
    );
    setNewCommentText('');
  };

  // Clear a notification
  const handleClearNotification = (taskId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev =>
      prev.map(t => (t.id === taskId ? { ...t, cleared: true } : t))
    );
    if (selectedNotificationId === taskId) {
      setSelectedNotificationId(null);
    }
  };

  // Update task status in drawer
  const handleUpdateStatus = (taskId: string, newStatus: 'to do' | 'in progress' | 'done') => {
    setNotifications(prev =>
      prev.map(t => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  // Update task priority in drawer
  const handleUpdatePriority = (taskId: string, newPriority: 'low' | 'normal' | 'high' | 'urgent') => {
    setNotifications(prev =>
      prev.map(t => (t.id === taskId ? { ...t, priority: newPriority } : t))
    );
  };

  // Selected Task
  const currentTask = notifications.find(t => t.id === selectedNotificationId);

  // Filter lists based on global search query
  const filteredNotifications = notifications.filter(n => {
    const isTabMatch = 
      inboxSubTab === 'cleared' ? n.cleared : (!n.cleared && n.category === inboxSubTab);
    const isSearchMatch = 
      n.taskTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.description.toLowerCase().includes(searchQuery.toLowerCase());
    return isTabMatch && isSearchMatch;
  });

  const filteredMembers = members.filter(m => {
    const deptMatch = !selectedDepartmentFilter || m.department === selectedDepartmentFilter;
    const searchMatch = 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.email.toLowerCase().includes(searchQuery.toLowerCase());
    return deptMatch && searchMatch;
  });

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Generate calendar grid dates for May 2026 (starts on Friday, has 31 days)
  const renderCalendarDays = () => {
    const totalDays = 31;
    const startOffset = 5; // Friday (Sun=0, Mon=1, Tue=2, Wed=3, Thu=4, Fri=5)
    const gridCells = [];

    // Pre-offset cells
    for (let i = 0; i < startOffset; i++) {
      gridCells.push(<div key={`empty-${i}`} className="border-b border-r border-slate-100 bg-slate-50/50 p-2 min-h-[90px]" />);
    }

    // Days in May 2026
    for (let day = 1; day <= totalDays; day++) {
      const dateStr = `2026-05-${day.toString().padStart(2, '0')}`;
      const isToday = day === 21;
      const isSelected = dateStr === selectedDate;
      
      const dayEvents = events.filter(e => e.date === dateStr);

      gridCells.push(
        <div
          key={`day-${day}`}
          onClick={() => {
            setSelectedDate(dateStr);
            setIsCreateEventOpen(true);
          }}
          className={`group flex flex-col border-b border-r border-slate-100 p-2 min-h-[90px] cursor-pointer hover:bg-slate-50 transition-all ${
            isToday ? 'bg-blue-50/30' : ''
          } ${isSelected ? 'ring-2 ring-inset ring-[#007fff]/60 bg-blue-50/10' : ''}`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`flex h-6 w-6 items-center justify-center text-xs font-semibold rounded-full ${
                isToday
                  ? `${activeColor.bg} text-white`
                  : isSelected
                  ? 'bg-slate-200 text-slate-800'
                  : 'text-slate-600'
              }`}
            >
              {day}
            </span>
            <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
              + Event
            </span>
          </div>

          <div className="mt-1 flex flex-col gap-1 overflow-y-auto no-scrollbar">
            {dayEvents.map(e => (
              <div
                key={e.id}
                onClick={(ev) => {
                  ev.stopPropagation();
                  setSelectedDate(e.date);
                  // Quick alert details
                  alert(`Event: ${e.title}\nTime: ${e.time}\n\nDescription: ${e.description}`);
                }}
                className={`flex flex-col rounded px-1.5 py-0.5 text-[10px] font-medium text-white truncate transition-all shadow-sm ${e.color} hover:brightness-95`}
                title={`${e.title} at ${e.time}`}
              >
                <div className="truncate font-semibold">{e.title}</div>
                <div className="text-[8px] opacity-80">{e.time}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Remaining slots to fill the 7-column layout (total 6 rows * 7 cols = 42 cells)
    const remainingSlots = 42 - (startOffset + totalDays);
    for (let i = 0; i < remainingSlots; i++) {
      gridCells.push(<div key={`empty-end-${i}`} className="border-b border-r border-slate-100 bg-slate-50/50 p-2 min-h-[90px]" />);
    }

    return gridCells;
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* 1. LEFT MODULE RAIL */}
      <style>{`
        .srail-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          width: 100%;
          padding: 10px 6px 9px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          background: transparent;
          color: rgba(140,170,220,0.65);
          transition: background 0.18s ease, color 0.18s ease;
          position: relative;
          flex-shrink: 0;
        }
        .srail-btn:hover {
          background: rgba(255,255,255,0.07);
          color: rgba(210,228,255,0.92);
        }
        .srail-btn.active {
          background: rgba(124,153,255,0.14);
          color: #e8efff;
        }
        .srail-btn.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 18%;
          height: 64%;
          width: 3px;
          border-radius: 0 3px 3px 0;
          background: #7c9fff;
          transition: all 0.2s;
        }
        .srail-btn.hcm-active.active {
          background: rgba(124, 58, 237, 0.18) !important;
          color: #f3e8ff !important;
        }
        .srail-btn.hcm-active.active::before {
          background: #7C3AED !important;
        }
        .srail-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.01em;
          line-height: 1.1;
          text-align: center;
        }
        .srail-btn.active .srail-label {
          font-weight: 700;
          color: #fff;
        }
        .srail-badge {
          position: absolute;
          top: 5px;
          right: 7px;
          min-width: 15px;
          height: 15px;
          border-radius: 99px;
          background: #ef4444;
          color: #fff;
          font-size: 8.5px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 3px;
        }
        .srail-divider {
          width: calc(100% - 20px);
          height: 1px;
          background: rgba(255,255,255,0.07);
          margin: 6px 10px;
          flex-shrink: 0;
        }
        .srail-section-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 6px 10px 5px;
          cursor: pointer;
          border-radius: 8px;
          border: none;
          background: transparent;
          flex-shrink: 0;
          transition: background 0.15s;
        }
        .srail-section-toggle:hover {
          background: rgba(255,255,255,0.05);
        }
        .srail-section-label {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          transition: color 0.15s;
        }
        .srail-section-toggle:hover .srail-section-label {
          color: rgba(255,255,255,0.5);
        }
        .srail-chevron {
          color: rgba(255,255,255,0.25);
          transition: transform 0.28s cubic-bezier(0.4,0,0.2,1), color 0.15s;
          flex-shrink: 0;
        }
        .srail-section-toggle:hover .srail-chevron {
          color: rgba(255,255,255,0.5);
        }
        .srail-chevron.open {
          transform: rotate(180deg);
        }
        .srail-modules-list {
          overflow: hidden;
          transition: max-height 0.32s cubic-bezier(0.4,0,0.2,1), opacity 0.28s ease;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .srail-modules-list.expanded {
          max-height: 600px;
          opacity: 1;
        }
        .srail-modules-list.collapsed {
          max-height: 0;
          opacity: 0;
          pointer-events: none;
        }
      `}</style>

      <aside style={{
        width: '80px',
        background: '#0d1b2e',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '12px',
        paddingBottom: '16px',
        flexShrink: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        scrollbarWidth: 'none',
        zIndex: 10,
      }}>

        {/* Logo */}
        <div style={{ marginBottom: '14px', width: '100%', display: 'flex', justifyContent: 'center', padding: '0 12px' }}>
          <div style={{
            width: 44, height: 44,
            borderRadius: 12,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.09)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <Image src="/logo.png" alt="Logo" width={28} height={28} priority />
          </div>
        </div>

        <div className="srail-divider" />

        {/* Nav items */}
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', padding: '0 7px', gap: '2px', marginTop: '4px' }}>

          {/* Home — always visible */}
          <button
            className={`srail-btn${activeModule === 'home' ? ' active' : ''}`}
            onClick={() => { setActiveModule('home'); setSelectedChannel(null); setSelectedDm(null); }}
          >
            <Home size={19} strokeWidth={2} />
            <span className="srail-label">Home</span>
            {notifications.filter(n => !n.cleared && n.category === 'primary').length > 0 && (
              <span className="srail-badge">
                {notifications.filter(n => !n.cleared && n.category === 'primary').length}
              </span>
            )}
          </button>

          <div className="srail-divider" style={{ margin: '8px 0' }} />

          {/* Modules collapsible header */}
          <button
            className="srail-section-toggle"
            onClick={() => setModulesExpanded(prev => !prev)}
            title={modulesExpanded ? 'Collapse modules' : 'Expand modules'}
          >
            <span className="srail-section-label">Modules</span>
            <ChevronDown size={11} className={`srail-chevron${modulesExpanded ? ' open' : ''}`} />
          </button>

          {/* Animated modules list */}
          <div className={`srail-modules-list${modulesExpanded ? ' expanded' : ' collapsed'}`}>
            {([
              { key: 'finance',        icon: <DollarSign    size={18} strokeWidth={1.9} />, label: 'Finance'  },
              { key: 'hcm',           icon: <Briefcase     size={18} strokeWidth={1.9} />, label: 'HCM'      },
              { key: 'projects',      icon: <FolderKanban  size={18} strokeWidth={1.9} />, label: 'Projects' },
              { key: 'procurement',   icon: <ShoppingCart  size={18} strokeWidth={1.9} />, label: 'Procure'  },
              { key: 'sales',         icon: <BarChart3     size={18} strokeWidth={1.9} />, label: 'Sales'    },
              { key: 'it-asset',      icon: <Monitor       size={18} strokeWidth={1.9} />, label: 'IT Asset' },
              { key: 'risk',          icon: <Shield        size={18} strokeWidth={1.9} />, label: 'Risk'     },
              { key: 'documents',     icon: <BookOpen      size={18} strokeWidth={1.9} />, label: 'Docs'     },
              { key: 'communication', icon: <MessagesSquare size={18} strokeWidth={1.9} />, label: 'Comms'  },
            ] as { key: typeof activeModule; icon: React.ReactNode; label: string }[]).map(({ key, icon, label }) => (
              <button
                key={key}
                className={`srail-btn${activeModule === key ? ' active' : ''}${key === 'hcm' ? ' hcm-active' : ''}`}
                onClick={() => { setActiveModule(key); setSelectedChannel(null); setSelectedDm(null); }}
              >
                {icon}
                <span className="srail-label">{label}</span>
              </button>
            ))}
          </div>

        </div>
      </aside>



      {/* 2. DYNAMIC MODULE NAVIGATION SIDEBAR (PREMIUM WORKSPACE) */}
      <aside className="flex w-[250px] flex-shrink-0 flex-col justify-between border-r border-slate-200/70 bg-[#fbfbfc] text-slate-700">
        
        {/* Top Section */}
        <div className="flex flex-col overflow-y-auto no-scrollbar">
          
          {/* Workspace Selector Dropdown Header */}
          <div className="relative px-3 py-3">
            <button
              onClick={() => setWorkspaceOpen(!workspaceOpen)}
              className="group flex w-full items-center justify-between gap-2 rounded-lg p-1.5 text-left transition-all hover:bg-slate-100/70"
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-indigo-700 font-bold text-white text-xs shadow-sm ring-1 ring-black/10">
                  {userInitials}
                </div>
                <span className="truncate text-[13px] font-semibold text-slate-800 tracking-tight">
                  {workspaceName}
                </span>
              </div>
              <div className="flex h-5 w-5 items-center justify-center rounded bg-transparent group-hover:bg-slate-200/50 transition-colors">
                <ChevronDown size={13} className="text-slate-400 flex-shrink-0" strokeWidth={2.5} />
              </div>
            </button>

            {workspaceOpen && (
              <div className="absolute left-4 right-4 top-12 z-50 mt-1 rounded-lg border border-slate-200 bg-white p-1 shadow-none animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Workspaces
                </div>
                <button className="flex w-full items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-left text-xs font-medium text-slate-800">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-teal-600 font-bold text-white text-[10px]">
                    {userInitials}
                  </div>
                  {workspaceName}
                </button>
                <div className="my-1 h-[1px] bg-slate-100" />
                <button
                  onClick={() => {
                    const newTitle = prompt("Enter new workspace name:", workspaceName);
                    if (newTitle) setWorkspaceName(newTitle);
                    setWorkspaceOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs text-slate-500 hover:bg-slate-50"
                >
                  <Settings size={14} />
                  Rename Workspace
                </button>
              </div>
            )}
          </div>

          {/* DYNAMIC NAVIGATION CONTENT BASED ON ACTIVE GLOBAL MODULE */}
          
          {/* A. HOME NAVIGATION SUB-SIDEBAR */}
          {activeModule === 'home' && (
            <>
              {/* Action button: Create Task */}
              <div className="px-4 py-3">
                <button
                  onClick={() => setIsCreateTaskOpen(true)}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-full ${activeColor.bg} py-2 px-4 text-xs font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
                >
                  <Plus size={16} strokeWidth={2.5} />
                  Create Task
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-0.5 px-2">
                {/* Inbox */}
                <button
                  onClick={() => {
                    setActiveNavTab('inbox');
                    setSelectedChannel(null);
                    setSelectedDm(null);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    activeNavTab === 'inbox' && !selectedChannel && !selectedDm
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Inbox size={15} className={activeNavTab === 'inbox' && !selectedChannel && !selectedDm ? activeColor.text : 'text-slate-400'} />
                  <span>Inbox</span>
                  {notifications.filter(n => !n.cleared && n.category === 'primary').length > 0 && (
                    <span className={`ml-auto flex h-[16px] min-w-[16px] items-center justify-center rounded-full ${activeColor.bg} px-1 text-[9px] font-bold text-white`}>
                      {notifications.filter(n => !n.cleared && n.category === 'primary').length}
                    </span>
                  )}
                </button>

                {/* Replies */}
                <button
                  onClick={() => {
                    setActiveNavTab('replies');
                    setSelectedChannel(null);
                    setSelectedDm(null);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    activeNavTab === 'replies' && !selectedChannel && !selectedDm
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <CornerUpLeft size={15} className={activeNavTab === 'replies' && !selectedChannel && !selectedDm ? activeColor.text : 'text-slate-400'} />
                  <span>Replies</span>
                </button>

                {/* Assigned Comments */}
                <button
                  onClick={() => {
                    setActiveNavTab('comments');
                    setSelectedChannel(null);
                    setSelectedDm(null);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    activeNavTab === 'comments' && !selectedChannel && !selectedDm
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <MessageSquare size={15} className={activeNavTab === 'comments' && !selectedChannel && !selectedDm ? activeColor.text : 'text-slate-400'} />
                  <span>Assigned Comments</span>
                </button>

                {/* My Tasks */}
                <button
                  onClick={() => {
                    setActiveNavTab('tasks');
                    setSelectedChannel(null);
                    setSelectedDm(null);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    activeNavTab === 'tasks' && !selectedChannel && !selectedDm
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <CheckSquare size={15} className={activeNavTab === 'tasks' && !selectedChannel && !selectedDm ? activeColor.text : 'text-slate-400'} />
                  <span>My Tasks</span>
                </button>
              </nav>

              <div className="my-2 h-[1px] bg-slate-200 px-4" />

              {/* Favorites Accordion */}
              <div className="flex flex-col px-2">
                <button
                  onClick={() => setSpacesExpanded(!spacesExpanded)}
                  className="flex items-center justify-between rounded px-2 py-1.5 text-left text-[11px] font-bold text-slate-400 hover:text-slate-700 transition-all"
                >
                  <span className="uppercase tracking-wider">Favorites</span>
                  <ChevronRight size={12} className={`transition-all ${spacesExpanded ? 'rotate-90' : ''}`} />
                </button>
                
                {spacesExpanded && (
                  <div className="flex flex-col pl-3 pr-1 py-1 gap-1 text-[11.5px] text-slate-500">
                    <button
                      onClick={() => {
                        setSelectedNotificationId('n1');
                        setActiveNavTab('inbox');
                        setSelectedChannel(null);
                        setSelectedDm(null);
                      }}
                      className="flex items-center gap-1.5 py-1 px-2 rounded hover:bg-slate-100 text-left truncate hover:text-slate-800"
                    >
                      ⭐️ API Integration Plan
                    </button>
                    <button
                      onClick={() => {
                        setSelectedNotificationId('n2');
                        setActiveNavTab('inbox');
                        setSelectedChannel(null);
                        setSelectedDm(null);
                      }}
                      className="flex items-center gap-1.5 py-1 px-2 rounded hover:bg-slate-100 text-left truncate hover:text-slate-800"
                    >
                      ⭐️ Dashboard Animation
                    </button>
                  </div>
                )}
              </div>

              {/* Channels Accordion */}
              <div className="flex flex-col px-2 mt-2">
                <button
                  onClick={() => setChannelsExpanded(!channelsExpanded)}
                  className="flex items-center justify-between rounded px-2 py-1.5 text-left text-[11px] font-bold text-slate-400 hover:text-slate-700 transition-all"
                >
                  <span className="uppercase tracking-wider">Channels</span>
                  <ChevronRight size={12} className={`transition-all ${channelsExpanded ? 'rotate-90' : ''}`} />
                </button>

                {channelsExpanded && (
                  <div className="flex flex-col gap-0.5 mt-0.5">
                    {channels.map((chan) => (
                      <button
                        key={chan}
                        onClick={() => {
                          setSelectedChannel(chan);
                          setSelectedDm(null);
                        }}
                        className={`flex items-center gap-2 rounded px-3 py-1.5 text-left text-xs transition-all truncate ${
                          selectedChannel === chan
                            ? 'bg-slate-200/80 text-slate-900 font-semibold'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <Hash size={13} className={selectedChannel === chan ? activeColor.text : 'text-slate-400'} />
                        <span className="truncate">{chan}</span>
                      </button>
                    ))}
                    <button
                      onClick={() => setIsAddChannelOpen(true)}
                      className={`flex items-center gap-2 rounded px-3 py-1.5 text-left text-xs ${activeColor.text} hover:bg-slate-100 font-semibold transition-all`}
                    >
                      <Plus size={13} />
                      <span>Add Channel</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Direct Messages Accordion */}
              <div className="flex flex-col px-2 mt-3 mb-6">
                <button
                  onClick={() => setDmsExpanded(!dmsExpanded)}
                  className="flex items-center justify-between rounded px-2 py-1.5 text-left text-[11px] font-bold text-slate-400 hover:text-slate-700 transition-all"
                >
                  <span className="uppercase tracking-wider">Direct Messages</span>
                  <ChevronRight size={12} className={`transition-all ${dmsExpanded ? 'rotate-90' : ''}`} />
                </button>

                {dmsExpanded && (
                  <div className="flex flex-col gap-0.5 mt-0.5">
                    {dms.map((dmItem) => (
                      <button
                        key={dmItem.name}
                        onClick={() => {
                          setSelectedDm(dmItem.name);
                          setSelectedChannel(null);
                          // Clear mock unread badge
                          setDms(prev => prev.map(d => d.name === dmItem.name ? { ...d, unread: 0 } : d));
                        }}
                        className={`flex w-full items-center justify-between rounded px-3 py-1.5 text-left text-xs transition-all ${
                          selectedDm === dmItem.name
                            ? 'bg-slate-200/80 text-slate-900 font-semibold'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`relative flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${dmItem.color} text-[10px] font-bold`}>
                            {dmItem.initials}
                            {dmItem.status === 'online' && (
                              <span className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full bg-emerald-500 ring-1 ring-white" />
                            )}
                            {dmItem.status === 'away' && (
                              <span className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full bg-amber-400 ring-1 ring-white" />
                            )}
                            {dmItem.status === 'offline' && (
                              <span className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full bg-slate-300 ring-1 ring-white" />
                            )}
                          </div>
                          <span className="truncate">{dmItem.name}</span>
                        </div>
                        {dmItem.unread > 0 && (
                          <span className="flex h-[16px] w-[16px] flex-shrink-0 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                            {dmItem.unread}
                          </span>
                        )}
                      </button>
                    ))}
                    <button
                      onClick={() => setIsNewMessageOpen(true)}
                      className={`flex items-center gap-2 rounded px-3 py-1.5 text-left text-xs ${activeColor.text} hover:bg-slate-100 font-semibold transition-all`}
                    >
                      <Plus size={13} />
                      <span>New Message</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* B. PLANNER NAVIGATION SUB-SIDEBAR */}
          {activeModule === 'planner' && (
            <>
              <div className="px-4 py-3">
                <button
                  onClick={() => setIsCreateEventOpen(true)}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-full ${activeColor.bg} py-2 px-4 text-xs font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
                >
                  <Plus size={16} strokeWidth={2.5} />
                  Add Event
                </button>
              </div>

              <nav className="flex flex-col gap-0.5 px-2">
                <button
                  onClick={() => setPlannerView('calendar')}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    plannerView === 'calendar'
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <CalendarIcon size={15} className={plannerView === 'calendar' ? activeColor.text : 'text-slate-400'} />
                  <span>Calendar Grid</span>
                </button>

                <button
                  onClick={() => setPlannerView('agenda')}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    plannerView === 'agenda'
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Clock size={15} className={plannerView === 'agenda' ? activeColor.text : 'text-slate-400'} />
                  <span>Agenda List</span>
                </button>
              </nav>

              <div className="my-2 h-[1px] bg-slate-200 px-4" />

              <div className="px-4 py-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">My Calendars</div>
                <div className="flex flex-col gap-2 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600 hover:text-slate-800">
                    <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-500 focus:ring-blue-400" />
                    <span>Workspace Milestones</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600 hover:text-slate-800">
                    <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-500 focus:ring-blue-400" />
                    <span>Assigned Tasks Sync</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600 hover:text-slate-800">
                    <input type="checkbox" className="rounded border-slate-300 text-blue-500 focus:ring-blue-400" />
                    <span>Holidays (Ghana)</span>
                  </label>
                </div>
              </div>
            </>
          )}

          {/* C. AI BRAIN NAVIGATION SUB-SIDEBAR */}
          {activeModule === 'ai' && (
            <>
              <div className="px-4 py-3">
                <button
                  onClick={() => {
                    setMessages([
                      {
                        id: 'm1',
                        sender: 'ai',
                        content: `Chat session reset. Hello ${userName}! Ask me anything about your current tasks, calendar events, or workspace members.`,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      }
                    ]);
                  }}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white py-2 px-4 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-all`}
                >
                  <Plus size={16} />
                  New Chat
                </button>
              </div>

              <nav className="flex flex-col gap-0.5 px-2">
                <button
                  onClick={() => setAiSubTab('chat')}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    aiSubTab === 'chat'
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Sparkles size={15} className={aiSubTab === 'chat' ? activeColor.text : 'text-slate-400'} />
                  <span>AI Copilot Chat</span>
                </button>

                <button
                  onClick={() => setAiSubTab('writer')}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    aiSubTab === 'writer'
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Layers size={15} className={aiSubTab === 'writer' ? activeColor.text : 'text-slate-400'} />
                  <span>Document Writer</span>
                </button>
              </nav>

              <div className="my-2 h-[1px] bg-slate-200 px-4" />

              <div className="px-4 py-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Prompt Templates</div>
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => handleSendAiMessage('Draft a weekly progress report')}
                    className="text-left text-xs text-slate-600 hover:text-slate-900 p-1.5 rounded hover:bg-slate-100 truncate"
                  >
                    📝 Weekly report
                  </button>
                  <button
                    onClick={() => handleSendAiMessage('Write a task breakdown for a database setup')}
                    className="text-left text-xs text-slate-600 hover:text-slate-900 p-1.5 rounded hover:bg-slate-100 truncate"
                  >
                    🛠 Tech task breakdown
                  </button>
                  <button
                    onClick={() => handleSendAiMessage('Summarize my notifications')}
                    className="text-left text-xs text-slate-600 hover:text-slate-900 p-1.5 rounded hover:bg-slate-100 truncate"
                  >
                    ⚡ Summarize inbox
                  </button>
                </div>
              </div>
            </>
          )}

          {/* D. TEAMS NAVIGATION SUB-SIDEBAR */}
          {activeModule === 'teams' && (
            <>
              <div className="px-4 py-3">
                <button
                  onClick={() => setIsInviteMemberOpen(true)}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-full ${activeColor.bg} py-2 px-4 text-xs font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
                >
                  <UserPlus size={16} />
                  Invite Member
                </button>
              </div>

              <nav className="flex flex-col gap-0.5 px-2">
                <button
                  onClick={() => {
                    setTeamSubTab('all');
                    setSelectedDepartmentFilter(null);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    teamSubTab === 'all' && !selectedDepartmentFilter
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Users size={15} className={teamSubTab === 'all' && !selectedDepartmentFilter ? activeColor.text : 'text-slate-400'} />
                  <span>All Members Directory</span>
                </button>
              </nav>

              <div className="my-2 h-[1px] bg-slate-200 px-4" />

              <div className="px-4 py-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Departments</div>
                <div className="flex flex-col gap-1">
                  {['Engineering', 'Design', 'Product', 'Marketing', 'HR'].map((dept) => (
                    <button
                      key={dept}
                      onClick={() => {
                        setTeamSubTab('all');
                        setSelectedDepartmentFilter(dept);
                      }}
                      className={`text-left text-xs p-1.5 rounded transition-all truncate flex items-center justify-between ${
                        selectedDepartmentFilter === dept
                          ? 'bg-slate-200 text-slate-900 font-semibold'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{dept}</span>
                      <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 rounded-full">
                        {members.filter(m => m.department === dept).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* G. HCM NAVIGATION SUB-SIDEBAR */}
          {activeModule === 'hcm' && (
            <>
              <div className="px-5 pt-5 pb-3">
                <h2 className="text-[14px] font-bold text-slate-800 tracking-tight">HCM</h2>
                <p className="text-[10.5px] text-slate-400 mt-0.5 font-mono">Operations & People</p>
              </div>

              <div className="flex flex-col gap-5 px-3 pb-6">

                {/* Section: People */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 pb-1.5 text-[10.5px] font-bold text-slate-400 uppercase tracking-[0.06em] font-mono">People</div>
                  {[
                    { id: 'employee-records', icon: <Users size={14} strokeWidth={2.2} />, label: 'Employee Records' },
                    { id: 'recruitment', icon: <UserPlus size={14} strokeWidth={2.2} />, label: 'Recruitment' },
                    { id: 'performance', icon: <BarChart3 size={14} strokeWidth={2.2} />, label: 'Performance' },
                    { id: 'learning', icon: <BookOpen size={14} strokeWidth={2.2} />, label: 'Learning & Dev' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setHcmSubTab(item.id as HcmSubTab)}
                      className={`group flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12.5px] transition-all border ${
                        hcmSubTab === item.id
                          ? 'bg-[#F3E8FF] text-[#6D28D9] font-bold border-[#DDD6FE]'
                          : 'text-[#64748B] hover:bg-[#FAF5FF] hover:text-[#7C3AED] border-transparent font-medium'
                      }`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: hcmSubTab === item.id ? 'text-[#7C3AED]' : 'text-slate-400 group-hover:text-[#7C3AED] transition-colors',
                      })}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                {/* Section: Time & Attendance */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 pb-1.5 text-[10.5px] font-bold text-slate-400 uppercase tracking-[0.06em] font-mono">Time & Pay</div>
                  {[
                    { id: 'payroll', icon: <DollarSign size={14} strokeWidth={2.2} />, label: 'Payroll' },
                    { id: 'leave', icon: <CalendarIcon size={14} strokeWidth={2.2} />, label: 'Leave Management' },
                    { id: 'attendance', icon: <CheckCircle size={14} strokeWidth={2.2} />, label: 'Attendance' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setHcmSubTab(item.id as HcmSubTab)}
                      className={`group flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12.5px] transition-all border ${
                        hcmSubTab === item.id
                          ? 'bg-[#F3E8FF] text-[#6D28D9] font-bold border-[#DDD6FE]'
                          : 'text-[#64748B] hover:bg-[#FAF5FF] hover:text-[#7C3AED] border-transparent font-medium'
                      }`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: hcmSubTab === item.id ? 'text-[#7C3AED]' : 'text-slate-400 group-hover:text-[#7C3AED] transition-colors',
                      })}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                {/* Section: Self Service */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 pb-1.5 text-[10.5px] font-bold text-slate-400 uppercase tracking-[0.06em] font-mono">Portal</div>
                  {[
                    { id: 'self-service', icon: <Monitor size={14} strokeWidth={2.2} />, label: 'Employee Self-Service' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setHcmSubTab(item.id as HcmSubTab)}
                      className={`group flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12.5px] transition-all border ${
                        hcmSubTab === item.id
                          ? 'bg-[#F3E8FF] text-[#6D28D9] font-bold border-[#DDD6FE]'
                          : 'text-[#64748B] hover:bg-[#FAF5FF] hover:text-[#7C3AED] border-transparent font-medium'
                      }`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: hcmSubTab === item.id ? 'text-[#7C3AED]' : 'text-slate-400 group-hover:text-[#7C3AED] transition-colors',
                      })}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

              </div>
            </>
          )}

          {/* F. FINANCE NAVIGATION SUB-SIDEBAR */}
          {activeModule === 'finance' && (
            <>
              <div className="px-5 pt-5 pb-3">
                <h2 className="text-[14px] font-bold text-slate-800 tracking-tight">Finance</h2>
              </div>

              <div className="flex flex-col gap-5 px-3 pb-6">
                
                {/* Section: Core */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 pb-1.5 text-[10.5px] font-bold text-slate-400 uppercase tracking-[0.06em]">Core</div>
                  {[
                    { id: 'overview', icon: <BarChart3 size={14} strokeWidth={2.2} />, label: 'Overview' },
                    { id: 'general-ledger', icon: <BookOpen size={14} strokeWidth={2.2} />, label: 'General Ledger' },
                    { id: 'chart-of-accounts', icon: <Layers size={14} strokeWidth={2.2} />, label: 'Chart of Accounts' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setFinanceSubTab(item.id as FinanceSubTab)}
                      className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[12.5px] transition-all ${
                        financeSubTab === item.id
                          ? 'bg-white text-slate-900 font-semibold shadow-sm ring-1 ring-slate-200/80'
                          : 'text-slate-600 hover:bg-slate-100/60 font-medium'
                      }`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: financeSubTab === item.id ? activeColor.text : 'text-slate-400 group-hover:text-slate-600 transition-colors',
                      })}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                {/* Section: Payables & Receivables */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 pb-1.5 text-[10.5px] font-bold text-slate-400 uppercase tracking-[0.06em]">Payables & Receivables</div>
                  {[
                    { id: 'invoices', icon: <DollarSign size={14} strokeWidth={2.2} />, label: 'Invoices' },
                    { id: 'payments', icon: <ShoppingCart size={14} strokeWidth={2.2} />, label: 'Payments' },
                    { id: 'expenses', icon: <Briefcase size={14} strokeWidth={2.2} />, label: 'Expenses' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setFinanceSubTab(item.id as FinanceSubTab)}
                      className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[12.5px] transition-all ${
                        financeSubTab === item.id
                          ? 'bg-white text-slate-900 font-semibold shadow-sm ring-1 ring-slate-200/80'
                          : 'text-slate-600 hover:bg-slate-100/60 font-medium'
                      }`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: financeSubTab === item.id ? activeColor.text : 'text-slate-400 group-hover:text-slate-600 transition-colors',
                      })}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                {/* Section: Planning & Compliance */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 pb-1.5 text-[10.5px] font-bold text-slate-400 uppercase tracking-[0.06em]">Planning & Compliance</div>
                  {[
                    { id: 'budgets', icon: <FolderKanban size={14} strokeWidth={2.2} />, label: 'Budgets' },
                    { id: 'taxes', icon: <Shield size={14} strokeWidth={2.2} />, label: 'Taxes' },
                    { id: 'reports', icon: <BarChart3 size={14} strokeWidth={2.2} />, label: 'Reports' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setFinanceSubTab(item.id as FinanceSubTab)}
                      className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[12.5px] transition-all ${
                        financeSubTab === item.id
                          ? 'bg-white text-slate-900 font-semibold shadow-sm ring-1 ring-slate-200/80'
                          : 'text-slate-600 hover:bg-slate-100/60 font-medium'
                      }`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: financeSubTab === item.id ? activeColor.text : 'text-slate-400 group-hover:text-slate-600 transition-colors',
                      })}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

              </div>
            </>
          )}

          {/* E. SETTINGS NAVIGATION SUB-SIDEBAR */}
          {activeModule === 'settings' && (
            <>
              <div className="px-4 py-3">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">System Settings</div>
              </div>

              <nav className="flex flex-col gap-0.5 px-2">
                <button
                  onClick={() => setSettingsTab('general')}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    settingsTab === 'general'
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Settings size={15} className={settingsTab === 'general' ? activeColor.text : 'text-slate-400'} />
                  <span>General Config</span>
                </button>

                <button
                  onClick={() => setSettingsTab('branding')}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    settingsTab === 'branding'
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Sliders size={15} className={settingsTab === 'branding' ? activeColor.text : 'text-slate-400'} />
                  <span>Branding & Themes</span>
                </button>

                <button
                  onClick={() => setSettingsTab('billing')}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                    settingsTab === 'billing'
                      ? 'bg-slate-200/80 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Shield size={15} className={settingsTab === 'billing' ? activeColor.text : 'text-slate-400'} />
                  <span>Billing & Subscription</span>
                </button>
              </nav>
            </>
          )}

        </div>

        {/* Sub-Nav Bottom Footer */}
        <div className="border-t border-slate-200 p-2.5 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded px-2.5 py-1.5 hover:bg-slate-200/70 hover:text-slate-800 transition-all font-medium"
          >
            <LogOut size={14} />
            <span>Log out</span>
          </button>
          
          <button
            onClick={() => alert('BigData ERP clickup client support is available 24/7.')}
            className="rounded-full p-1.5 hover:bg-slate-200/70 text-slate-400 hover:text-slate-600 transition-all"
          >
            <HelpCircle size={15} />
          </button>
        </div>

      </aside>

      {/* 3. DYNAMIC MAIN WORKSPACE PANEL */}
      <main className="flex flex-1 flex-col overflow-hidden bg-white">
        
        {/* Universal Top Header */}
        <header className="flex h-[48px] flex-shrink-0 items-center justify-between border-b border-slate-200 px-6 bg-white z-10">
          
          {/* Left panel title */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-700 capitalize">
              {selectedChannel ? `#${selectedChannel}` : selectedDm ? `Chat: ${selectedDm}` : activeModule}
            </span>
          </div>

          {/* Center search bar */}
          <div className="relative w-[340px] max-w-full">
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <Search size={14} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search in ${activeModule}...`}
              className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-xs text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            
            {/* Check In / Out */}
            <CheckInButton userId={user?.email || 'user'} userName={userName} />

            {/* Notification Bell */}
            <button className="relative rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all">
              <Bell size={16} />
              {notifications.filter(n => !n.cleared).length > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-rose-500 ring-1 ring-white" />
              )}
            </button>

            {/* Quick settings gear */}
            <button
              onClick={() => setActiveModule('settings')}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all"
            >
              <Settings size={16} />
            </button>

            {/* Avatar Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-600 font-bold text-white text-xs ring-2 ring-transparent hover:ring-slate-200 transition-all"
              >
                {userInitials}
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 z-50 rounded-lg border border-slate-200 bg-white p-1 shadow-none animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-slate-800">{userName}</p>
                    <p className="text-[10px] text-slate-400 truncate">{user?.email || 'bismark@bigdataerp.com'}</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveModule('settings');
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-xs text-slate-600 hover:bg-slate-50"
                  >
                    <Settings size={14} />
                    Profile settings
                  </button>
                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 font-medium"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                </div>
              )}
            </div>

          </div>

        </header>

        {/* CONTROLLER SECTION: RENDER DYNAMIC MODULE PANELS */}

        {/* -------------------- MAIN PANEL A: CHANNELS / DM INTERACTIVE CHAT -------------------- */}
        {(selectedChannel || selectedDm) ? (
          <section className="flex flex-1 flex-col overflow-hidden bg-slate-50">
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 font-bold">
                  {selectedChannel ? '#' : 'DM'}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    {selectedChannel ? `Welcome to #${selectedChannel}` : `Conversation with ${selectedDm}`}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedChannel ? 'This is the start of this workspace channel history.' : 'Send direct messages securely in your organization.'}
                  </p>
                </div>
              </div>

              {/* Dummy messages list */}
              <div className="flex flex-col gap-3 mt-4">
                <div className="flex gap-3 items-start">
                  <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold">OA</div>
                  <div className="bg-white p-3 rounded-r-xl rounded-bl-xl border border-slate-100 shadow-sm max-w-[70%]">
                    <p className="text-xs text-slate-800">Hello team! Feel free to converse, assign tasks, and share files directly here.</p>
                    <span className="text-[9px] text-slate-400 mt-1 block">10:46 AM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-white border-t border-slate-200">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Message sent successfully (mock action)');
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder={selectedChannel ? `Message #${selectedChannel}` : `Message ${selectedDm}`}
                  className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-xs focus:border-blue-400 outline-none"
                />
                <button type="submit" className={`p-2 rounded-lg ${activeColor.bg} text-white`}>
                  <Send size={14} />
                </button>
              </form>
            </div>
          </section>
        ) : (
          <>
            {/* -------------------- MAIN PANEL B: HOME / INBOX MODULE -------------------- */}
            {activeModule === 'home' && (
              <div className="flex flex-1 overflow-hidden relative">
                
                <div className="flex flex-1 flex-col overflow-hidden">
                  {/* Tab Headers bar */}
                  <section className="flex flex-col border-b border-slate-200 bg-white">
                    <div className="flex h-11 items-center justify-between px-6">
                      
                      {/* Tabs List */}
                      <div className="flex h-full items-end gap-6 text-xs font-semibold text-slate-500">
                        
                        {/* Primary Tab */}
                        <button
                          onClick={() => setInboxSubTab('primary')}
                          className={`relative pb-3 flex items-center gap-1.5 border-b-2 px-1 transition-all ${
                            inboxSubTab === 'primary'
                              ? `border-[#007fff] text-slate-800`
                              : 'border-transparent hover:text-slate-800'
                          }`}
                        >
                          <span>Primary</span>
                          {notifications.filter(n => !n.cleared && n.category === 'primary').length > 0 && (
                            <span className="h-4 w-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                              {notifications.filter(n => !n.cleared && n.category === 'primary').length}
                            </span>
                          )}
                        </button>

                        {/* Other Tab */}
                        <button
                          onClick={() => setInboxSubTab('other')}
                          className={`relative pb-3 flex items-center gap-1.5 border-b-2 px-1 transition-all ${
                            inboxSubTab === 'other'
                              ? `border-[#007fff] text-slate-800`
                              : 'border-transparent hover:text-slate-800'
                          }`}
                        >
                          <span>Other</span>
                          {notifications.filter(n => !n.cleared && n.category === 'other').length > 0 && (
                            <span className="h-4 w-4 bg-slate-400 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                              {notifications.filter(n => !n.cleared && n.category === 'other').length}
                            </span>
                          )}
                        </button>

                        {/* Later Tab */}
                        <button
                          onClick={() => setInboxSubTab('later')}
                          className={`relative pb-3 flex items-center gap-1.5 border-b-2 px-1 transition-all ${
                            inboxSubTab === 'later'
                              ? `border-[#007fff] text-slate-800`
                              : 'border-transparent hover:text-slate-800'
                          }`}
                        >
                          <span>Later</span>
                        </button>

                        {/* Cleared Tab */}
                        <button
                          onClick={() => setInboxSubTab('cleared')}
                          className={`relative pb-3 flex items-center gap-1.5 border-b-2 px-1 transition-all ${
                            inboxSubTab === 'cleared'
                              ? `border-[#007fff] text-slate-800`
                              : 'border-transparent hover:text-slate-800'
                          }`}
                        >
                          <span>Cleared</span>
                        </button>

                      </div>

                      {/* Tab Right Controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => alert('Filtering options loaded.')}
                          className="flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 py-1 px-2.5 text-xs text-slate-600 hover:bg-slate-100 transition-all font-medium"
                        >
                          <Filter size={12} />
                          <span>Filter</span>
                        </button>
                      </div>

                    </div>
                  </section>

                  {/* Notifications list / tasks */}
                  <section className="flex-1 overflow-y-auto bg-[#fafbfc] px-6 py-6">
                    {filteredNotifications.length === 0 ? (
                      <div className="mx-auto max-w-[600px] text-center mt-20 flex flex-col items-center">
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-100 shadow-sm text-indigo-600 animate-bounce">
                          <Inbox size={26} />
                        </div>
                        <h2 className="mt-6 text-[15px] font-bold text-slate-800">Inbox Clear!</h2>
                        <p className="mt-1.5 text-xs text-slate-500">You don&apos;t have any pending notifications in this filter stack.</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2 max-w-[900px] mx-auto">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
                          <span>Recent Activity</span>
                          <span>{filteredNotifications.length} items</span>
                        </div>

                        {filteredNotifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => setSelectedNotificationId(notif.id)}
                            className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl border bg-white shadow-sm cursor-pointer transition-all hover:shadow-md hover:border-slate-300 ${
                              selectedNotificationId === notif.id ? 'ring-2 ring-blue-500/40 border-blue-400' : 'border-slate-200'
                            }`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-white text-xs font-bold ${notif.sender.color}`}>
                                {notif.sender.initials}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-semibold text-slate-800">{notif.sender.name}</span>
                                  <span className="text-[11px] text-slate-400">{notif.title}</span>
                                  <span className="text-[10px] text-slate-400 font-medium bg-slate-100 px-1.5 py-0.5 rounded-full">{notif.time}</span>
                                </div>
                                <h4 className="text-xs font-bold text-slate-700 mt-1 truncate max-w-[400px]">
                                  {notif.taskTitle}
                                </h4>
                                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                  {notif.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 justify-end flex-shrink-0">
                              {/* Status badge */}
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                                notif.status === 'to do' ? 'bg-slate-100 text-slate-600' :
                                notif.status === 'in progress' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                              }`}>
                                {notif.status}
                              </span>

                              {/* Priority indicator */}
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                                notif.priority === 'urgent' ? 'bg-rose-50 text-rose-600' :
                                notif.priority === 'high' ? 'bg-orange-50 text-orange-600' :
                                notif.priority === 'normal' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'
                              }`}>
                                <Flag size={9} />
                                <span className="capitalize">{notif.priority}</span>
                              </span>

                              {/* Clear action */}
                              {!notif.cleared && (
                                <button
                                  onClick={(e) => handleClearNotification(notif.id, e)}
                                  className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition-all"
                                  title="Mark Cleared"
                                >
                                  <CheckCircle size={15} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </div>

                {/* SLIDING DRAWER DETAIL VIEW (Slides in from the right) */}
                {selectedNotificationId && currentTask && (
                  <div className="w-[420px] max-w-full flex-shrink-0 border-l border-slate-200 bg-white shadow-2xl flex flex-col h-full z-20 animate-in slide-in-from-right duration-200">
                    {/* Header */}
                    <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                      <div className="flex items-center gap-2">
                        <CheckSquare size={16} className="text-slate-500" />
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Task Details</span>
                      </div>
                      <button
                        onClick={() => setSelectedNotificationId(null)}
                        className="p-1 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-all"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {/* Content Scroll */}
                    <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
                      {/* Title */}
                      <div>
                        <h2 className="text-sm font-bold text-slate-800">{currentTask.taskTitle}</h2>
                        <span className="text-[10px] text-slate-400 mt-1 block">Assigned by {currentTask.sender.name} • {currentTask.time}</span>
                      </div>

                      {/* Status & Priority fields select triggers */}
                      <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Status</label>
                          <div className="mt-1 relative">
                            <select
                              value={currentTask.status}
                              onChange={(e) => handleUpdateStatus(currentTask.id, e.target.value as 'to do' | 'in progress' | 'done')}
                              className="w-full text-xs font-bold bg-white border border-slate-200 rounded px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                            >
                              <option value="to do">To Do</option>
                              <option value="in progress">In Progress</option>
                              <option value="done">Done</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Priority</label>
                          <div className="mt-1 relative">
                            <select
                              value={currentTask.priority}
                              onChange={(e) => handleUpdatePriority(currentTask.id, e.target.value as 'low' | 'normal' | 'high' | 'urgent')}
                              className="w-full text-xs font-bold bg-white border border-slate-200 rounded px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                            >
                              <option value="low">Low</option>
                              <option value="normal">Normal</option>
                              <option value="high">High</option>
                              <option value="urgent">Urgent</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide">Description</h3>
                        <div className="mt-2 bg-slate-50/50 rounded-lg p-3 border border-slate-100 text-xs text-slate-600 leading-relaxed min-h-[80px]">
                          {currentTask.description}
                        </div>
                      </div>

                      {/* Comments section */}
                      <div className="flex flex-col flex-1">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Activity & Comments</h3>
                        
                        <div className="flex flex-col gap-3 mb-4">
                          {currentTask.comments.map((c) => (
                            <div key={c.id} className="flex gap-2.5 items-start">
                              <div className="h-6 w-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                                {c.initials}
                              </div>
                              <div className="bg-slate-50 rounded-lg p-2.5 flex-1 text-xs border border-slate-100">
                                <div className="flex items-center justify-between mb-0.5">
                                  <span className="font-semibold text-slate-700 text-[10.5px]">{c.sender}</span>
                                  <span className="text-[9px] text-slate-400">{c.time}</span>
                                </div>
                                <p className="text-slate-600 text-[11px] leading-normal">{c.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Add Comment Input */}
                    <div className="p-3 border-t border-slate-200 bg-slate-50">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddComment(currentTask.id);
                          }}
                          placeholder="Type a comment..."
                          className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs bg-white outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
                        />
                        <button
                          onClick={() => handleAddComment(currentTask.id)}
                          className={`px-3 py-1.5 text-xs font-bold text-white rounded-lg ${activeColor.bg}`}
                        >
                          Send
                        </button>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            )}

            {/* -------------------- MAIN PANEL C: PLANNER / CALENDAR MODULE -------------------- */}
            {activeModule === 'planner' && (
              <section className="flex flex-1 flex-col overflow-hidden bg-slate-50">
                {/* Planner Sub Header */}
                <div className="flex h-12 items-center justify-between border-b border-slate-200 bg-white px-6">
                  <div className="flex items-center gap-3">
                    <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <CalendarIcon size={16} className={activeColor.text} />
                      May 2026
                    </h2>
                    <div className="flex rounded border border-slate-200 overflow-hidden text-xs bg-slate-50">
                      <button className="px-2.5 py-1 hover:bg-slate-100 border-r border-slate-200"><ChevronLeft size={14} /></button>
                      <button className="px-3 py-1 font-medium hover:bg-slate-100">Today</button>
                      <button className="px-2.5 py-1 hover:bg-slate-100"><ChevronRight size={14} /></button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <button
                      onClick={() => setPlannerView('calendar')}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                        plannerView === 'calendar' ? `${activeColor.bg} text-white` : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Month View
                    </button>
                    <button
                      onClick={() => setPlannerView('agenda')}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                        plannerView === 'agenda' ? `${activeColor.bg} text-white` : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Agenda List
                    </button>
                  </div>
                </div>

                {/* Calendar Workspace Grid */}
                <div className="flex-1 overflow-y-auto p-6">
                  {plannerView === 'calendar' ? (
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm max-w-[1000px] mx-auto">
                      {/* Weekday labels */}
                      <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center text-xs font-bold text-slate-500 py-2">
                        <div>Sun</div>
                        <div>Mon</div>
                        <div>Tue</div>
                        <div>Wed</div>
                        <div>Thu</div>
                        <div>Fri</div>
                        <div>Sat</div>
                      </div>
                      
                      {/* Days grid */}
                      <div className="grid grid-cols-7 bg-slate-100 gap-[1px]">
                        {renderCalendarDays()}
                      </div>
                    </div>
                  ) : (
                    /* Agenda view */
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm max-w-[700px] mx-auto p-5 flex flex-col gap-4">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Upcoming Events</h3>
                      
                      {filteredEvents.length === 0 ? (
                        <p className="text-xs text-slate-500 text-center py-6">No events matches your search or schedule list.</p>
                      ) : (
                        <div className="flex flex-col gap-3">
                          {filteredEvents.map(e => (
                            <div key={e.id} className="flex gap-4 items-start p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
                              <div className={`h-3 w-3 rounded-full mt-1.5 ${e.color} flex-shrink-0`} />
                              <div className="flex-1">
                                <h4 className="text-xs font-bold text-slate-800">{e.title}</h4>
                                <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                                  <span>📅 {e.date}</span>
                                  <span>⏰ {e.time}</span>
                                </div>
                                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{e.description}</p>
                              </div>
                              <button
                                onClick={() => setEvents(prev => prev.filter(ev => ev.id !== e.id))}
                                className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* -------------------- MAIN PANEL D: AI CO-PILOT ASSISTANT MODULE -------------------- */}
            {activeModule === 'ai' && (
              <section className="flex flex-1 flex-col overflow-hidden bg-slate-50">
                {/* AI subtabs layout */}
                {aiSubTab === 'chat' ? (
                  <div className="flex flex-1 flex-col overflow-hidden relative">
                    
                    {/* Chat Messages Panel */}
                    <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
                      <div className="max-w-[700px] mx-auto w-full flex flex-col gap-4">
                        {messages.map((m) => (
                          <div
                            key={m.id}
                            className={`flex gap-3 max-w-[85%] ${m.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}
                          >
                            {m.sender === 'ai' ? (
                              <div className={`h-8 w-8 rounded-xl ${activeColor.bg} text-white flex items-center justify-center flex-shrink-0 shadow-sm animate-pulse`}>
                                <Sparkles size={16} />
                              </div>
                            ) : (
                              <div className="h-8 w-8 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-sm">
                                BD
                              </div>
                            )}

                            <div className={`p-4 rounded-2xl text-xs border shadow-sm ${
                              m.sender === 'user'
                                ? `${activeColor.bg} text-white border-transparent`
                                : 'bg-white text-slate-700 border-slate-200'
                            }`}>
                              <p className="whitespace-pre-line leading-relaxed">{m.content}</p>
                              <span className={`text-[8.5px] mt-1.5 block ${m.sender === 'user' ? 'text-white/75' : 'text-slate-400'}`}>
                                {m.timestamp}
                              </span>
                            </div>
                          </div>
                        ))}

                        {/* Typing indicator */}
                        {isAiTyping && (
                          <div className="flex gap-3 self-start max-w-[80%] items-center">
                            <div className={`h-8 w-8 rounded-xl ${activeColor.bg} text-white flex items-center justify-center flex-shrink-0 animate-spin`}>
                              <Loader2 size={16} />
                            </div>
                            <div className="bg-white border border-slate-200 p-3.5 rounded-2xl shadow-sm text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                              <span>Thinking...</span>
                            </div>
                          </div>
                        )}
                        <div ref={chatEndRef} />
                      </div>
                    </div>

                    {/* Bottom suggestion chips and input */}
                    <div className="p-4 bg-white border-t border-slate-200 z-10">
                      <div className="max-w-[700px] mx-auto flex flex-col gap-3">
                        {/* Instant Chips */}
                        {messages.length < 3 && (
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => handleSendAiMessage('What are my tasks?')}
                              className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-full hover:bg-slate-50 transition-all flex items-center gap-1 bg-white"
                            >
                              📋 List pending tasks
                            </button>
                            <button
                              onClick={() => handleSendAiMessage('Summarize my notifications')}
                              className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-full hover:bg-slate-50 transition-all flex items-center gap-1 bg-white"
                            >
                              ⚡ Summarize my primary inbox
                            </button>
                            <button
                              onClick={() => handleSendAiMessage('What is in my calendar?')}
                              className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-full hover:bg-slate-50 transition-all flex items-center gap-1 bg-white"
                            >
                              📅 Search calendar
                            </button>
                          </div>
                        )}

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleSendAiMessage();
                          }}
                          className="flex items-center gap-2 border border-slate-200 rounded-xl p-1 bg-slate-50 focus-within:bg-white focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all"
                        >
                          <input
                            type="text"
                            value={aiInput}
                            onChange={(e) => setAiInput(e.target.value)}
                            placeholder="Ask AI to query, draft, or organize..."
                            className="flex-1 text-xs border-none outline-none bg-transparent px-3 py-2 text-slate-800"
                          />
                          <button
                            type="submit"
                            disabled={!aiInput.trim()}
                            className={`p-2 rounded-lg text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed ${activeColor.bg}`}
                          >
                            <Send size={14} />
                          </button>
                        </form>
                      </div>
                    </div>

                  </div>
                ) : (
                  /* AI Document Writer */
                  <div className="flex-1 overflow-y-auto p-6 max-w-[800px] mx-auto w-full flex flex-col gap-4">
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkle size={18} className="text-[#007fff] animate-bounce" />
                        <h2 className="text-sm font-bold text-slate-800">AI Document Writer & Editor</h2>
                      </div>
                      <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                        Draft marketing copies, meeting notes, project specs or code snippets. Use dynamic prompts below.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <button
                          onClick={() => {
                            const promptText = "Draft a release note for our new database version v1.2";
                            handleSendAiMessage(promptText);
                            setAiSubTab('chat');
                          }}
                          className="p-3 border border-slate-100 hover:border-slate-200 text-left rounded-lg bg-slate-50 hover:bg-slate-100 transition-all text-xs"
                        >
                          🚀 **Release Notes draft**
                          <p className="text-[10px] text-slate-400 mt-1">Generate deployment release logs.</p>
                        </button>
                        <button
                          onClick={() => {
                            const promptText = "Write an onboarding welcome email template";
                            handleSendAiMessage(promptText);
                            setAiSubTab('chat');
                          }}
                          className="p-3 border border-slate-100 hover:border-slate-200 text-left rounded-lg bg-slate-50 hover:bg-slate-100 transition-all text-xs"
                        >
                          ✉️ **Welcome emails**
                          <p className="text-[10px] text-slate-400 mt-1">Draft formatted templates for staff.</p>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* -------------------- MAIN PANEL E: TEAMS DIRECTORY MODULE -------------------- */}
            {activeModule === 'teams' && (
              <section className="flex flex-1 flex-col overflow-hidden bg-slate-50">
                <div className="p-6 overflow-y-auto flex-1">
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden max-w-[900px] mx-auto">
                    
                    <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-4">
                      <div>
                        <h3 className="text-sm font-bold text-slate-800">Workspace Members</h3>
                        <p className="text-xs text-slate-400">View role classifications and departments in {workspaceName}.</p>
                      </div>
                      
                      <button
                        onClick={() => setIsInviteMemberOpen(true)}
                        className={`flex items-center gap-1.5 rounded-lg ${activeColor.bg} py-1.5 px-4 text-xs font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
                      >
                        <UserPlus size={14} />
                        Invite Member
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 bg-slate-50 text-[10.5px] font-bold text-slate-400 uppercase">
                            <th className="py-3 px-5">Name</th>
                            <th className="py-3 px-5">Role</th>
                            <th className="py-3 px-5">Department</th>
                            <th className="py-3 px-5">Status</th>
                            <th className="py-3 px-5 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredMembers.map((member) => (
                            <tr key={member.id} className="border-b border-slate-100 text-xs text-slate-700 hover:bg-slate-50/50 transition-colors">
                              <td className="py-3 px-5">
                                <div className="flex items-center gap-3">
                                  <div className={`h-8 w-8 rounded-full ${member.avatarColor} text-white flex items-center justify-center font-bold text-xs`}>
                                    {member.initials}
                                  </div>
                                  <div>
                                    <div className="font-bold text-slate-800">{member.name}</div>
                                    <div className="text-[10px] text-slate-400 mt-0.5">{member.email}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 px-5">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  member.role === 'Owner' ? 'bg-teal-50 text-teal-700' :
                                  member.role === 'Admin' ? 'bg-indigo-50 text-indigo-700' :
                                  member.role === 'Member' ? 'bg-slate-100 text-slate-600' : 'bg-orange-50 text-orange-700'
                                }`}>
                                  {member.role}
                                </span>
                              </td>
                              <td className="py-3 px-5 font-medium text-slate-500">
                                {member.department}
                              </td>
                              <td className="py-3 px-5">
                                <span className="flex items-center gap-1.5 capitalize">
                                  <span className={`h-2 w-2 rounded-full ${
                                    member.status === 'online' ? 'bg-emerald-500' :
                                    member.status === 'away' ? 'bg-amber-400' : 'bg-slate-300'
                                  }`} />
                                  <span className="text-[11px] text-slate-500 font-medium">{member.status}</span>
                                </span>
                              </td>
                              <td className="py-3 px-5 text-right">
                                {member.role !== 'Owner' && (
                                  <button
                                    onClick={() => setMembers(prev => prev.filter(m => m.id !== member.id))}
                                    className="text-slate-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-50 transition-all"
                                    title="Revoke Invite"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* -------------------- MAIN PANEL F: FINANCE MODULE -------------------- */}
            {activeModule === 'finance' && (
              <section className="flex flex-1 flex-col overflow-hidden bg-slate-50/50">
                
                {/* General Ledger View */}
                {financeSubTab === 'general-ledger' ? (
                  <div className="flex flex-1 flex-col overflow-hidden">
                    
                    {/* Header */}
                    <div className="border-b border-slate-200 bg-white px-8 py-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <h1 className="text-xl font-bold text-slate-800 tracking-tight">General Ledger</h1>
                          <p className="mt-1 text-sm text-slate-500 max-w-xl">
                            The main accounting book for recording and reviewing all company financial transactions.
                          </p>
                        </div>
                        <button 
                          onClick={() => setIsNewEntryOpen(true)}
                          className={`flex items-center gap-1.5 rounded-lg ${activeColor.bg} px-4 py-2.5 text-sm font-semibold text-white shadow-none hover:brightness-105 active:scale-[0.98] transition-all`}
                        >
                          <Plus size={16} strokeWidth={2.5} />
                          New Entry
                        </button>
                      </div>

                      {/* Premium Summary Cards */}
                      <div className="mt-6 grid grid-cols-4 gap-5">
                        {/* Card 1: Total Debits */}
                        <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                          <div className="flex items-center justify-between">
                            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Debits</div>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                              <ArrowUpRight size={14} strokeWidth={2.5} />
                            </div>
                          </div>
                          <div className="mt-4 flex items-baseline gap-2">
                            <div className="text-2xl font-black tracking-tight text-slate-800">GHS 240,500</div>
                          </div>
                          <div className="mt-2 text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-100">
                              <ArrowUpRight size={8} strokeWidth={3} />
                            </span>
                            +2.4% from last month
                          </div>
                        </div>

                        {/* Card 2: Total Credits */}
                        <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                          <div className="flex items-center justify-between">
                            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Credits</div>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                              <ArrowDownRight size={14} strokeWidth={2.5} />
                            </div>
                          </div>
                          <div className="mt-4 flex items-baseline gap-2">
                            <div className="text-2xl font-black tracking-tight text-slate-800">GHS 240,500</div>
                          </div>
                          <div className="mt-2 text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-100">
                              <ArrowUpRight size={8} strokeWidth={3} />
                            </span>
                            +2.4% from last month
                          </div>
                        </div>

                        {/* Card 3: Pending Entries */}
                        <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                          <div className="flex items-center justify-between">
                            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Pending Entries</div>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                              <Clock size={14} strokeWidth={2.5} />
                            </div>
                          </div>
                          <div className="mt-4 flex items-baseline gap-2">
                            <div className="text-2xl font-black tracking-tight text-slate-800">12</div>
                          </div>
                          <div className="mt-2 text-[11px] font-medium text-slate-400">
                            Awaiting manager approval
                          </div>
                        </div>

                        {/* Card 4: Status */}
                        <div className="group relative overflow-hidden rounded-xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-5 transition-all hover:border-emerald-300">
                          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-400/10 blur-2xl group-hover:bg-emerald-400/20 transition-all" />
                          <div className="relative z-10 flex items-center justify-between">
                            <div className="text-[11px] font-bold text-emerald-700/70 uppercase tracking-wider">Ledger Status</div>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-200/50 text-emerald-700">
                              <CheckCircle size={14} strokeWidth={2.5} />
                            </div>
                          </div>
                          <div className="relative z-10 mt-4 flex items-baseline gap-2">
                            <div className="text-2xl font-black tracking-tight text-emerald-700">Balanced</div>
                          </div>
                          <div className="relative z-10 mt-2 text-[11px] font-medium text-emerald-600/80 flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            Debits match credits exactly
                          </div>
                        </div>
                      </div>

                      {/* Nav Tabs */}
                      <div className="mt-6 flex items-center gap-6 border-b border-slate-200/60 pb-[-1px]">
                        {[
                          { id: 'entries', label: 'Entries' },
                          { id: 'accounts', label: 'Accounts' },
                        ].map(tab => (
                          <button
                            key={tab.id}
                            onClick={() => setGlTab(tab.id as 'entries' | 'accounts')}
                            className={`relative pb-3 text-sm font-medium transition-all ${
                              glTab === tab.id
                                ? 'text-blue-600'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            {tab.label}
                            {glTab === tab.id && (
                              <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] rounded-t-full bg-blue-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto p-8">
                      
                      {glTab === 'entries' && (
                        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                          
                          {/* Filter Bar */}
                          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
                            <div className="relative w-72">
                              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                              <input 
                                type="text" 
                                placeholder="Search entries, accounts..." 
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#0D8BFF] focus:bg-white focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]"
                              />
                            </div>
                            <div className="flex items-center gap-3">
                              
                              {/* Date Range Dropdown */}
                              <div className="relative">
                                <button 
                                  onClick={() => { setIsDateFilterOpen(!isDateFilterOpen); setIsStatusFilterOpen(false); }}
                                  className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-all shadow-sm ${isDateFilterOpen ? 'border-[#0D8BFF] bg-blue-50 text-[#0D8BFF]' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300'}`}
                                >
                                  <CalendarIcon size={14} className={isDateFilterOpen ? 'text-[#0D8BFF]' : 'text-slate-400'} />
                                  {dateFilter}
                                  <ChevronDown size={14} className={`transition-transform ${isDateFilterOpen ? 'rotate-180 text-[#0D8BFF]' : 'text-slate-400'}`} />
                                </button>
                                
                                {isDateFilterOpen && (
                                  <div className="absolute top-full right-0 z-50 mt-2 flex w-48 flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white p-1 shadow-none animate-in fade-in slide-in-from-top-1">
                                    {['All Time', 'Today', 'Last 7 Days', 'This Month', 'Last 30 Days'].map((opt) => (
                                      <div 
                                        key={opt}
                                        onClick={() => { setDateFilter(opt); setIsDateFilterOpen(false); }}
                                        className={`flex cursor-pointer items-center justify-between rounded-[10px] px-3 py-2 text-[13px] font-bold transition-colors ${dateFilter === opt ? 'bg-blue-50 text-[#0D8BFF]' : 'text-slate-700 hover:bg-slate-50'}`}
                                      >
                                        {opt}
                                        {dateFilter === opt && <CheckCircle size={14} className="text-[#0D8BFF]" />}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Status Dropdown */}
                              <div className="relative">
                                <button 
                                  onClick={() => { setIsStatusFilterOpen(!isStatusFilterOpen); setIsDateFilterOpen(false); }}
                                  className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-all shadow-sm ${isStatusFilterOpen ? 'border-[#0D8BFF] bg-blue-50 text-[#0D8BFF]' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300'}`}
                                >
                                  <div className={`h-2 w-2 rounded-full ${statusFilter === 'All Statuses' ? 'bg-slate-300' : statusFilter === 'Posted' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                  {statusFilter}
                                  <ChevronDown size={14} className={`transition-transform ${isStatusFilterOpen ? 'rotate-180 text-[#0D8BFF]' : 'text-slate-400'}`} />
                                </button>
                                
                                {isStatusFilterOpen && (
                                  <div className="absolute top-full right-0 z-50 mt-2 flex w-44 flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white p-1 shadow-none animate-in fade-in slide-in-from-top-1">
                                    {[
                                      { label: 'All Statuses', color: 'bg-slate-300' },
                                      { label: 'Posted', color: 'bg-emerald-500' },
                                      { label: 'Draft', color: 'bg-amber-500' }
                                    ].map((opt) => (
                                      <div 
                                        key={opt.label}
                                        onClick={() => { setStatusFilter(opt.label); setIsStatusFilterOpen(false); }}
                                        className={`flex cursor-pointer items-center justify-between rounded-[10px] px-3 py-2 text-[13px] font-bold transition-colors ${statusFilter === opt.label ? 'bg-blue-50 text-[#0D8BFF]' : 'text-slate-700 hover:bg-slate-50'}`}
                                      >
                                        <div className="flex items-center gap-2">
                                          <div className={`h-2 w-2 rounded-full ${opt.color}`} />
                                          {opt.label}
                                        </div>
                                        {statusFilter === opt.label && <CheckCircle size={14} className="text-[#0D8BFF]" />}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          <table className="w-full text-left text-sm">
                            <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              <tr>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Entry No.</th>
                                <th className="px-6 py-4">Account</th>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4 text-right">Debit</th>
                                <th className="px-6 py-4 text-right">Credit</th>
                                <th className="px-6 py-4 text-center">Status</th>
                                <th className="px-6 py-4 text-center">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              <tr className="hover:bg-slate-50/80 transition-colors group">
                                <td className="px-6 py-4 font-medium whitespace-nowrap">12 May 2026</td>
                                <td className="px-6 py-4 font-medium text-slate-900">JE-001</td>
                                <td className="px-6 py-4">Project Revenue</td>
                                <td className="px-6 py-4 text-slate-500">Client payment</td>
                                <td className="px-6 py-4 text-right font-medium">GHS 15,000</td>
                                <td className="px-6 py-4 text-right text-slate-400">—</td>
                                <td className="px-6 py-4 text-center">
                                  <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                                    Posted
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                  <button className="text-slate-400 hover:text-blue-600 transition-colors">
                                    <MoreHorizontal size={16} />
                                  </button>
                                </td>
                              </tr>
                              <tr className="hover:bg-slate-50/80 transition-colors group">
                                <td className="px-6 py-4 font-medium whitespace-nowrap">12 May 2026</td>
                                <td className="px-6 py-4 font-medium text-slate-900">JE-002</td>
                                <td className="px-6 py-4">AWS Expense</td>
                                <td className="px-6 py-4 text-slate-500">Hosting bill</td>
                                <td className="px-6 py-4 text-right text-slate-400">—</td>
                                <td className="px-6 py-4 text-right font-medium">GHS 4,200</td>
                                <td className="px-6 py-4 text-center">
                                  <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20">
                                    Draft
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                  <button className="text-slate-400 hover:text-blue-600 transition-colors">
                                    <MoreHorizontal size={16} />
                                  </button>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          
                          <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4">
                            <span className="text-[13px] font-medium text-slate-500">Showing 1 to 2 of 2 entries</span>
                            <div className="flex gap-1.5">
                              <button className="rounded-[10px] border border-slate-200 px-3 py-1.5 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-50" disabled>Previous</button>
                              <button className={`rounded-[10px] border ${activeColor.bg.replace('500', '200')} ${activeColor.bg.replace('500', '50')} px-3 py-1.5 text-[13px] font-bold ${activeColor.text}`}>1</button>
                              <button className="rounded-[10px] border border-slate-200 px-3 py-1.5 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-50" disabled>Next</button>
                            </div>
                          </div>
                        </div>
                      )}

                      {glTab === 'accounts' && (
                        <div className="grid grid-cols-2 gap-6">
                          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                            <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Assets & Liabilities
                            </div>
                            <div className="flex flex-col divide-y divide-slate-100">
                              <div className="flex justify-between items-center px-6 py-4 hover:bg-slate-50/50 transition-colors">
                                <span className="text-sm font-medium text-slate-900">1000 - Cash and Bank</span>
                                <span className="text-xs font-semibold text-slate-400">Asset</span>
                              </div>
                              <div className="flex justify-between items-center px-6 py-4 hover:bg-slate-50/50 transition-colors">
                                <span className="text-sm font-medium text-slate-900">1100 - Accounts Receivable</span>
                                <span className="text-xs font-semibold text-slate-400">Asset</span>
                              </div>
                              <div className="flex justify-between items-center px-6 py-4 hover:bg-slate-50/50 transition-colors">
                                <span className="text-sm font-medium text-slate-900">2000 - Accounts Payable</span>
                                <span className="text-xs font-semibold text-slate-400">Liability</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                            <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Income & Expenses
                            </div>
                            <div className="flex flex-col divide-y divide-slate-100">
                              <div className="flex justify-between items-center px-6 py-4 hover:bg-slate-50/50 transition-colors">
                                <span className="text-sm font-medium text-slate-900">4000 - Project Revenue</span>
                                <span className="text-xs font-semibold text-emerald-600">Income</span>
                              </div>
                              <div className="flex justify-between items-center px-6 py-4 hover:bg-slate-50/50 transition-colors">
                                <span className="text-sm font-medium text-slate-900">5000 - Operating Expenses</span>
                                <span className="text-xs font-semibold text-amber-600">Expense</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : financeSubTab === 'invoices' ? (
                  selectedInvoice ? (
                    <InvoiceDetail
                      invoiceId={selectedInvoice}
                      onBack={() => setSelectedInvoice(null)}
                      activeColorBg={activeColor.bg}
                      activeColorText={activeColor.text}
                    />
                  ) : (
                    <div className="flex h-full flex-col">
                      {/* Invoice Header */}
                    <div className="flex items-end justify-between border-b border-slate-200 bg-white px-8 py-6">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Invoices</h2>
                        <p className="mt-1 text-sm font-medium text-slate-500">Create, send, and track client invoices from one place.</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[13px] font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
                          Export
                        </button>
                        <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[13px] font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
                          Create Proforma
                        </button>
                        <button 
                          onClick={() => setIsNewInvoiceOpen(true)}
                          className={`flex items-center gap-1.5 rounded-lg ${activeColor.bg} px-4 py-2.5 text-sm font-semibold text-white shadow-none hover:brightness-105 active:scale-[0.98] transition-all`}
                        >
                          <Plus size={16} strokeWidth={2.5} />
                          New Invoice
                        </button>
                      </div>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-4 gap-5 px-8 pt-8 pb-4">
                      {/* Card 1: Total Invoices */}
                      <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                        <div className="flex items-center justify-between">
                          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Invoices</div>
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <FileText size={14} strokeWidth={2.5} />
                          </div>
                        </div>
                        <div className="mt-4 flex items-baseline gap-2">
                          <div className="text-2xl font-black tracking-tight text-slate-800">128</div>
                        </div>
                        <div className="mt-2 text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-100">
                            <ArrowUpRight size={8} strokeWidth={3} />
                          </span>
                          +8 new this month
                        </div>
                      </div>

                      {/* Card 2: Paid */}
                      <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                        <div className="flex items-center justify-between">
                          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Paid</div>
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <CheckCircle size={14} strokeWidth={2.5} />
                          </div>
                        </div>
                        <div className="mt-4 flex items-baseline gap-2">
                          <div className="text-2xl font-black tracking-tight text-slate-800">GHS 86,400</div>
                        </div>
                        <div className="mt-2 text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-100">
                            <ArrowUpRight size={8} strokeWidth={3} />
                          </span>
                          +12.3% from last month
                        </div>
                      </div>

                      {/* Card 3: Unpaid */}
                      <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 transition-all hover:border-slate-300">
                        <div className="flex items-center justify-between">
                          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Unpaid</div>
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                            <Clock size={14} strokeWidth={2.5} />
                          </div>
                        </div>
                        <div className="mt-4 flex items-baseline gap-2">
                          <div className="text-2xl font-black tracking-tight text-slate-800">GHS 42,750</div>
                        </div>
                        <div className="mt-2 text-[11px] font-medium text-slate-400">
                          Awaiting client payment
                        </div>
                      </div>

                      {/* Card 4: Overdue */}
                      <div className="group relative overflow-hidden rounded-xl border border-rose-200/80 bg-gradient-to-br from-rose-50 to-rose-100/50 p-5 transition-all hover:border-rose-300">
                        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-rose-400/10 blur-2xl group-hover:bg-rose-400/20 transition-all" />
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="text-[11px] font-bold text-rose-700/70 uppercase tracking-wider">Overdue</div>
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200/50 text-rose-700">
                            <ArrowDownRight size={14} strokeWidth={2.5} />
                          </div>
                        </div>
                        <div className="relative z-10 mt-4 flex items-baseline gap-2">
                          <div className="text-2xl font-black tracking-tight text-rose-700">GHS 14,200</div>
                        </div>
                        <div className="relative z-10 mt-2 text-[11px] font-medium text-rose-600/80 flex items-center gap-1.5">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                          </span>
                          3 invoices past due date
                        </div>
                      </div>
                    </div>

                    {/* Sub-navigation Tabs */}
                    <div className="px-8 mt-2">
                      <div className="flex gap-6 border-b border-slate-200">
                        {[
                          { id: 'all', label: 'All Invoices' },
                          { id: 'drafts', label: 'Drafts' },
                          { id: 'sent', label: 'Sent' },
                          { id: 'paid', label: 'Paid' },
                          { id: 'overdue', label: 'Overdue' },
                          { id: 'recurring', label: 'Recurring' },
                        ].map(tab => (
                          <button
                            key={tab.id}
                            onClick={() => setInvoiceTab(tab.id)}
                            className={`relative pb-3 text-[13px] font-bold transition-all ${
                              invoiceTab === tab.id
                                ? 'text-[#0D8BFF]'
                                : 'text-slate-400 hover:text-slate-700'
                            }`}
                          >
                            {tab.label}
                            {invoiceTab === tab.id && (
                              <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] rounded-t-full bg-[#0D8BFF]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-y-auto p-8 pt-6">
                      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                        
                        {/* Filter Bar */}
                        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
                          <div className="relative w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input 
                              type="text" 
                              placeholder="Search invoice, client, or amount..." 
                              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#0D8BFF] focus:bg-white focus:shadow-[0_0_0_3px_rgba(13,139,255,0.12)]"
                            />
                          </div>
                          <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                              Status: All
                              <ChevronDown size={14} className="text-slate-400" />
                            </button>
                            <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                              Client: All
                              <ChevronDown size={14} className="text-slate-400" />
                            </button>
                            <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                              <CalendarIcon size={14} className="text-slate-400" />
                              This Month
                              <ChevronDown size={14} className="text-slate-400" />
                            </button>
                            <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                              Currency: All
                              <ChevronDown size={14} className="text-slate-400" />
                            </button>
                          </div>
                        </div>

                        {/* Invoice Table */}
                        <table className="w-full text-left text-sm">
                          <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            <tr>
                              <th className="px-6 py-4">Invoice No.</th>
                              <th className="px-6 py-4">Client</th>
                              <th className="px-6 py-4">Issue Date</th>
                              <th className="px-6 py-4">Due Date</th>
                              <th className="px-6 py-4">Amount</th>
                              <th className="px-6 py-4">Status</th>
                              <th className="px-6 py-4">Payment</th>
                              <th className="px-6 py-4 text-center">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-slate-700">
                            {[
                              { no: 'INV-00021', client: 'Ghana Shippers Authority', issue: '12 May 2026', due: '26 May 2026', amount: 'GHS 12,000', status: 'Sent', payment: 'Unpaid', sc: 'bg-blue-50 text-blue-700 ring-blue-600/20' },
                              { no: 'INV-00022', client: 'Pharmacy Council', issue: '10 May 2026', due: '24 May 2026', amount: 'GHS 8,500', status: 'Paid', payment: 'Full Payment', sc: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' },
                              { no: 'INV-00023', client: 'GRA Demo Project', issue: '05 May 2026', due: '19 May 2026', amount: 'USD 2,000', status: 'Overdue', payment: 'Partial', sc: 'bg-rose-50 text-rose-700 ring-rose-600/20' },
                              { no: 'INV-00024', client: 'NTL Support Contract', issue: '01 May 2026', due: '31 May 2026', amount: 'GHS 5,000', status: 'Recurring', payment: 'Unpaid', sc: 'bg-purple-50 text-purple-700 ring-purple-600/20' },
                            ].map((inv) => (
                              <tr key={inv.no} className="hover:bg-slate-50/80 transition-colors group cursor-pointer" onClick={() => setSelectedInvoice(inv.no)}>
                                <td className="px-6 py-4 font-bold text-slate-900 whitespace-nowrap">{inv.no}</td>
                                <td className="px-6 py-4 font-semibold text-slate-700">{inv.client}</td>
                                <td className="px-6 py-4 text-slate-500 font-medium">{inv.issue}</td>
                                <td className="px-6 py-4 text-slate-500 font-medium">{inv.due}</td>
                                <td className="px-6 py-4 font-bold text-slate-900">{inv.amount}</td>
                                <td className="px-6 py-4">
                                  <span className={`inline-flex items-center rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ring-inset ${inv.sc}`}>
                                    {inv.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-500">{inv.payment}</td>
                                <td className="px-6 py-4 text-center">
                                  <button className="text-slate-400 hover:text-[#0D8BFF] transition-colors" onClick={(e) => e.stopPropagation()}>
                                    <MoreHorizontal size={16} />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        
                        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4">
                          <span className="text-[13px] font-medium text-slate-500">Showing 1 to 4 of 4 invoices</span>
                          <div className="flex gap-1.5">
                            <button className="rounded-[10px] border border-slate-200 px-3 py-1.5 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-50" disabled>Previous</button>
                            <button className={`rounded-[10px] border ${activeColor.bg.replace('500', '200')} ${activeColor.bg.replace('500', '50')} px-3 py-1.5 text-[13px] font-bold ${activeColor.text}`}>1</button>
                            <button className="rounded-[10px] border border-slate-200 px-3 py-1.5 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-50" disabled>Next</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  )
                ) : financeSubTab === 'chart-of-accounts' ? (
                  <ChartOfAccounts activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : financeSubTab === 'payments' ? (
                  <Payments activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : financeSubTab === 'expenses' ? (
                  <Expenses activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : financeSubTab === 'budgets' ? (
                  <Budgets activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : financeSubTab === 'reports' ? (
                  <Reports activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-slate-400">
                    <BarChart3 size={48} strokeWidth={1} className="mb-4 text-slate-300" />
                    <p className="text-sm font-medium">Select a sub-module from the finance menu.</p>
                  </div>
                )}
              </section>
            )}

            {/* -------------------- MAIN PANEL H: HCM MODULE -------------------- */}
            {activeModule === 'hcm' && (
              <section className="flex flex-1 flex-col overflow-hidden bg-[#F8FAFC]">

                {selectedEmployeeId ? (
                  <EmployeeProfile
                    employeeId={selectedEmployeeId}
                    onBack={() => setSelectedEmployeeId(null)}
                    activeColorBg={activeColor.bg}
                    activeColorText={activeColor.text}
                  />
                ) : hcmSubTab === 'payroll' ? (
                  <PayrollModule activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : hcmSubTab === 'leave' ? (
                  <LeaveModule activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : hcmSubTab === 'attendance' ? (
                  <AttendanceModule activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : hcmSubTab === 'recruitment' ? (
                  <RecruitmentModule activeColorBg={activeColor.bg} activeColorText={activeColor.text} />
                ) : (
                <>
                {/* HCM Page Header */}
                <div className="flex-shrink-0 bg-white border-b border-slate-200 px-8 py-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[10.5px] font-bold text-slate-400 uppercase tracking-widest mb-1">Human Capital Management</div>
                      <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                        {hcmSubTab === 'employee-records' && 'Employee Records'}
                        {hcmSubTab === 'performance' && 'Performance Management'}
                        {hcmSubTab === 'learning' && 'Learning & Development'}
                        {hcmSubTab === 'self-service' && 'Employee Self-Service'}
                      </h1>
                      <p className="mt-1 text-sm text-slate-500">
                        {hcmSubTab === 'employee-records' && 'Manage your workforce — personal info, contracts, departments, and job history.'}
                        {hcmSubTab === 'performance' && 'Set goals, run appraisals, and track employee performance cycles.'}
                        {hcmSubTab === 'learning' && 'Assign courses, track completions, and manage training programs.'}
                        {hcmSubTab === 'self-service' && 'Employees can view payslips, apply for leave, and update their profiles.'}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        if (hcmSubTab === 'employee-records') setIsAddEmployeeOpen(true);
                      }}
                      className={`flex items-center gap-1.5 rounded-xl ${activeColor.bg} px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all`}
                    >
                      <Plus size={15} strokeWidth={2.5} />
                      {hcmSubTab === 'employee-records' && 'Add Employee'}
                      {hcmSubTab === 'performance' && 'New Appraisal'}
                      {hcmSubTab === 'learning' && 'Add Course'}
                      {hcmSubTab === 'self-service' && 'My Profile'}
                    </button>
                  </div>

                  {/* KPI Cards */}
                  <div className="mt-6 grid grid-cols-4 gap-5">
                    {hcmSubTab === 'employee-records' && [
                      { label: 'Total Employees', value: '48', sub: '+3 this month', icon: <Users size={14} strokeWidth={2.5} />, iconBg: 'bg-blue-50 text-blue-600' },
                      { label: 'Active Staff', value: '45', sub: '3 on leave', icon: <CheckCircle size={14} strokeWidth={2.5} />, iconBg: 'bg-emerald-50 text-emerald-600' },
                      { label: 'Departments', value: '7', sub: 'Across all units', icon: <Briefcase size={14} strokeWidth={2.5} />, iconBg: 'bg-violet-50 text-violet-600' },
                      { label: 'New Hires (May)', value: '3', sub: 'This month', icon: <UserPlus size={14} strokeWidth={2.5} />, iconBg: 'bg-amber-50 text-amber-600' },
                    ].map((card, i) => (
                      <div key={i} className="rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 shadow-sm hover:border-slate-300 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{card.label}</div>
                          <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${card.iconBg}`}>{card.icon}</div>
                        </div>
                        <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">{card.value}</div>
                        <div className="mt-1 text-[11px] font-medium text-slate-400">{card.sub}</div>
                      </div>
                    ))}
                    {(hcmSubTab === 'performance' || hcmSubTab === 'learning' || hcmSubTab === 'self-service') && [
                      { label: 'Total Employees', value: '48', sub: 'Across all depts', icon: <Users size={14} strokeWidth={2.5} />, iconBg: 'bg-blue-50 text-blue-600' },
                      { label: hcmSubTab === 'performance' ? 'Appraisals Due' : hcmSubTab === 'learning' ? 'Active Courses' : 'Portal Users', value: hcmSubTab === 'performance' ? '8' : hcmSubTab === 'learning' ? '12' : '45', sub: hcmSubTab === 'performance' ? 'This cycle' : hcmSubTab === 'learning' ? 'In progress' : 'Active sessions', icon: <CheckCircle size={14} strokeWidth={2.5} />, iconBg: 'bg-emerald-50 text-emerald-600' },
                      { label: hcmSubTab === 'performance' ? 'Avg Score' : hcmSubTab === 'learning' ? 'Completions' : 'Leave Requests', value: hcmSubTab === 'performance' ? '78%' : hcmSubTab === 'learning' ? '28' : '5', sub: 'This month', icon: <BarChart3 size={14} strokeWidth={2.5} />, iconBg: 'bg-violet-50 text-violet-600' },
                      { label: hcmSubTab === 'performance' ? 'Completed Reviews' : hcmSubTab === 'learning' ? 'Certificates Issued' : 'Payslips Viewed', value: hcmSubTab === 'performance' ? '22' : hcmSubTab === 'learning' ? '16' : '38', sub: 'This week', icon: <FileText size={14} strokeWidth={2.5} />, iconBg: 'bg-amber-50 text-amber-600' },
                    ].map((card, i) => (
                      <div key={i} className="rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-5 shadow-sm hover:border-slate-300 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{card.label}</div>
                          <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${card.iconBg}`}>{card.icon}</div>
                        </div>
                        <div className="mt-4 text-2xl font-black tracking-tight text-slate-800">{card.value}</div>
                        <div className="mt-1 text-[11px] font-medium text-slate-400">{card.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* HCM Main Content */}
                <div className="flex-1 overflow-y-auto p-6">

                  {/* Employee Records Table */}
                  {hcmSubTab === 'employee-records' && (
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                        <div className="relative">
                          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input placeholder="Search employees..." className="rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-[12px] font-medium outline-none focus:border-blue-400 focus:bg-white transition-all w-64" />
                        </div>
                        <div className="flex items-center gap-2">
                          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] font-medium outline-none cursor-pointer">
                            <option>All Departments</option>
                            <option>Engineering</option>
                            <option>GIS & Data</option>
                            <option>Finance</option>
                            <option>HR & Admin</option>
                          </select>
                          <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-all">
                            <Download size={12} /> Export
                          </button>
                        </div>
                      </div>
                      <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-200 bg-slate-50/80">
                          <tr>
                            {['Employee', 'Department', 'Role', 'Status', 'Join Date', 'Actions'].map(h => (
                              <th key={h} className="px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            { id: 'BDG-HR-0001', name: 'Bismark Duah', initials: 'BD', color: 'bg-teal-600', dept: 'Engineering', role: 'Software Engineer', status: 'Active', joined: '12 Jan 2024' },
                            { id: 'BDG-HR-0002', name: 'Sarah Chen', initials: 'SC', color: 'bg-indigo-600', dept: 'Product', role: 'Product Manager', status: 'Active', joined: '03 Mar 2024' },
                            { id: 'BDG-HR-0003', name: 'David Miller', initials: 'DM', color: 'bg-emerald-600', dept: 'Design', role: 'UI/UX Designer', status: 'On Leave', joined: '07 Jun 2023' },
                            { id: 'BDG-HR-0004', name: 'Jessica Vance', initials: 'JV', color: 'bg-purple-600', dept: 'Marketing', role: 'Marketing Lead', status: 'Active', joined: '15 Sep 2023' },
                            { id: 'BDG-HR-0005', name: 'Robert Koffi', initials: 'RK', color: 'bg-orange-500', dept: 'Engineering', role: 'Data Analyst', status: 'Active', joined: '20 Feb 2025' },
                            { id: 'BDG-HR-0006', name: 'Ama Owusu', initials: 'AO', color: 'bg-rose-500', dept: 'HR & Admin', role: 'HR Officer', status: 'Active', joined: '01 Apr 2024' },
                            { id: 'BDG-HR-0007', name: 'Kwame Asante', initials: 'KA', color: 'bg-sky-600', dept: 'GIS & Data', role: 'GIS Specialist', status: 'Active', joined: '14 Nov 2023' },
                          ].map((emp) => (
                            <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => setSelectedEmployeeId(emp.id)}>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className={`flex h-9 w-9 items-center justify-center rounded-full ${emp.color} text-[11px] font-bold text-white shrink-0`}>{emp.initials}</div>
                                  <div>
                                    <div className="text-[13px] font-bold text-slate-800">{emp.name}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-[12px] font-medium text-slate-600">{emp.dept}</td>
                              <td className="px-6 py-4 text-[12px] font-medium text-slate-600">{emp.role}</td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold ring-1 ring-inset ${
                                  emp.status === 'Active' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
                                  : emp.status === 'On Leave' ? 'bg-amber-50 text-amber-700 ring-amber-600/20'
                                  : 'bg-slate-100 text-slate-600 ring-slate-200'
                                }`}>{emp.status}</span>
                              </td>
                              <td className="px-6 py-4 text-[12px] font-medium text-slate-500">{emp.joined}</td>
                              <td className="px-6 py-4">
                                <button onClick={(e) => { e.stopPropagation(); setSelectedEmployeeId(emp.id); }} className="text-[12px] font-bold text-blue-600 hover:text-blue-700 transition-colors">View</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Generic placeholder for other HCM sub-tabs */}
                  {(hcmSubTab === 'performance' || hcmSubTab === 'learning' || hcmSubTab === 'self-service') && (
                    <div className="flex h-full flex-col items-center justify-center py-24 text-slate-400">
                      <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50`}>
                        <Zap size={32} strokeWidth={1.5} className="text-blue-600" />
                      </div>
                      <p className="text-base font-black text-slate-600">
                        {hcmSubTab === 'performance' && 'Performance Management'}
                        {hcmSubTab === 'learning' && 'Learning & Development'}
                        {hcmSubTab === 'self-service' && 'Employee Self-Service'}
                      </p>
                      <p className="mt-2 text-sm font-medium text-slate-400 max-w-sm text-center">
                        {hcmSubTab === 'performance' && 'Set OKRs, run 360-degree appraisals, and track performance trends. Coming soon.'}
                        {hcmSubTab === 'learning' && 'Assign training courses, track completions, and issue certificates. Coming soon.'}
                        {hcmSubTab === 'self-service' && 'Employees can view payslips, request leave, and update personal info from their own portal. Coming soon.'}
                      </p>
                    </div>
                  )}

                </div>

                {/* Add Employee Drawer */}
                <AddEmployeeDrawer
                  isOpen={isAddEmployeeOpen}
                  onClose={() => setIsAddEmployeeOpen(false)}
                  activeColorBg={activeColor.bg}
                />
                </>
                )}
              </section>
            )}

            {/* -------------------- MAIN PANEL G: SETTINGS MODULE -------------------- */}
            {activeModule === 'settings' && (
              <section className="flex flex-1 flex-col overflow-hidden bg-slate-50">
                <div className="p-6 overflow-y-auto flex-1">
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm max-w-[700px] mx-auto p-6">
                    
                    {/* General Settings */}
                    {settingsTab === 'general' && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h3 className="text-sm font-bold text-slate-800">General Workspace Configuration</h3>
                          <p className="text-xs text-slate-400">Configure parameters for your workspace.</p>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                          <label className="text-[11px] font-bold text-slate-400 uppercase">Workspace Name</label>
                          <input
                            type="text"
                            value={workspaceName}
                            onChange={(e) => setWorkspaceName(e.target.value)}
                            className="max-w-[400px] rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-400 outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <label className="text-[11px] font-bold text-slate-400 uppercase">Your Display Name</label>
                          <input
                            type="text"
                            value={userName}
                            disabled
                            className="max-w-[400px] rounded-lg border border-slate-200 px-3 py-2 text-xs bg-slate-50 cursor-not-allowed outline-none"
                          />
                          <span className="text-[10px] text-slate-400">Display name can be changed inside Auth modules.</span>
                        </div>
                      </div>
                    )}

                    {/* Themes & Branding customize */}
                    {settingsTab === 'branding' && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h3 className="text-sm font-bold text-slate-800">Themes & Custom Branding</h3>
                          <p className="text-xs text-slate-400">Personalize workspace active accents and buttons.</p>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-400 uppercase">Brand Theme Color</label>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2">
                            {(Object.keys(themeColors) as ColorTheme[]).map((col) => (
                              <button
                                key={col}
                                onClick={() => setThemeColor(col)}
                                className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border text-xs capitalize transition-all ${
                                  themeColor === col
                                    ? `border-slate-800 bg-slate-50 font-semibold ring-2 ring-slate-100`
                                    : 'border-slate-200 hover:bg-slate-50'
                                }`}
                              >
                                <span className={`h-4 w-4 rounded-full ${themeColors[col].bg}`} />
                                <span>{col}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center gap-3">
                          <div className={`h-8 w-8 rounded-lg ${activeColor.bg} text-white flex items-center justify-center font-bold text-xs`}>
                            BD
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-800">Visual accent updated!</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">Buttons, icons, and focus outlines match the {themeColor} theme.</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Subscription tier */}
                    {settingsTab === 'billing' && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h3 className="text-sm font-bold text-slate-800">Billing Plans & Invoices</h3>
                          <p className="text-xs text-slate-400">View details of your workspace plans.</p>
                        </div>

                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                          <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                            <div>
                              <span className="text-xs font-bold text-slate-800 block">Workspace Free Tier</span>
                              <span className="text-[10px] text-slate-400">Limited to 5 members and basic integration options.</span>
                            </div>
                            <span className="text-[11px] font-bold text-[#007fff] bg-[#007fff]/10 px-2 py-0.5 rounded-full">Active</span>
                          </div>
                          
                          <div className="p-4 flex justify-between items-center bg-white flex-wrap gap-4">
                            <div>
                              <div className="text-xs text-slate-700">Need infinite file limits, custom fields or ERP API endpoints?</div>
                            </div>
                            <button
                              onClick={() => alert('Redirecting to stripe checkout...')}
                              className="px-4 py-2 bg-[#007fff] text-white text-xs font-bold rounded-lg hover:bg-[#006bd6]"
                            >
                              Upgrade to Pro ($12/user)
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              </section>
            )}
          </>
        )}

      </main>

      {/* -------------------- 4. GLOBAL INTERACTIVE MODALS -------------------- */}

      {/* MODAL 1: ADD CHANNEL */}
      {isAddChannelOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-800">Create Channel</h3>
              <button onClick={() => setIsAddChannelOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={16} /></button>
            </div>
            <form onSubmit={handleAddChannel} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Channel Name</label>
                <input
                  type="text"
                  required
                  value={newChannelName}
                  onChange={(e) => setNewChannelName(e.target.value)}
                  placeholder="e.g. backend-updates"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-400 outline-none"
                />
              </div>
              <button type="submit" className={`w-full py-2 text-xs font-bold text-white rounded-lg ${activeColor.bg}`}>
                Create Channel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: NEW DIRECT MESSAGE */}
      {isNewMessageOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-800">Start Conversation</h3>
              <button onClick={() => setIsNewMessageOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={16} /></button>
            </div>
            <form onSubmit={handleAddDm} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Recipient Name</label>
                <input
                  type="text"
                  required
                  value={newDmName}
                  onChange={(e) => setNewDmName(e.target.value)}
                  placeholder="e.g. Jessica Vance"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-400 outline-none"
                />
              </div>
              <button type="submit" className={`w-full py-2 text-xs font-bold text-white rounded-lg ${activeColor.bg}`}>
                Launch Chat
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: CREATE TASK */}
      {isCreateTaskOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-800">Create Workspace Task</h3>
              <button onClick={() => setIsCreateTaskOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={16} /></button>
            </div>
            <form onSubmit={handleCreateTask} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Task Title</label>
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Add unit test for Auth screen"
                  className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-400"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                <textarea
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  placeholder="Task scope details..."
                  className="rounded-lg border border-slate-200 px-3 py-2 min-h-[70px] outline-none focus:border-blue-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Priority</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as 'low' | 'normal' | 'high' | 'urgent')}
                    className="rounded-lg border border-slate-200 px-2 py-1.5"
                  >
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Category Tab</label>
                  <select
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value as 'primary' | 'other' | 'later')}
                    className="rounded-lg border border-slate-200 px-2 py-1.5"
                  >
                    <option value="primary">Primary</option>
                    <option value="other">Other</option>
                    <option value="later">Later</option>
                  </select>
                </div>
              </div>

              <button type="submit" className={`w-full py-2 text-xs font-bold text-white rounded-lg mt-2 ${activeColor.bg}`}>
                Add Task to Inbox
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: CREATE EVENT */}
      {isCreateEventOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Add Event</h3>
                <span className="text-[10px] text-slate-400">Date: {selectedDate}</span>
              </div>
              <button onClick={() => setIsCreateEventOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={16} /></button>
            </div>
            
            <form onSubmit={handleCreateEvent} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Event Title</label>
                <input
                  type="text"
                  required
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  placeholder="e.g. Engineering Sync"
                  className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Time</label>
                  <input
                    type="text"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    placeholder="e.g. 10:00 AM"
                    className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-400"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Event Color</label>
                  <select
                    value={newEventColor}
                    onChange={(e) => setNewEventColor(e.target.value)}
                    className="rounded-lg border border-slate-200 px-2 py-2"
                  >
                    <option value="bg-blue-500">Blue Accent</option>
                    <option value="bg-purple-500">Purple Accent</option>
                    <option value="bg-amber-500">Orange Accent</option>
                    <option value="bg-emerald-500">Green Accent</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                <textarea
                  value={newEventDesc}
                  onChange={(e) => setNewEventDesc(e.target.value)}
                  placeholder="Details of the event..."
                  className="rounded-lg border border-slate-200 px-3 py-2 min-h-[50px] outline-none focus:border-blue-400"
                />
              </div>

              <button type="submit" className={`w-full py-2 text-xs font-bold text-white rounded-lg mt-2 ${activeColor.bg}`}>
                Schedule Event
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: INVITE TEAM MEMBER */}
      {isInviteMemberOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-800">Invite Team Member</h3>
              <button onClick={() => setIsInviteMemberOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={16} /></button>
            </div>

            <form onSubmit={handleInviteMember} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Full Name</label>
                <input
                  type="text"
                  required
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  placeholder="e.g. Jessica Vance"
                  className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-400"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Email Address</label>
                <input
                  type="email"
                  required
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                  placeholder="e.g. jessica@bigdataerp.com"
                  className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Workspace Role</label>
                  <select
                    value={newMemberRole}
                    onChange={(e) => setNewMemberRole(e.target.value as 'Owner' | 'Admin' | 'Member' | 'Guest')}
                    className="rounded-lg border border-slate-200 px-2 py-2"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Member">Member</option>
                    <option value="Guest">Guest</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Department</label>
                  <select
                    value={newMemberDept}
                    onChange={(e) => setNewMemberDept(e.target.value as 'Engineering' | 'Design' | 'Product' | 'Marketing' | 'HR')}
                    className="rounded-lg border border-slate-200 px-2 py-2"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Product">Product</option>
                    <option value="Marketing">Marketing</option>
                    <option value="HR">HR</option>
                  </select>
                </div>
              </div>

              <button type="submit" className={`w-full py-2 text-xs font-bold text-white rounded-lg mt-2 ${activeColor.bg}`}>
                Send Invite
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 6: NEW ENTRY (PREMIUM LAYERED AESTHETIC) */}
      {isNewEntryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[8px] animate-in fade-in duration-200">
          <div className="w-full max-w-[500px] rounded-[24px] border border-[#E5EAF3] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.14)] animate-in zoom-in-95 duration-300">
            
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D8BFF] to-[#2563EB] shadow-[0_8px_20px_rgba(37,99,235,0.25)] text-white">
                  <Plus size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-[20px] font-bold text-slate-900 tracking-tight leading-tight">New Entry</h3>
                  <p className="text-[13px] font-medium text-slate-500 mt-0.5">Record a ledger transaction in the General Ledger.</p>
                </div>
              </div>
              <button onClick={() => setIsNewEntryOpen(false)} className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors">
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert("Entry saved!"); setIsNewEntryOpen(false); }} className="flex flex-col gap-5">
              
              {/* Section: Transaction Details */}
              <div className="bg-[#F8FAFC] border border-[#EEF2F7] rounded-[18px] p-[18px] flex flex-col gap-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-[12px] font-bold text-slate-700 uppercase tracking-wider">Transaction Details</h4>
                </div>
                
                <div className="flex flex-col gap-1.5 relative">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date</label>
                  <div 
                    className={`flex cursor-pointer items-center justify-between rounded-[14px] border bg-white px-4 py-3 transition-all shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${isDatePickerOpen ? 'border-[#0D8BFF] shadow-[0_0_0_4px_rgba(13,139,255,0.12)]' : 'border-[#D8E0EC] hover:border-[#CBD5E1]'}`}
                    onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                  >
                    <div className="flex items-center gap-3">
                      <CalendarIcon size={16} className="text-[#0D8BFF]" />
                      <span className="text-[14px] font-medium text-slate-800">
                        {entryDate ? new Date(entryDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Select date'}
                      </span>
                    </div>
                  </div>
                  
                  {isDatePickerOpen && (
                    <div className="absolute top-full left-0 z-50 mt-2 p-4 rounded-[18px] border border-slate-200 bg-white shadow-none animate-in fade-in slide-in-from-top-1 w-[280px]">
                      <div className="flex items-center justify-between mb-4">
                        <button type="button" className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><ChevronLeft size={16} /></button>
                        <span className="text-[13px] font-bold text-slate-800">May 2026</span>
                        <button type="button" className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><ChevronRight size={16} /></button>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                          <div key={day} className="text-[10px] font-bold text-slate-400 uppercase">{day}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {/* Sample month dates: 1 to 31 */}
                        {Array.from({ length: 31 }, (_, i) => {
                          const dateObj = new Date(2026, 4, i + 1);
                          const dateStr = dateObj.toISOString().split('T')[0];
                          const isSelected = dateStr === entryDate;
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => { setEntryDate(dateStr); setIsDatePickerOpen(false); }}
                              className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-medium transition-all ${isSelected ? 'bg-gradient-to-br from-[#0D8BFF] to-[#0066FF] text-white shadow-[0_4px_12px_rgba(13,139,255,0.3)]' : 'text-slate-700 hover:bg-slate-100'}`}
                            >
                              {i + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

              {(() => {
                const accountOptions = [
                  { id: '1000', title: 'Cash and Bank', subtitle: '1000 • Asset', icon: <DollarSign size={16} strokeWidth={2.5} />, color: 'text-emerald-600 bg-emerald-50' },
                  { id: '4000', title: 'Project Revenue', subtitle: '4000 • Income', icon: <Briefcase size={16} strokeWidth={2.5} />, color: 'text-blue-600 bg-blue-50' },
                  { id: '5000', title: 'Operating Expenses', subtitle: '5000 • Expense', icon: <ShoppingCart size={16} strokeWidth={2.5} />, color: 'text-rose-600 bg-rose-50' }
                ];
                const selectedAcc = accountOptions.find(a => a.id === entryAccount);
                
                return (
                  <div className="flex flex-col gap-1.5 relative">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Account</label>
                    <div 
                      className={`flex cursor-pointer items-center justify-between rounded-[14px] border bg-white px-4 py-2.5 transition-all shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${isAccountDropdownOpen ? 'border-[#0D8BFF] shadow-[0_0_0_4px_rgba(13,139,255,0.12)]' : 'border-[#D8E0EC] hover:border-[#CBD5E1]'}`}
                      onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                    >
                      {selectedAcc ? (
                        <div className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${selectedAcc.color}`}>
                            {selectedAcc.icon}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[14px] font-bold text-slate-800 leading-tight">{selectedAcc.title}</span>
                            <span className="text-[11px] font-medium text-slate-500 leading-tight">{selectedAcc.subtitle}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-[14px] py-1.5">Select an account...</span>
                      )}
                      <ChevronDown size={16} className={`text-slate-400 transition-transform ${isAccountDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                    
                    {isAccountDropdownOpen && (
                      <div className="absolute top-full left-0 right-0 z-50 mt-1.5 flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-none animate-in fade-in slide-in-from-top-1 p-1">
                        {accountOptions.map((acc) => (
                          <div 
                            key={acc.id}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors ${entryAccount === acc.id ? 'bg-slate-50' : 'hover:bg-slate-50'}`}
                            onClick={() => { setEntryAccount(acc.id); setIsAccountDropdownOpen(false); }}
                          >
                            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${acc.color}`}>
                              {acc.icon}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[14px] font-bold text-slate-800 leading-tight">{acc.title}</span>
                              <span className="text-[11px] font-medium text-slate-500 leading-tight">{acc.subtitle}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Description</label>
                <input
                  type="text"
                  required
                  placeholder="Enter short description"
                  value={entryDesc}
                  onChange={(e) => setEntryDesc(e.target.value)}
                  className="rounded-[14px] border border-[#D8E0EC] bg-white px-4 py-3 text-[14px] text-slate-900 outline-none transition-all placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.04)] focus:border-[#0D8BFF] focus:shadow-[0_0_0_4px_rgba(13,139,255,0.12)]"
                />
              </div>
              </div>

              {/* Section: Amount */}
              <div className="bg-[#F8FAFC] border border-[#EEF2F7] rounded-[18px] p-[18px] flex flex-col gap-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-[12px] font-bold text-slate-700 uppercase tracking-wider">Amount</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Debit</label>
                    <input
                      type="text"
                      required
                      value={entryDebit}
                      onChange={(e) => setEntryDebit(e.target.value)}
                      className="rounded-[14px] border border-[#D8E0EC] bg-white px-4 py-3 text-[14px] text-slate-900 outline-none transition-all shadow-[0_1px_2px_rgba(15,23,42,0.04)] focus:border-[#0D8BFF] focus:shadow-[0_0_0_4px_rgba(13,139,255,0.12)] font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Credit</label>
                    <input
                      type="text"
                      required
                      value={entryCredit}
                      onChange={(e) => setEntryCredit(e.target.value)}
                      className="rounded-[14px] border border-[#D8E0EC] bg-white px-4 py-3 text-[14px] text-slate-900 outline-none transition-all shadow-[0_1px_2px_rgba(15,23,42,0.04)] focus:border-[#0D8BFF] focus:shadow-[0_0_0_4px_rgba(13,139,255,0.12)] font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Section: Attachment */}
              <div className="flex flex-col gap-1.5 mt-2">
                <label className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Attachment <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-400">Optional</span>
                </label>
                <div className="flex cursor-pointer items-center justify-center rounded-[14px] border border-dashed border-[#D8E0EC] bg-slate-50 px-4 py-5 text-[14px] font-medium text-slate-500 transition-all hover:border-[#0D8BFF] hover:bg-blue-50/50 hover:text-[#0D8BFF]">
                  Upload receipt or document
                </div>
              </div>

              <button type="submit" className="w-full flex items-center justify-center rounded-[14px] h-[58px] mt-2 bg-gradient-to-br from-[#0D8BFF] to-[#0066FF] shadow-[0_12px_24px_rgba(13,139,255,0.28)] text-[16px] font-bold text-white transition-all hover:opacity-95 active:scale-[0.98]">
                Save Entry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* NEW INVOICE MODAL */}
      {isNewInvoiceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 backdrop-blur-[8px] animate-in fade-in">
          <div className="w-full max-w-[640px] rounded-[24px] border border-[#E5EAF3] bg-[#FFFFFF] p-8 shadow-[0_24px_80px_rgba(15,23,42,0.14)] animate-in zoom-in-95 relative max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="mb-6 flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#0D8BFF] to-[#0066FF] shadow-[0_8px_16px_rgba(13,139,255,0.24)]">
                  <FileText size={24} className="text-white" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-[20px] font-black text-slate-900 tracking-tight">New Invoice</h3>
                  <p className="text-[13px] font-medium text-slate-500 mt-0.5">Create a client invoice for services, projects, retainers.</p>
                </div>
              </div>
              <button onClick={() => setIsNewInvoiceOpen(false)} className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert("Invoice Saved!"); setIsNewInvoiceOpen(false); }} className="flex flex-col gap-5">
              
              {/* Section: Top Fields */}
              <div className="bg-[#F8FAFC] border border-[#EEF2F7] rounded-[18px] p-[18px] flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Client</label>
                    <div className="relative cursor-pointer">
                      <div className="flex w-full items-center justify-between rounded-[14px] border border-[#D8E0EC] bg-white px-4 py-3 text-[14px] font-bold text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300 transition-all">
                        Select client
                        <ChevronDown size={16} className="text-slate-400" />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Currency</label>
                    <div className="relative cursor-pointer">
                      <div className="flex w-full items-center justify-between rounded-[14px] border border-[#D8E0EC] bg-white px-4 py-3 text-[14px] font-bold text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300 transition-all">
                        GHS - Ghanaian Cedi
                        <ChevronDown size={16} className="text-slate-400" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <FormInput
                    label="Invoice Date"
                    value={newInvoiceDate}
                    onChange={setNewInvoiceDate}
                    type="date"
                    required
                  />
                  <FormInput
                    label="Due Date"
                    value={newInvoiceDueDate}
                    onChange={setNewInvoiceDueDate}
                    type="date"
                    required
                  />
                </div>
              </div>

              {/* Section: Line Items */}
              <div className="flex flex-col gap-3">
                <h4 className="text-[12px] font-bold text-slate-700 uppercase tracking-wider ml-1">Invoice Items</h4>
                <div className="rounded-[14px] border border-[#EEF2F7] overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8FAFC] border-b border-[#EEF2F7]">
                      <tr>
                        <th className="px-4 py-2.5 text-[11px] font-bold text-slate-500 uppercase">Description</th>
                        <th className="px-4 py-2.5 text-[11px] font-bold text-slate-500 uppercase w-16 text-center">Qty</th>
                        <th className="px-4 py-2.5 text-[11px] font-bold text-slate-500 uppercase w-24 text-right">Rate</th>
                        <th className="px-4 py-2.5 text-[11px] font-bold text-slate-500 uppercase w-24 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF2F7]">
                      <tr className="bg-white">
                        <td className="p-2">
                          <input type="text" placeholder="Service description" className="w-full bg-transparent text-[13px] font-medium outline-none px-2 py-1 text-slate-900" />
                        </td>
                        <td className="p-2">
                          <input type="text" placeholder="1" className="w-full bg-transparent text-[13px] font-medium outline-none px-2 py-1 text-center text-slate-900" />
                        </td>
                        <td className="p-2">
                          <input type="text" placeholder="0.00" className="w-full bg-transparent text-[13px] font-medium outline-none px-2 py-1 text-right text-slate-900" />
                        </td>
                        <td className="p-2">
                          <input type="text" placeholder="0.00" readOnly className="w-full bg-transparent text-[13px] font-bold outline-none px-2 py-1 text-right text-slate-400" />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="bg-[#F8FAFC] border-t border-[#EEF2F7] p-2 flex justify-between items-center">
                    <button type="button" className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold text-[#0D8BFF] hover:bg-blue-50 transition-colors">
                      <Plus size={14} /> Add Item
                    </button>
                    <div className="text-[13px] font-bold text-slate-700 pr-4">Total: GHS 0.00</div>
                  </div>
                </div>
              </div>

              {/* Section: Notes */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Notes</label>
                <textarea
                  placeholder="Optional note to client..."
                  className="min-h-[80px] rounded-[14px] border border-[#D8E0EC] bg-white px-4 py-3 text-[13px] font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.04)] focus:border-[#0D8BFF] focus:shadow-[0_0_0_4px_rgba(13,139,255,0.12)] resize-none"
                />
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsNewInvoiceOpen(false)} className="rounded-[12px] px-4 py-2.5 text-[14px] font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors">
                  Cancel
                </button>
                <button type="button" className="rounded-[12px] border border-[#D8E0EC] bg-white shadow-sm px-4 py-2.5 text-[14px] font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                  Save as Draft
                </button>
                <button type="submit" className="flex items-center gap-2 rounded-[12px] bg-gradient-to-br from-[#0D8BFF] to-[#0066FF] shadow-[0_4px_14px_rgba(13,139,255,0.25)] px-6 py-2.5 text-[14px] font-bold text-white transition-all hover:opacity-95 active:scale-[0.98]">
                  <Send size={16} /> Save & Send
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
