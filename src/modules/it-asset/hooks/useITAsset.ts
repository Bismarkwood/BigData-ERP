import { useState } from 'react';

export function useITAsset() {
  const [itAssetSubTab, setItAssetSubTab] = useState<
    'overview' | 'inventory' | 'licenses' | 'maintenance' | 'reports'
  >('overview');

  return {
    itAssetSubTab,
    setItAssetSubTab,
  };
}
