"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export const Toggle: React.FC<ToggleProps> = ({ 
  checked, 
  onChange, 
  label, 
  description, 
  disabled, 
  icon 
}) => {
  return (
    <label className="flex items-center gap-3 p-3 bg-black rounded-lg border border-gray-800 hover:border-green-600/50 transition-colors group">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          className="sr-only peer"
        />
        <div className={cn(
          "w-11 h-6 rounded-full transition-colors peer-focus:ring-2 peer-focus:ring-green-500/50",
          checked ? "bg-green-600" : "bg-gray-700"
        )}>
          <div className={cn(
            "absolute top-0.5 left-0.5 w-5 h-5 bg-gray-100 rounded-full shadow transition-transform",
            checked ? "translate-x-5" : "translate-x-0"
          )} />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {icon && <span className="text-green-400">{icon}</span>}
          <h4 className="font-medium text-white text-sm truncate">{label}</h4>
        </div>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5 truncate">{description}</p>
        )}
      </div>
    </label>
  );
};