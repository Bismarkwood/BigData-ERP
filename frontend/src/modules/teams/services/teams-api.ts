import type { TeamMember, Invitation } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_TEAMS_SERVICE_URL || '/api/teams';

/**
 * Teams Microservice API Client
 */
export const teamsApi = {
  async getMembers(department?: string): Promise<TeamMember[]> {
    const url = department ? `${BASE_URL}/members?department=${department}` : `${BASE_URL}/members`;
    const res = await fetch(url);
    return res.json();
  },

  async inviteMember(email: string, role: string): Promise<Invitation> {
    const res = await fetch(`${BASE_URL}/invitations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, role }),
    });
    return res.json();
  },

  async updateMemberRole(memberId: string, role: string): Promise<TeamMember> {
    const res = await fetch(`${BASE_URL}/members/${memberId}/role`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    });
    return res.json();
  },

  async removeMember(memberId: string): Promise<void> {
    await fetch(`${BASE_URL}/members/${memberId}`, { method: 'DELETE' });
  },
};
