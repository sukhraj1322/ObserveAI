import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Cpu, MemoryStick, HardDrive, Network } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/contexts/DataContext';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function HostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hosts, processes, anomalies } = useData();

  const host = hosts.find(h => h.id === id);
  const hostProcesses = processes.filter(p => p.host === host?.name);
  const hostAnomalies = anomalies.filter(a => a.host === host?.name);

  if (!host) {
    return <div className="p-6">Host not found</div>;
  }

  const timelineData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    cpu: host.cpu + (Math.random() - 0.5) * 20,
    memory: host.memory + (Math.random() - 0.5) * 15,
    network: host.network + (Math.random() - 0.5) * 100,
  }));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/hosts')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold font-mono">{host.name}</h1>
          <p className="text-muted-foreground">Detailed host metrics and analysis</p>
        </div>
        <StatusBadge status={host.status} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <Cpu className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">CPU</span>
          </div>
          <div className="text-2xl font-bold font-mono">{host.cpu}%</div>
        </Card>
        <Card className="p-4 bg-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <MemoryStick className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">Memory</span>
          </div>
          <div className="text-2xl font-bold font-mono">{host.memory}%</div>
        </Card>
        <Card className="p-4 bg-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <HardDrive className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">Disk</span>
          </div>
          <div className="text-2xl font-bold font-mono">{host.disk}%</div>
        </Card>
        <Card className="p-4 bg-card border border-border">
          <div className="flex items-center gap-3 mb-2">
            <Network className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">Network</span>
          </div>
          <div className="text-2xl font-bold font-mono">{host.network} MB/s</div>
        </Card>
      </div>

      <Card className="p-6 bg-card border border-border">
        <h2 className="text-lg font-semibold mb-4">CPU & Memory Timeline (24h)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Area type="monotone" dataKey="cpu" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" />
            <Area type="monotone" dataKey="memory" stroke="hsl(var(--warning))" fill="hsl(var(--warning) / 0.2)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-card border border-border">
          <h2 className="text-lg font-semibold mb-4">Running Processes</h2>
          <div className="space-y-2">
            {hostProcesses.map(proc => (
              <div key={proc.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <div>
                  <div className="font-mono font-medium">{proc.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {proc.threads} threads • {proc.status}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono">{proc.cpu}% CPU</div>
                  <div className="text-xs text-muted-foreground">{proc.memory}MB</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-card border border-border">
          <h2 className="text-lg font-semibold mb-4">Recent Anomalies</h2>
          <div className="space-y-3">
            {hostAnomalies.length > 0 ? (
              hostAnomalies.map(anomaly => (
                <div key={anomaly.id} className="p-3 rounded-lg border border-border bg-secondary/10">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-sm font-medium">{anomaly.metric}</span>
                    <StatusBadge status={anomaly.severity === 'critical' ? 'critical' : 'warning'} />
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{anomaly.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {anomaly.timestamp.toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No anomalies detected</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
