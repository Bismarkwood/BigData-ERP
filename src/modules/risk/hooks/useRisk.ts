import { useState } from 'react';

export function useRisk() {
  const [riskSubTab, setRiskSubTab] = useState<
    'overview' | 'register' | 'compliance' | 'audit-log' | 'reports'
  >('overview');

  return {
    riskSubTab,
    setRiskSubTab,
  };
}
