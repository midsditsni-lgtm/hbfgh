"use client";

import React, { useEffect, useRef, useState } from 'react';

interface BotMessageProps {
  text: string;
  speed?: number;
}

export const BotMessage: React.FC<BotMessageProps> = ({ text, speed = 20 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const indexRef = useRef(0);

  useEffect(() => {
    const safeText = text || "";
    setDisplayedText('');
    indexRef.current = 0;
    setIsTyping(safeText.length > 0);

    const type = () => {
      if (indexRef.current < safeText.length) {
        setDisplayedText(prev => prev + safeText[indexRef.current]);
        indexRef.current++;
        timeoutRef.current = setTimeout(type, speed);
      } else {
        setIsTyping(false);
      }
    };

    if (safeText.length > 0) {
      type();
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text, speed]);

  return (
    <span className="font-mono tracking-wide">
      {displayedText}
      {isTyping && <span className="animate-pulse text-yellow-500">_</span>}
    </span>
  );
};