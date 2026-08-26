"use client";

import React from 'react';
import { cn } from '@/lib/utils';

const BOT_PIXELS: number[][] = [
  [0,0,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0],
  [0,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,0],
  [0,1,2,2,1,1,2,2,1,0,0,1,2,2,1,1,2,2,1,0],
  [0,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,0],
  [0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
  [0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0],
  [0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
  [0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0],
  [0,0,0,0,0,1,1,3,3,1,1,3,3,1,1,0,0,0,0,0],
  [0,0,0,0,0,1,1,3,3,1,1,3,3,1,1,0,0,0,0,0],
  [0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],
  [0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

const COLORS = {
  0: 'transparent',
  1: '#1a1a2e',
  2: '#00d4ff',
  3: '#ff6b6b',
};

interface PixelBotProps {
  state: 'friend' | 'guard' | 'advisor';
  className?: string;
}

export const PixelBot: React.FC<PixelBotProps> = ({ state, className }) => {
  const baseColor = state === 'guard' ? '#ff3333' : state === 'advisor' ? '#00d4ff' : '#1a1a2e';
  const eyeColor = state === 'guard' ? '#ff0000' : '#00d4ff';
  const accentColor = state === 'guard' ? '#ff6b6b' : state === 'advisor' ? '#00ffff' : '#ff6b6b';

  return (
    <div className={cn('relative', className)}>
      <div className="grid grid-cols-20 gap-0" style={{ width: '80px', height: '80px' }}>
        {BOT_PIXELS.flatMap((row, y) => 
          row.map((pixel, x) => {
            let color = COLORS[pixel as keyof typeof COLORS];
            if (pixel === 1) color = baseColor;
            if (pixel === 2) color = eyeColor;
            if (pixel === 3) color = accentColor;
            
            return (
              <div
                key={`${x}-${y}`}
                className="w-[4px] h-[4px]"
                style={{ backgroundColor: color }}
              />
            );
          })
        )}
      </div>
      <div className="absolute bottom-full right-0 mb-2 w-6 h-6 bg-yellow-400 rounded-full border-2 border-yellow-600 animate-pulse" />
    </div>
  );
};