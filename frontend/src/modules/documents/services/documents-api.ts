import type { Document, Folder } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_DOCUMENTS_SERVICE_URL || '/api/documents';

/**
 * Documents Microservice API Client
 */
export const documentsApi = {
  async getDocuments(folderId?: string): Promise<Document[]> {
    const url = folderId ? `${BASE_URL}?folderId=${folderId}` : BASE_URL;
    const res = await fetch(url);
    return res.json();
  },

  async getFolders(parentId?: string): Promise<Folder[]> {
    const url = parentId ? `${BASE_URL}/folders?parentId=${parentId}` : `${BASE_URL}/folders`;
    const res = await fetch(url);
    return res.json();
  },

  async uploadDocument(file: File, folderId: string): Promise<Document> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folderId', folderId);
    const res = await fetch(`${BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });
    return res.json();
  },

  async deleteDocument(id: string): Promise<void> {
    await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  },
};
