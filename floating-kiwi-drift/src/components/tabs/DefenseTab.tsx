"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Terminal, Cloud, Box, HardDrive, ToggleLeft, ToggleRight } from 'lucide-react';

interface DefenseTabProps {}

export const DefenseTab: React.FC<DefenseTabProps> = () => {
  const features = [
    {
      id: 'scriptBlocking',
      title: 'Behavioral Script Blocking',
      icon: Terminal,
      desc: 'Kills destructive PowerShell/scripts silently',
      enabled: true,
      stats: '12 blocked today',
    },
    {
      id: 'cloudScan',
      title: 'Pre-Execution Cloud Scanning',
      icon: Cloud,
      desc: 'Checks files against global DB in milliseconds',
      enabled: true,
      stats: '2,847 scans • 0.3ms avg',
    },
    {
      id: 'sandbox',
      title: 'Background Sandbox & Hold',
      icon: Box,
      desc: 'Freezes unknown files in isolated environment',
      enabled: true,
      stats: '3 files held for review',
    },
    {
      id: 'integrity',
      title: 'File Integrity Guard',
      icon: HardDrive,
      desc: 'Watches core OS files for unauthorized changes',
      enabled: true,
      stats: '1,247 files protected',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
        <Terminal className="w-4 h-4" />
        <span>Invisible Background Defense • Zero-popup protection</span>
      </div>
      <div className="space-y-3">
        {features.map(feature => (
          <div key={feature.id} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{feature.title}</h4>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 font-mono">{feature.stats}</span>
                <button
                  className={cn(
                    'relative w-10 h-6 rounded-full transition-colors',
                    feature.enabled ? 'bg-green-500' : 'bg-gray-300'
                  )}
                  aria-label={feature.enabled ? 'Disable' : 'Enable'}
                >
                  <div className={cn(
                    'absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform',
                    feature.enabled ? 'left-4.5' : 'left-0.5'
                  )} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-center gap-2 text-xs text-yellow-800">
          <Terminal className="w-4 h-4" />
          <span>Last 24h: 47 silent blocks • 0 false positives • 0 user interruptions</span>
        </div>
      </div>
    </div>
  );
};