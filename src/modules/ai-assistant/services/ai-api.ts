import type { Message, AITemplate } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_AI_SERVICE_URL || '/api/ai';

/**
 * AI Assistant Microservice API Client
 */
export const aiApi = {
  async sendMessage(content: string, context?: Record<string, unknown>): Promise<Message> {
    const res = await fetch(`${BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, context }),
    });
    return res.json();
  },

  async getTemplates(): Promise<AITemplate[]> {
    const res = await fetch(`${BASE_URL}/templates`);
    return res.json();
  },

  async generateFromTemplate(templateId: string, variables: Record<string, string>): Promise<string> {
    const res = await fetch(`${BASE_URL}/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId, variables }),
    });
    const data = await res.json();
    return data.content;
  },
};
