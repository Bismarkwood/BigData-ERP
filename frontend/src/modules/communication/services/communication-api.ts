import type { Channel, DirectMessage, ChatMessage } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_COMMUNICATION_SERVICE_URL || '/api/communication';

/**
 * Communication Microservice API Client
 */
export const communicationApi = {
  async getChannels(): Promise<Channel[]> {
    const res = await fetch(`${BASE_URL}/channels`);
    return res.json();
  },

  async getDirectMessages(): Promise<DirectMessage[]> {
    const res = await fetch(`${BASE_URL}/dms`);
    return res.json();
  },

  async getMessages(channelId: string): Promise<ChatMessage[]> {
    const res = await fetch(`${BASE_URL}/channels/${channelId}/messages`);
    return res.json();
  },

  async sendMessage(channelId: string, content: string): Promise<ChatMessage> {
    const res = await fetch(`${BASE_URL}/channels/${channelId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
    return res.json();
  },
};
