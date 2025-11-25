import { useNavigate } from 'react-router-dom';
import { Server } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';

export default function Hosts() {
  const { hosts } = useData();
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Hosts</h1>
        <p className="text-muted-foreground">Monitor all infrastructure hosts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hosts.map(host => (
          <Card key={host.id} className="p-6 bg-card border border-border hover:border-primary/50 transition-all cursor-pointer"
                onClick={() => navigate(`/hosts/${host.id}`)}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Server className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-mono font-medium">{host.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Uptime: {host.uptime}</p>
                </div>
              </div>
              <StatusBadge status={host.status} />
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">CPU</span>
                  <span className="font-mono">{host.cpu}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all ${host.cpu > 80 ? 'bg-critical' : host.cpu > 60 ? 'bg-warning' : 'bg-success'}`}
                    style={{ width: `${host.cpu}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Memory</span>
                  <span className="font-mono">{host.memory}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all ${host.memory > 80 ? 'bg-critical' : 'bg-primary'}`}
                    style={{ width: `${host.memory}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between text-sm pt-2 border-t border-border">
                <span className="text-muted-foreground">Network</span>
                <span className="font-mono text-primary">{host.network} MB/s</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
