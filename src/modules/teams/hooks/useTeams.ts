import { useState } from 'react';
import type { TeamMember } from '../types';

export function useTeams() {
  const [teamSubTab, setTeamSubTab] = useState<'all' | 'departments' | 'roles'>('all');
  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string | null>(null);
  const [members, setMembers] = useState<TeamMember[]>([
    { id: 'm1', name: 'Bismark Duah', email: 'bismark@bigdataerp.com', role: 'Owner', department: 'Engineering', status: 'online', initials: 'BD', avatarColor: 'bg-teal-600' },
    { id: 'm2', name: 'Sarah Chen', email: 'sarah.c@bigdataerp.com', role: 'Admin', department: 'Product', status: 'online', initials: 'SC', avatarColor: 'bg-indigo-600' },
    { id: 'm3', name: 'David Miller', email: 'david.m@bigdataerp.com', role: 'Member', department: 'Design', status: 'away', initials: 'DM', avatarColor: 'bg-emerald-600' },
    { id: 'm4', name: 'Jessica Vance', email: 'jessica.v@bigdataerp.com', role: 'Member', department: 'Marketing', status: 'offline', initials: 'JV', avatarColor: 'bg-purple-600' },
    { id: 'm5', name: 'Robert Koffi', email: 'robert.k@bigdataerp.com', role: 'Guest', department: 'Engineering', status: 'online', initials: 'RK', avatarColor: 'bg-orange-500' },
  ]);

  const addMember = (member: TeamMember) => {
    setMembers(prev => [...prev, member]);
  };

  return {
    teamSubTab,
    setTeamSubTab,
    selectedDepartmentFilter,
    setSelectedDepartmentFilter,
    members,
    setMembers,
    addMember,
  };
}
