export interface Channel {
  id: string;
  name: string;
  description: string;
  members: string[];
  isPrivate: boolean;
  createdAt: string;
}

export interface DirectMessage {
  id: string;
  participants: string[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  channelId?: string;
  dmId?: string;
  sender: string;
  content: string;
  timestamp: string;
  attachments?: string[];
  reactions?: { emoji: string; users: string[] }[];
}
