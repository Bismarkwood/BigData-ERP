import { useState } from 'react';

export function useDocuments() {
  const [documentsSubTab, setDocumentsSubTab] = useState<
    'all' | 'shared' | 'recent' | 'starred'
  >('all');
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);

  return {
    documentsSubTab,
    setDocumentsSubTab,
    selectedFolder,
    setSelectedFolder,
  };
}
