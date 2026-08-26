"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Shield, CheckCircle, AlertTriangle, RotateCcw, Database, Box, Zap, Skull, AlertOctagon } from 'lucide-react';
import { useSecurityApp } from '@/hooks/useSecurityApp';
import { Button } from './ui/Button';

export const OverviewPanel: React.FC = () => {
  const { state, startScan, runFullTest, toggleFeature } = useSecurityApp();

  const statusItems = [
    { label: 'Firewall', active: state.firewallEnabled, icon: Shield },
    { label: 'Sandbox', active: state.sandboxEnabled, icon: Box },
    { label: 'Integrity Guard', active: state.integrityGuardEnabled, icon: Database },
    { label: 'Auto Patch', active: state.autoPatchEnabled, icon: RotateCcw },
  ];

  return (
    <div className="flex-1 flex flex-col gap-4 overflow-y-auto p-4">
      {/* Status Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        {statusItems.map((item, i) => (
          <div key={i} className="bg-black rounded-lg p-4 border border-gray-800 flex items-center gap-3">
            <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", item.active ? 'bg-green-600/10' : 'bg-gray-800')}>
              <item.icon className={cn("w-6 h-6", item.active ? 'text-green-400' : 'text-gray-600')} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white text-sm truncate">{item.label}</p>
              <p className={cn("text-xs font-medium", item.active ? 'text-green-400' : 'text-gray-500')}>
                {item.active ? 'ACTIVE' : 'INACTIVE'}
              </p>
            </div>
            <div className={cn("w-3 h-3 rounded-full", item.active ? 'bg-green-500 animate-pulse' : 'bg-gray-700')} />
          </div>
        ))}
      </div>

      {/* Quick Actions - Simplified */}
      <div className="flex flex-col gap-2 border-t border-gray-800 pt-4">
        <h3 className="font-medium text-gray-400 text-sm uppercase tracking-wider">Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" className="w-full justify-start" onClick={runFullTest}>
            <Zap className="w-4 h-4" />
            Run Full Security Test
          </Button>
          <Button variant="secondary" size="sm" className="w-full justify-start" onClick={() => toggleFeature('firewallEnabled')}>
            <Shield className="w-4 h-4" />
            Toggle Firewall
          </Button>
        </div>
      </div>

      {/* Scan Button */}
      <Button 
        size="lg" 
        className="w-full mt-auto"
        onClick={startScan}
        disabled={state.isScanning}
        loading={state.isScanning}
      >
        {state.isScanning ? (
          <>Scanning... {Math.round(state.scanProgress)}%</>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Run Full System Scan
          </>
        )}
      </Button>
    </div>
  );
};