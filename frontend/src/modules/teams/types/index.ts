export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Guest';
  department: 'Engineering' | 'Design' | 'Product' | 'Marketing' | 'HR';
  status: 'online' | 'offline' | 'away';
  initials: string;
  avatarColor: string;
}

export interface Invitation {
  id: string;
  email: string;
  role: 'Admin' | 'Member' | 'Guest';
  invitedBy: string;
  invitedAt: string;
  status: 'pending' | 'accepted' | 'expired';
}
