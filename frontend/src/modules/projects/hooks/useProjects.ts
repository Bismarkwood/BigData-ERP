import { useState } from 'react';

export function useProjects() {
  const [projectsSubTab, setProjectsSubTab] = useState<
    'overview' | 'active' | 'tasks' | 'milestones' | 'resources' | 'reports'
  >('overview');

  return {
    projectsSubTab,
    setProjectsSubTab,
  };
}
