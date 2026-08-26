"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { useSecurityApp } from '@/hooks/useSecurityApp';
import { Toggle } from './ui/Toggle';
import { Button } from './ui/Button';
import { Shield, Box, HardDrive, RotateCcw, Database, Globe, Lock, Cpu } from 'lucide-react';

export const OptionsPanel: React.FC = () => {
  const { state, toggleFeature } = useSecurityApp();

  const features = [
    {
      key: 'firewallEnabled' as const,
      label: 'Silent Intelligent Firewall',
      description: 'Blocks malicious traffic without popups',
      icon: <Shield className="w-5 h-5" />,
    },
    {
      key: 'sandboxEnabled' as const,
      label: 'Background Sandbox & Hold',
      description: 'Freezes unknown files in isolated environment',
      icon: <Box className="w-5 h-5" />,
    },
    {
      key: 'integrityGuardEnabled' as const,
      label: 'File Integrity Guard',
      description: 'Watches core OS files for unauthorized changes',
      icon: <HardDrive className="w-5 h-5" />,
    },
    {
      key: 'autoPatchEnabled' as const,
      label: 'Silent Patching',
      description: 'Installs critical definitions without restarts',
      icon: <RotateCcw className="w-5 h-5" />,
    },
    {
      key: 'idleBackupEnabled' as const,
      label: 'Idle-State Backups',
      description: 'Backs up critical files when PC is idle',
      icon: <Database className="w-5 h-5" />,
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      <div>
        <h2 className="font-medium text-white text-lg mb-1">Security Features</h2>
        <p className="text-xs text-gray-500">Toggle core protection modules on/off</p>
      </div>

      <div className="space-y-2">
        {features.map((feature, i) => (
          <Toggle
            key={i}
            checked={state[feature.key]}
            onChange={(checked) => toggleFeature(feature.key)}
            label={feature.label}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>

      {/* Advanced Settings Section */}
      <div className="border-t border-gray-800 pt-6">
        <h2 className="font-medium text-white text-lg mb-1">Advanced Modules</h2>
        <p className="text-xs text-gray-500 mb-4">Detailed configuration for each security layer</p>
        
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: 'alerting', label: 'Smart Alerting', desc: 'Publisher verification, behavioral mapping, network auditing', icon: Shield },
            { id: 'defense', label: 'Background Defense', desc: 'Script blocking, cloud scanning, sandbox, integrity guard', icon: Cpu },
            { id: 'network', label: 'Network Control', desc: 'Firewall, domain blocker, device shield', icon: Globe },
            { id: 'maintenance', label: 'Maintenance', desc: 'Silent patching, idle backups, patch history', icon: RotateCcw },
          ].map((module) => (
            <div key={module.id} className="bg-black rounded-lg p-4 border border-gray-800 hover:border-green-600/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600/10 rounded-lg flex items-center justify-center border border-green-600/30">
                  <module.icon className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-white text-sm">{module.label}</h4>
                  <p className="text-xs text-gray-500">{module.desc}</p>
                </div>
                <Button variant="ghost" size="sm">Configure</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};