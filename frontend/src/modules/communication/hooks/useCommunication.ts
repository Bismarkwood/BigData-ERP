import { useState } from 'react';

export function useCommunication() {
  const [channels, setChannels] = useState<string[]>(['general', 'welcome', 'engineering-talk']);
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [selectedDm, setSelectedDm] = useState<string | null>(null);

  return {
    channels,
    setChannels,
    selectedChannel,
    setSelectedChannel,
    selectedDm,
    setSelectedDm,
  };
}
