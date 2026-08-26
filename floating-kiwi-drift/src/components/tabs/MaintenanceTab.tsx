"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { RefreshCw, Database, Clock, CheckCircle, RotateCcw } from 'lucide-react';

interface MaintenanceTabProps {}

export const MaintenanceTab: React.FC<MaintenanceTabProps> = () => {
  const features = [
    {
      id: 'silentPatch',
      title: 'Silent Patching',
      icon: RefreshCw,
      desc: 'Installs critical definitions without restarts',
      enabled: true,
      lastRun: '2 hours ago',
      nextRun: 'In 4 hours',
    },
    {
      id: 'idleBackup',
      title: 'Idle-State Backups',
      icon: Database,
      desc: 'Backs up critical files when PC is idle',
      enabled: true,
      lastRun: 'Last night 3:42 AM',
      nextRun: 'When idle > 30 min',
    },
  ];

  const patchHistory = [
    { name: 'Security Definitions v2024.12.15', time: '2 hours ago', status: 'Success' },
    { name: 'Engine Update 4.2.1', time: 'Yesterday', status: 'Success' },
    { name: 'Threat Intelligence Feed', time: '3 days ago', status: 'Success' },
    { name: 'Behavioral Rules Update', time: '1 week ago', status: 'Success' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
        <RotateCcw className="w-4 h-4" />
        <span>Low-Impact Maintenance • Background operations only</span>
      </div>
      <div className="space-y-3 mb-4">
        {features.map(feature => (
          <div key={feature.id} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{feature.title}</h4>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>Last: {feature.lastRun}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <RotateCcw className="w-3 h-3" />
                  <span>Next: {feature.nextRun}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 pt-3">
        <h5 className="font-semibold text-gray-900 text-sm mb-2">Recent Patch History</h5>
        <div className="space-y-1 max-h-40 overflow-y-auto">
          {patchHistory.map((patch, i) => (
            <div key={i} className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded border border-gray-100">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-green-500" />
                <span className="font-mono text-gray-700">{patch.name}</span>
              </div>
              <div className="flex items-center gap-2 text-right">
                <span className="text-green-600 font-medium">{patch.status}</span>
                <span className="text-gray-500">{patch.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};