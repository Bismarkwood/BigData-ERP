import { useState } from 'react';

export function useSales() {
  const [salesSubTab, setSalesSubTab] = useState<
    'overview' | 'orders' | 'customers' | 'quotations' | 'returns'
  >('overview');

  return {
    salesSubTab,
    setSalesSubTab,
  };
}
