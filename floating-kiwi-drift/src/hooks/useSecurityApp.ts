import { useState, useEffect, useCallback } from 'react';

type BotState = 'friend' | 'guard' | 'advisor';
type ActiveTab = 'alerting' | 'defense' | 'network' | 'maintenance' | 'integration';
type ViewMode = 'overview' | 'options';

interface SecurityAppState {
  botState: BotState;
  activeTab: ActiveTab;
  viewMode: ViewMode;
  scanProgress: number;
  isScanning: boolean;
  selectedFile: FileInfo | null;
  firewallEnabled: boolean;
  sandboxEnabled: boolean;
  integrityGuardEnabled: boolean;
  autoPatchEnabled: boolean;
  idleBackupEnabled: boolean;
  botMessage: string;
  alerts: Alert[];
}

interface FileInfo {
  name: string;
  path: string;
  hash: string;
  publisher: string;
  verified: boolean;
  risks: string[];
  networkCalls: string[];
  heuristicScore: number;
}

interface Alert {
  id: string;
  type: 'info' | 'warning' | 'danger' | 'success';
  message: string;
  timestamp: Date;
}

const DEFAULT_STATE: SecurityAppState = {
  botState: 'friend',
  activeTab: 'alerting',
  viewMode: 'overview',
  scanProgress: 0,
  isScanning: false,
  selectedFile: null,
  firewallEnabled: true,
  sandboxEnabled: true,
  integrityGuardEnabled: true,
  autoPatchEnabled: true,
  idleBackupEnabled: true,
  botMessage: "",
  alerts: [],
};

const STORAGE_KEY = 'security-app-state';

