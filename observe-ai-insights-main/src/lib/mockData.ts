export interface Host {
  id: string;
  name: string;
  status: 'healthy' | 'warning' | 'critical';
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  uptime: string;
}

export interface Process {
  id: string;
  name: string;
  host: string;
  cpu: number;
  memory: number;
  io: number;
  threads: number;
  status: 'running' | 'sleeping' | 'stopped';
}

export interface Anomaly {
  id: string;
  timestamp: Date;
  host: string;
  metric: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  correlation?: string;
}

export interface Alert {
  id: string;
  timestamp: Date;
  host: string;
  type: string;
  severity: 'info' | 'warning' | 'critical';
  message: string;
  acknowledged: boolean;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  host: string;
  level: 'info' | 'warning' | 'error' | 'debug';
  service: string;
  message: string;
}

export const mockHosts: Host[] = [
  { id: 'h1', name: 'web-server-01', status: 'healthy', cpu: 45, memory: 62, disk: 48, network: 125, uptime: '14d 6h' },
  { id: 'h2', name: 'api-server-01', status: 'warning', cpu: 78, memory: 85, disk: 52, network: 340, uptime: '7d 12h' },
  { id: 'h3', name: 'db-primary-01', status: 'healthy', cpu: 32, memory: 71, disk: 88, network: 890, uptime: '45d 3h' },
  { id: 'h4', name: 'cache-server-01', status: 'critical', cpu: 92, memory: 95, disk: 34, network: 450, uptime: '2d 8h' },
  { id: 'h5', name: 'worker-node-01', status: 'healthy', cpu: 56, memory: 48, disk: 61, network: 210, uptime: '21d 15h' },
];

export const mockProcesses: Process[] = [
  { id: 'p1', name: 'nginx', host: 'web-server-01', cpu: 12, memory: 256, io: 45, threads: 8, status: 'running' },
  { id: 'p2', name: 'node', host: 'api-server-01', cpu: 45, memory: 1024, io: 89, threads: 16, status: 'running' },
  { id: 'p3', name: 'postgres', host: 'db-primary-01', cpu: 28, memory: 4096, io: 234, threads: 32, status: 'running' },
  { id: 'p4', name: 'redis', host: 'cache-server-01', cpu: 67, memory: 512, io: 12, threads: 4, status: 'running' },
  { id: 'p5', name: 'python', host: 'worker-node-01', cpu: 34, memory: 768, io: 56, threads: 12, status: 'running' },
];

export const mockAnomalies: Anomaly[] = [
  {
    id: 'a1',
    timestamp: new Date(Date.now() - 300000),
    host: 'cache-server-01',
    metric: 'CPU',
    severity: 'critical',
    description: 'CPU usage spiked to 92% from baseline of 35%',
    correlation: 'Correlated with memory pressure increase'
  },
  {
    id: 'a2',
    timestamp: new Date(Date.now() - 900000),
    host: 'api-server-01',
    metric: 'Memory',
    severity: 'high',
    description: 'Memory leak detected: 15% increase over 2 hours',
    correlation: 'Node process memory not being released'
  },
  {
    id: 'a3',
    timestamp: new Date(Date.now() - 1800000),
    host: 'db-primary-01',
    metric: 'IO',
    severity: 'medium',
    description: 'Disk IO latency increased by 40%',
  },
];

export const mockAlerts: Alert[] = [
  {
    id: 'al1',
    timestamp: new Date(Date.now() - 180000),
    host: 'cache-server-01',
    type: 'CPU Threshold',
    severity: 'critical',
    message: 'CPU usage exceeded 90% threshold',
    acknowledged: false
  },
  {
    id: 'al2',
    timestamp: new Date(Date.now() - 600000),
    host: 'api-server-01',
    type: 'Memory Leak',
    severity: 'warning',
    message: 'Potential memory leak detected in node process',
    acknowledged: false
  },
  {
    id: 'al3',
    timestamp: new Date(Date.now() - 1200000),
    host: 'web-server-01',
    type: 'Health Check',
    severity: 'info',
    message: 'Health check passed successfully',
    acknowledged: true
  },
];

export const generateMockLogs = (count: number = 100): LogEntry[] => {
  const services = ['nginx', 'api', 'database', 'cache', 'worker', 'auth'];
  const hosts = mockHosts.map(h => h.name);
  const levels: LogEntry['level'][] = ['info', 'warning', 'error', 'debug'];
  const messages = [
    'Request processed successfully',
    'Connection established',
    'Query executed in 45ms',
    'Cache hit rate: 94%',
    'Authentication successful',
    'API rate limit warning',
    'Database connection timeout',
    'Memory usage high',
    'Slow query detected',
    'Service restart initiated',
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: `log-${i}`,
    timestamp: new Date(Date.now() - Math.random() * 3600000),
    host: hosts[Math.floor(Math.random() * hosts.length)],
    level: levels[Math.floor(Math.random() * levels.length)],
    service: services[Math.floor(Math.random() * services.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
  })).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export function updateMetrics(host: Host): Host {
  const variance = () => (Math.random() - 0.5) * 10;
  return {
    ...host,
    cpu: Math.max(0, Math.min(100, host.cpu + variance())),
    memory: Math.max(0, Math.min(100, host.memory + variance())),
    network: Math.max(0, host.network + (Math.random() - 0.5) * 50),
  };
}
