import type { Project, Task, Milestone } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_PROJECTS_SERVICE_URL || '/api/projects';

/**
 * Projects Microservice API Client
 */
export const projectsApi = {
  async getProjects(status?: string): Promise<Project[]> {
    const url = status ? `${BASE_URL}?status=${status}` : BASE_URL;
    const res = await fetch(url);
    return res.json();
  },

  async getProjectById(id: string): Promise<Project> {
    const res = await fetch(`${BASE_URL}/${id}`);
    return res.json();
  },

  async getTasks(projectId: string): Promise<Task[]> {
    const res = await fetch(`${BASE_URL}/${projectId}/tasks`);
    return res.json();
  },

  async getMilestones(projectId: string): Promise<Milestone[]> {
    const res = await fetch(`${BASE_URL}/${projectId}/milestones`);
    return res.json();
  },
};
