import { Cpu, MemoryStick, HardDrive, Network, TrendingUp } from 'lucide-react';
import { MetricCard } from '@/components/MetricCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/contexts/DataContext';
import { Card } from '@/components/ui/card';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { hosts, processes, anomalies } = useData();

  const avgCpu = Math.round(hosts.reduce((acc, h) => acc + h.cpu, 0) / hosts.length);
  const avgMemory = Math.round(hosts.reduce((acc, h) => acc + h.memory, 0) / hosts.length);
  const avgNetwork = Math.round(hosts.reduce((acc, h) => acc + h.network, 0) / hosts.length);
  const activeHosts = hosts.filter(h => h.status !== 'critical').length;

  const getCpuStatus = (cpu: number) => cpu > 80 ? 'critical' : cpu > 60 ? 'warning' : 'healthy';

  const sparklineData = Array.from({ length: 20 }, (_, i) => ({
    value: avgCpu + Math.sin(i / 3) * 10 + (Math.random() - 0.5) * 5
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Real-time performance monitoring overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Average CPU"
          value={avgCpu}
          unit="%"
          icon={Cpu}
          status={getCpuStatus(avgCpu)}
          trend={2.4}
        />
        <MetricCard
          title="Average Memory"
          value={avgMemory}
          unit="%"
          icon={MemoryStick}
          status={avgMemory > 80 ? 'critical' : 'healthy'}
          trend={-1.2}
        />
        <MetricCard
          title="Network Traffic"
          value={avgNetwork}
          unit="MB/s"
          icon={Network}
          status="healthy"
          trend={5.8}
        />
        <MetricCard
          title="Active Hosts"
          value={`${activeHosts}/${hosts.length}`}
          icon={HardDrive}
          status={activeHosts === hosts.length ? 'healthy' : 'warning'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 bg-card border border-border">
          <h2 className="text-lg font-semibold mb-4">Top Processes</h2>
          <div className="space-y-3">
            {processes.slice(0, 5).map(proc => (
              <div key={proc.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-medium">{proc.name}</span>
                    <span className="text-xs text-muted-foreground">{proc.host}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-muted-foreground">CPU: <span className="font-mono text-foreground">{proc.cpu}%</span></span>
                    <span className="text-xs text-muted-foreground">MEM: <span className="font-mono text-foreground">{proc.memory}MB</span></span>
                    <span className="text-xs text-muted-foreground">IO: <span className="font-mono text-foreground">{proc.io}KB/s</span></span>
                  </div>
                </div>
                <ResponsiveContainer width={100} height={40}>
                  <LineChart data={sparklineData}>
                    <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-card border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Active Anomalies</h2>
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div className="space-y-3">
            {anomalies.slice(0, 3).map(anomaly => (
              <div key={anomaly.id} className="p-3 rounded-lg border border-border bg-secondary/10 hover:bg-secondary/20 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-sm font-medium">{anomaly.host}</span>
                  <StatusBadge status={anomaly.severity === 'critical' ? 'critical' : anomaly.severity === 'high' ? 'warning' : 'info'} />
                </div>
                <p className="text-xs text-muted-foreground mb-2">{anomaly.description}</p>
                {anomaly.correlation && (
                  <p className="text-xs text-primary/80 italic">{anomaly.correlation}</p>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-card border border-border">
        <h2 className="text-lg font-semibold mb-4">Host Status</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Host</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">CPU</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Memory</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Network</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Uptime</th>
              </tr>
            </thead>
            <tbody>
              {hosts.map(host => (
                <tr key={host.id} className="border-b border-border/50 hover:bg-secondary/10 transition-colors">
                  <td className="py-3 px-4 font-mono text-sm">{host.name}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={host.status} />
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{host.cpu}%</td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{host.memory}%</td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{host.network} MB/s</td>
                  <td className="py-3 px-4 font-mono text-sm text-muted-foreground">{host.uptime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
