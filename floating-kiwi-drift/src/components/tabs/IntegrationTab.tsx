"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { AlertTriangle, FileSearch, PlayCircle, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface IntegrationTabProps {}

const mockFiles = [
  { name: 'suspicious_trainer.exe', path: 'C:\\Downloads\\', hash: 'a1b2c3d4...', publisher: 'Unknown', verified: false, risks: ['Keystroke logging', 'Process injection', 'Anti-debug'], networkCalls: ['185.220.101.42:443', '45.77.120.189:8080'], score: 9 },
  { name: 'chrome.exe', path: 'C:\\Program Files\\Google\\Chrome\\', hash: 'f4e3d2c1...', publisher: 'Google LLC', verified: true, risks: [], networkCalls: ['api.google.com:443'], score: 1 },
  { name: 'system_update.exe', path: 'C:\\Windows\\Temp\\', hash: 'b2c3d4e5...', publisher: 'Microsoft Corporation', verified: true, risks: [], networkCalls: ['update.microsoft.com:443'], score: 2 },
  { name: 'game_crack.exe', path: 'C:\\Games\\', hash: 'c3d4e5f6...', publisher: 'Unknown', verified: false, risks: ['Memory manipulation', 'DLL injection', 'Disables AV'], networkCalls: ['91.219.194.12:6667'], score: 8 },
];

export const IntegrationTab: React.FC<IntegrationTabProps> = () => {
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [selectedFile, setSelectedFile] = useState(mockFiles[0] | null);
  const [updatePending, setUpdatePending] = useState(true);

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 200);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
        <FileSearch className="w-4 h-4" />
        <span>Desktop Integration • Real-time file context & control</span>
      </div>

      {/* Bot Alert Center */}
      <div className={cn('p-3 rounded-lg border', updatePending ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200')}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', updatePending ? 'bg-amber-100' : 'bg-green-100')}>
              {updatePending ? (
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              ) : (
                <CheckCircle className="w-4 h-4 text-green-600" />
              )}
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">Bot Alert Center</h4>
              <p className="text-xs text-gray-500">
                {updatePending ? 'Critical system update pending installation' : 'All systems current • No pending alerts'}
              </p>
            </div>
          </div>
          <button
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-lg transition-colors',
              updatePending
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'bg-gray-200 text-gray-600'
            )}
            disabled={!updatePending}
            onClick={() => setUpdatePending(false)}
          >
            {updatePending ? 'Install Later' : 'Up to Date'}
          </button>
        </div>
      </div>

      {/* File Explorer Context Mirror */}
      <div className="border-t border-gray-200 pt-3">
        <h5 className="font-semibold text-gray-900 text-sm mb-2">File Explorer Context Mirror</h5>
        <div className="space-y-1 max-h-40 overflow-y-auto">
          {mockFiles.map((file, i) => (
            <button
              key={i}
              onClick={() => setSelectedFile(file)}
              className={cn(
                'w-full text-left p-2 rounded border text-xs transition-colors',
                selectedFile?.name === file.name
                  ? 'bg-blue-50 border-blue-300'
                  : 'bg-gray-50 border-gray-100 hover:border-yellow-300'
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={cn('w-2 h-2 rounded-full', file.verified ? 'bg-green-500' : 'bg-red-500')} />
                  <span className="font-mono text-gray-700 truncate max-w-[150px]">{file.name}</span>
                </div>
                <span className={cn(
                  'text-xs px-1.5 py-0.5 rounded font-mono',
                  file.score >= 7 ? 'bg-red-100 text-red-700' :
                  file.score >= 4 ? 'bg-amber-100 text-amber-700' :
                  'bg-green-100 text-green-700'
                )}>
                  Risk: {file.score}/10
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1 font-mono">{file.path}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Selected File Details */}
      {selectedFile && (
        <div className="border-t border-gray-200 pt-3 space-y-2">
          <h5 className="font-semibold text-gray-900 text-sm">Selected File Analysis</h5>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-gray-50 p-2 rounded">
              <p className="text-gray-500">Publisher</p>
              <p className="font-mono font-medium">{selectedFile.publisher}</p>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <p className="text-gray-500">Verified</p>
              <p className="font-mono font-medium">{selectedFile.verified ? '✓ Yes' : '✗ No'}</p>
            </div>
            <div className="bg-gray-50 p-2 rounded col-span-2">
              <p className="text-gray-500">SHA256</p>
              <p className="font-mono text-gray-700 break-all">{selectedFile.hash}</p>
            </div>
            <div className="bg-gray-50 p-2 rounded col-span-2">
              <p className="text-gray-500">Detected Risks</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {selectedFile.risks.length > 0 ? (
                  selectedFile.risks.map((risk, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded border border-red-200">{risk}</span>
                  ))
                ) : (
                  <span className="text-green-600 text-xs">No risks detected</span>
                )}
              </div>
            </div>
            <div className="bg-gray-50 p-2 rounded col-span-2">
              <p className="text-gray-500">Network Calls</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {selectedFile.networkCalls.map((call, i) => (
                  <span key={i} className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded border border-amber-200 font-mono">{call}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Scan Control */}
      <div className="border-t border-gray-200 pt-3">
        <h5 className="font-semibold text-gray-900 text-sm mb-2">System Scan Control</h5>
        <div className="space-y-2">
          <button
            onClick={startScan}
            disabled={isScanning}
            className={cn(
              'w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all',
              isScanning
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-yellow-500 text-gray-900 hover:bg-yellow-400 shadow-lg hover:shadow-yellow-500/30'
            )}
          >
            {isScanning ? (
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Scanning... {Math.round(scanProgress)}%</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <PlayCircle className="w-4 h-4" />
                <span>Run Whole System Scan</span>
              </div>
            )}
          </button>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-yellow-500 transition-all duration-300"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 text-center">
            {isScanning 
              ? `Scanning system files... ${Math.round(scanProgress)}% complete`
              : scanProgress === 100
              ? 'Last scan: Complete • 2 high-risk items found'
              : 'Ready to scan • Estimated time: 2-3 minutes'}
          </p>
        </div>
      </div>
    </div>
  );
};