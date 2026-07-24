export interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export interface AITemplate {
  id: string;
  name: string;
  description: string;
  category: 'email' | 'report' | 'summary' | 'analysis';
  prompt: string;
}
