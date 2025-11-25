import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Host, Process, Anomaly, Alert, LogEntry, mockHosts, mockProcesses, mockAnomalies, mockAlerts, generateMockLogs, updateMetrics } from '@/lib/mockData';

interface DataContextType {
  hosts: Host[];
  processes: Process[];
  anomalies: Anomaly[];
  alerts: Alert[];
  logs: LogEntry[];
  acknowledgeAlert: (id: string) => void;
  dismissAlert: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [hosts, setHosts] = useState<Host[]>(mockHosts);
  const [processes] = useState<Process[]>(mockProcesses);
  const [anomalies] = useState<Anomaly[]>(mockAnomalies);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [logs] = useState<LogEntry[]>(generateMockLogs(200));

  // Real-time updates every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHosts(prevHosts => prevHosts.map(updateMetrics));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ));
  };

  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <DataContext.Provider value={{ hosts, processes, anomalies, alerts, logs, acknowledgeAlert, dismissAlert }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}
