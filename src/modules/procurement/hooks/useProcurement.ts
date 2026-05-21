import { useState } from 'react';

export function useProcurement() {
  const [procurementSubTab, setProcurementSubTab] = useState<
    'overview' | 'purchase-orders' | 'vendors' | 'requests' | 'contracts'
  >('overview');

  return {
    procurementSubTab,
    setProcurementSubTab,
  };
}
