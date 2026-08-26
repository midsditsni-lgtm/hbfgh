"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { FileCheck, Code2, Globe, AlertTriangle, Shield } from 'lucide-react';

interface AlertingTabProps {}

export const AlertingTab: React.FC<AlertingTabProps> = () => {
  const modules = [
    {
      id: 'publisher',
      title: 'Publisher Verification',
      icon: FileCheck,
      desc: 'Verifies digital signatures of executables',
      status: 'Active',
      details: [
        'Microsoft Corporation - Verified',
        'Google LLC - Verified',
        'Adobe Inc. - Verified',
        'Unknown Publisher - BLOCKED',
      ],
    },
    {
      id: 'behavioral',
      title: 'Behavioral Intent Mapping',
      icon: Code2,
      desc: 'Parses suspicious file behavior in plain language',
      status: 'Monitoring',
      details: [
        '⚠ Keystroke logging detected',
        '⚠ Boot configuration modification',
        '⚠ Registry persistence attempt',
        '✓ Normal file operations',
      ],
    },
    {
      id: 'network',
      title: 'Network Call Auditing',
      icon: Globe,
      desc: 'Logs external connections before they connect',
      status: 'Active',
      details: [
        '185.220.101.42 (Tor exit) - BLOCKED',
        '45.77.120.189 (C2 known) - BLOCKED',
        'api.microsoft.com - Allowed',
        'update.adobe.com - Allowed',
      ],
    },
    {
      id: 'heuristic',
      title: 'Heuristic Risk Scoring',
      icon: AlertTriangle,
      desc: 'Clean severity metrics without vague names',
      status: 'Ready',
      details: [
        'setup.exe - Score: 2/10 (Low)',
        'crack_tool.exe - Score: 9/10 (Critical)',
        'trainer_v3.exe - Score: 8/10 (High)',
        'chrome.exe - Score: 1/10 (Minimal)',
      ],
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
        <Shield className="w-4 h-4" />
        <span>Smart Alerting Engine • Real-time verification & analysis</span>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {modules.map(module => (
          <div key={module.id} className="bg-gray-50 rounded-lg p-3 border border-gray-100 hover:border-yellow-300 transition-colors">
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <module.icon className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900 text-sm">{module.title}</h4>
                  <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">{module.status}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{module.desc}</p>
                <div className="mt-2 space-y-1">
                  {module.details.map((detail, i) => (
                    <div key={i} className={cn(
                      'text-xs font-mono px-2 py-1 rounded bg-white border',
                      detail.includes('BLOCKED') || detail.includes('Critical') || detail.includes('High') || detail.includes('⚠')
                        ? 'border-red-200 text-red-700 bg-red-50'
                        : detail.includes('Verified') || detail.includes('Allowed') || detail.includes('Low') || detail.includes('Minimal') || detail.includes('✓')
                        ? 'border-green-200 text-green-700 bg-green-50'
                        : 'border-gray-200 text-gray-600'
                    )}>
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};