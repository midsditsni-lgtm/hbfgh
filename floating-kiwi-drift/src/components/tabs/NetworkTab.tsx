"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Shield, Globe, Lock, Activity, Server } from 'lucide-react';

interface NetworkTabProps {}

export const NetworkTab: React.FC<NetworkTabProps> = () => {
  const features = [
    {
      id: 'firewall',
      title: 'Silent Intelligent Firewall',
      icon: Shield,
      desc: 'Blocks malicious traffic without popups',
      status: 'Active',
      stats: '1,204 connections dropped',
    },
    {
      id: 'domainBlocker',
      title: 'Malicious Domain Blocker',
      icon: Globe,
      desc: 'Drops phishing/malware connections at system level',
      status: 'Active',
      stats: '847 domains blocked',
    },
    {
      id: 'deviceShield',
      title: 'Silent Device Shield',
      icon: Lock,
      desc: 'Monitors USB for keyboard injection attacks',
      status: 'Monitoring',
      stats: '3 devices scanned',
    },
  ];

  const recentBlocks = [
    { ip: '185.220.101.42', country: 'DE', type: 'Tor Exit Node', time: '2 min ago' },
    { ip: '45.77.120.189', country: 'RU', type: 'C2 Server', time: '15 min ago' },
    { ip: '91.219.194.12', country: 'NL', type: 'Malware Host', time: '1 hour ago' },
    { ip: '103.224.182.45', country: 'CN', type: 'Phishing', time: '3 hours ago' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
        <Globe className="w-4 h-4" />
        <span>Network & Hardware Control • Silent system-level blocking</span>
      </div>
      <div className="space-y-3 mb-4">
        {features.map(feature => (
          <div key={feature.id} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{feature.title}</h4>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={cn(
                  'text-xs px-2 py-0.5 rounded-full font-medium',
                  feature.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                )}>
                  {feature.status}
                </span>
                <p className="text-xs text-gray-500 font-mono mt-0.5">{feature.stats}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 pt-3">
        <h5 className="font-semibold text-gray-900 text-sm mb-2">Recent Blocked Connections</h5>
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {recentBlocks.map((block, i) => (
            <div key={i} className="flex items-center justify-between text-xs p-2 bg-red-50 rounded border border-red-100">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full" />
                <div>
                  <span className="font-mono text-red-700">{block.ip}</span>
                  <span className="text-gray-500 ml-2">({block.country})</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-red-600 font-medium">{block.type}</span>
                <p className="text-gray-500">{block.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};