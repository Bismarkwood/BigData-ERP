import { useState } from 'react';

export function useHCM() {
  const [hcmSubTab, setHcmSubTab] = useState<
    'overview' | 'employees' | 'payroll' | 'leave' | 'attendance' | 'recruitment'
  >('overview');

  return {
    hcmSubTab,
    setHcmSubTab,
  };
}