export function useSecurityApp() {
  const [state, setState] = useState<SecurityAppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_STATE, ...parsed, alerts: parsed.alerts?.map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })) || [] };
      } catch {
        return DEFAULT_STATE;
      }
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const updateState = useCallback((updates: Partial<SecurityAppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  const startScan = useCallback(() => {
    setState(prev => ({ ...prev, isScanning: true, scanProgress: 0 }));
    
    const interval = setInterval(() => {
      setState(prev => {
        if (prev.scanProgress >= 100) {
          clearInterval(interval);
          return { ...prev, isScanning: false, scanProgress: 100 };
        }
        return { ...prev, scanProgress: Math.min(100, prev.scanProgress + Math.random() * 15) };
      });
    }, 300);
  }, []);

  const addAlert = useCallback((alert: Omit<Alert, 'id' | 'timestamp'>) => {
    const newAlert: Alert = {
      ...alert,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setState(prev => ({ ...prev, alerts: [newAlert, ...prev.alerts].slice(0, 10) }));
  }, []);

  const runFullTest = useCallback(() => {
      const tests = [
        { type: 'script' as const, delay: 0, msg: "Rogue PowerShell script blocked and removed" },
        { type: 'publisher' as const, delay: 500, msg: "Unsigned executable frozen in sandbox" },
        { type: 'network' as const, delay: 1000, msg: "Suspicious outbound connection blocked" },
        { type: 'integrity' as const, delay: 1500, msg: "System file modification attempt prevented" },
      ];
  
      tests.forEach(test => {
        setTimeout(() => {
          addAlert({ type: 'danger', message: test.msg });
        }, test.delay);
      });
    }, [addAlert]);
  
    const runVirusAttack = useCallback(() => {
      const attackStages = [
        // Stage 1: Initial Infection
        { delay: 0, alerts: [
          { type: 'danger' as const, msg: "ATTACK STAGE 1: Drive-by download detected - malicious PDF exploit (CVE-2024-XXXX)" },
          { type: 'danger' as const, msg: "BEHAVIORAL: Shellcode execution attempt in Adobe Reader process" },
          { type: 'info' as const, msg: "SANDBOX: Suspicious PDF quarantined for deep analysis" },
        ]},
        // Stage 2: Persistence
        { delay: 1500, alerts: [
          { type: 'danger' as const, msg: "ATTACK STAGE 2: Persistence mechanism - RunOnce registry key modification" },
          { type: 'danger' as const, msg: "BEHAVIORAL: Scheduled task creation with SYSTEM privileges" },
          { type: 'info' as const, msg: "INTEGRITY GUARD: Registry hive modification blocked" },
          { type: 'info' as const, msg: "SANDBOX: Auto-run persistence payload contained" },
        ]},
        // Stage 3: Privilege Escalation
        { delay: 3000, alerts: [
          { type: 'danger' as const, msg: "ATTACK STAGE 3: Privilege escalation - Token manipulation (PrintNightmare variant)" },
          { type: 'danger' as const, msg: "BEHAVIORAL: LSASS memory access attempt detected" },
          { type: 'info' as const, msg: "HEURISTIC: Risk score escalated to 9.8/10 - CRITICAL" },
          { type: 'info' as const, msg: "INTEGRITY GUARD: System token manipulation prevented" },
        ]},
        // Stage 4: Command & Control
        { delay: 4500, alerts: [
          { type: 'danger' as const, msg: "ATTACK STAGE 4: C2 beaconing - DNS tunneling to 185.220.101.42 (Tor exit)" },
          { type: 'danger' as const, msg: "BEHAVIORAL: Encrypted HTTPS POST to known malware C2 domain" },
          { type: 'info' as const, msg: "FIREWALL: Outbound connection to malicious IP dropped" },
          { type: 'info' as const, msg: "DOMAIN BLOCKER: Malicious C2 domain resolved to sinkhole" },
          { type: 'info' as const, msg: "NETWORK AUDIT: 47 connection attempts blocked in 3 seconds" },
        ]},
        // Stage 5: Lateral Movement
        { delay: 6000, alerts: [
          { type: 'danger' as const, msg: "ATTACK STAGE 5: Lateral movement - Pass-the-hash attack on admin share" },
          { type: 'danger' as const, msg: "BEHAVIORAL: SMB brute force attempts on local subnet" },
          { type: 'info' as const, msg: "FIREWALL: Internal SMB traffic to unknown hosts blocked" },
          { type: 'info' as const, msg: "DEVICE SHIELD: USB mass storage device blocked - potential propagation vector" },
        ]},
        // Stage 6: Data Exfiltration
        { delay: 7500, alerts: [
          { type: 'danger' as const, msg: "ATTACK STAGE 6: Data staging - Archive creation in %TEMP% (1.2GB)" },
          { type: 'danger' as const, msg: "BEHAVIORAL: Large outbound transfer to cloud storage API" },
          { type: 'info' as const, msg: "FIREWALL: Exfiltration attempt to mega.nz blocked" },
          { type: 'info' as const, msg: "SANDBOX: Staged archive quarantined, encryption keys recovered" },
        ]},
        // Stage 7: Ransomware Behavior
        { delay: 9000, alerts: [
          { type: 'danger' as const, msg: "ATTACK STAGE 7: Ransomware encryption - AES-256 file encryption initiated" },
          { type: 'danger' as const, msg: "BEHAVIORAL: Rapid file modification - 15,000 files/minute" },
          { type: 'danger' as const, msg: "BEHAVIORAL: Volume shadow copy deletion (vssadmin.exe)" },
          { type: 'info' as const, msg: "INTEGRITY GUARD: vssadmin.exe execution blocked" },
          { type: 'info' as const, msg: "BEHAVIORAL SCRIPT BLOCK: PowerShell ransomware script terminated" },
          { type: 'info' as const, msg: "BACKUP: Clean file versions available from idle-state backup (4hr ago)" },
        ]},
        // Final Summary
        { delay: 11000, alerts: [
          { type: 'success' as const, msg: "ATTACK NEUTRALIZED: Multi-vector threat contained across all 7 stages" },
          { type: 'success' as const, msg: "SUMMARY: 23 attack vectors blocked | 0 successful compromises | 0 data loss" },
          { type: 'info' as const, msg: "HEURISTIC: Final risk score 0/10 - SYSTEM SECURE" },
          { type: 'info' as const, msg: "RECOMMENDATION: Review attack timeline in Security Logs for forensics" },
        ]},
      ];
  
      attackStages.forEach(stage => {
        stage.alerts.forEach(alert => {
          setTimeout(() => {
            addAlert(alert);
          }, stage.delay);
        });
      });
    }, [addAlert]);

  const toggleFeature = useCallback((feature: keyof Pick<SecurityAppState, 'firewallEnabled' | 'sandboxEnabled' | 'integrityGuardEnabled' | 'autoPatchEnabled' | 'idleBackupEnabled'>) => {
    setState(prev => {
      const newValue = !prev[feature];
      addAlert({ 
        type: 'info', 
        message: `${feature.replace('Enabled', '').replace(/([A-Z])/g, ' $1').trim()} ${newValue ? 'enabled' : 'disabled'}` 
      });
      return { ...prev, [feature]: newValue };
    });
  }, [addAlert]);

  const setViewMode = useCallback((mode: ViewMode) => {
    updateState({ viewMode: mode });
  }, [updateState]);

  const setActiveTab = useCallback((tab: ActiveTab) => {
    updateState({ activeTab: tab });
  }, [updateState]);

  return {
      state,
      updateState,
      startScan,
      addAlert,
      runFullTest,
      runVirusAttack,
      toggleFeature,
      setViewMode,
      setActiveTab,
    };
}