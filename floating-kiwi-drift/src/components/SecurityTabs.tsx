"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { AlertingTab } from './tabs/AlertingTab';
import { DefenseTab } from './tabs/DefenseTab';
import { NetworkTab } from './tabs/NetworkTab';
import { MaintenanceTab } from './tabs/MaintenanceTab';
import { IntegrationTab } from './tabs/IntegrationTab';

type ActiveTab = 'alerting' | 'defense' | 'network' | 'maintenance' | 'integration';

interface SecurityTabsProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  className?: string;
}

const tabs = [
  { id: 'alerting' as ActiveTab, label: 'Smart Alerting', icon: '🛡️' },
  { id: 'defense' as ActiveTab, label: 'Background Defense', icon: '🔒' },
  { id: 'network' as ActiveTab, label: 'Network Control', icon: '🌐' },
  { id: 'maintenance' as ActiveTab, label: 'Maintenance', icon: '⚙️' },
  { id: 'integration' as ActiveTab, label: 'Integration', icon: '🤖' },
];

export const SecurityTabs: React.FC<SecurityTabsProps> = ({ activeTab, onTabChange, className }) => {
  return (
    <div className={cn('flex flex-col h-full', className)}>
      <div className="flex border-b border-yellow-600/30 bg-yellow-50/50 rounded-t-lg">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              'flex items-center gap-1 px-3 py-2 text-xs font-medium transition-all',
              'rounded-t-lg border-b-2 border-transparent',
              activeTab === tab.id
                ? 'bg-white text-gray-900 border-yellow-500 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-yellow-50/50'
            )}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-3 bg-white rounded-b-lg">
        {activeTab === 'alerting' && <AlertingTab />}
        {activeTab === 'defense' && <DefenseTab />}
        {activeTab === 'network' && <NetworkTab />}
        {activeTab === 'maintenance' && <MaintenanceTab />}
        {activeTab === 'integration' && <IntegrationTab />}
      </div>
    </div>
  );
};