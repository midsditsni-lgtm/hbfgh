"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { useSecurityApp } from '@/hooks/useSecurityApp';
import { OverviewPanel } from './OverviewPanel';
import { OptionsPanel } from './OptionsPanel';
import { Layout, Settings } from 'lucide-react';

export const SecurityWindow: React.FC = () => {
  const { state, setViewMode } = useSecurityApp();

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div 
        className="relative w-[650px] h-[450px] bg-black rounded-lg shadow-2xl border border-gray-800 overflow-hidden flex flex-col"
      >
        {/* Window Title Bar - clean, no dots */}
        <div className="px-4 py-3 bg-black border-b border-gray-800 flex-shrink-0">
          <h1 className="text-xs font-medium text-gray-400 text-center">SHIELD-OS Security Center v4.2.1</h1>
        </div>

        {/* View Switcher Tab Bar */}
        <div className="flex border-b border-gray-800 bg-black/50 px-1 flex-shrink-0">
          <button
            onClick={() => setViewMode('overview')}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium transition-all border-b-2',
              state.viewMode === 'overview'
                ? 'text-green-400 border-green-600 bg-black'
                : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900 border-transparent'
            )}
          >
            <Layout className="w-4 h-4" />
            <span>Overview</span>
          </button>
          <button
            onClick={() => setViewMode('options')}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium transition-all border-b-2',
              state.viewMode === 'options'
                ? 'text-green-400 border-green-600 bg-black'
                : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900 border-transparent'
            )}
          >
            <Settings className="w-4 h-4" />
            <span>Options</span>
          </button>
        </div>

        {/* Content Area - scrollable */}
        <div className="flex-1 overflow-y-auto">
          {state.viewMode === 'overview' && <OverviewPanel />}
          {state.viewMode === 'options' && <OptionsPanel />}
        </div>

        {/* Status Bar */}
        <div className="px-4 py-2 bg-black border-t border-gray-800 flex items-center justify-between text-xs text-gray-500 flex-shrink-0">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Protected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Firewall: {state.firewallEnabled ? 'On' : 'Off'}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Definitions: Current
            </span>
          </div>
          <span>Build 2024.12.15 • SHIELD-OS</span>
        </div>
      </div>
    </div>
  );
};