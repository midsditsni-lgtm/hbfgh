"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { BotMessage } from './BotMessage';

interface SpeechBubbleProps {
  message: string;
  state: 'friend' | 'guard' | 'advisor';
  className?: string;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({ message, state, className }) => {
  const borderColors = {
    friend: 'border-yellow-600',
    guard: 'border-red-500 animate-pulse',
    advisor: 'border-blue-500',
  };

  const bgColors = {
    friend: 'bg-white',
    guard: 'bg-red-50',
    advisor: 'bg-blue-50',
  };

  const textColors = {
    friend: 'text-gray-800',
    guard: 'text-red-900 font-bold',
    advisor: 'text-blue-900 font-medium',
  };

  // Ensure message is never undefined
  const displayMessage = message || "Beep boop! System ready.";

  return (
    <div className={cn('relative', className)}>
      <div className={cn(
        'absolute bottom-full right-0 mb-2 max-w-xs min-w-[200px] px-3 py-2 rounded-lg text-xs leading-relaxed shadow-lg',
        'border-2',
        borderColors[state],
        bgColors[state],
        textColors[state]
      )}>
        <BotMessage text={displayMessage} />
        <div className={cn(
          'absolute bottom-[-6px] right-4 w-0 h-0 border-3 border-transparent',
          state === 'friend' && 'border-t-white border-t-3',
          state === 'guard' && 'border-t-red-50 border-t-3',
          state === 'advisor' && 'border-t-blue-50 border-t-3'
        )} />
      </div>
    </div>
  );
};