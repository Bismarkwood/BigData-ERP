import { useState, useRef } from 'react';
import type { Message } from '../types';

export function useAIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      content: "Hello! I am your AI Workspace Assistant. I can summarize notifications, track your tasks, search the calendar, or draft emails for you. How can I help you today?",
      timestamp: '10:46 AM',
    },
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [aiSubTab, setAiSubTab] = useState<'chat' | 'writer' | 'templates'>('chat');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const addMessage = (message: Message) => {
    setMessages(prev => [...prev, message]);
  };

  return {
    messages,
    setMessages,
    aiInput,
    setAiInput,
    isAiTyping,
    setIsAiTyping,
    aiSubTab,
    setAiSubTab,
    chatEndRef,
    addMessage,
  };
}
