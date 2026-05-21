export interface Document {
  id: string;
  title: string;
  type: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'image' | 'other';
  size: number;
  uploadedBy: string;
  uploadedAt: string;
  folder: string;
  tags: string[];
  sharedWith: string[];
  version: number;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  createdBy: string;
  createdAt: string;
  documentCount: number;
}
