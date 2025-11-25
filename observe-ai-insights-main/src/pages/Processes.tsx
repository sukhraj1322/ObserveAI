import { useState } from 'react';
import { Search } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useData } from '@/contexts/DataContext';
import { StatusBadge } from '@/components/StatusBadge';

export default function Processes() {
  const { processes } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProcesses = processes.filter(proc =>
    proc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    proc.host.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Processes</h1>
        <p className="text-muted-foreground">Monitor all running processes across hosts</p>
      </div>

      <Card className="p-4 bg-card border border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search processes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input border-border"
          />
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Process</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Host</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">CPU</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Memory</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">I/O</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Threads</th>
              </tr>
            </thead>
            <tbody>
              {filteredProcesses.map(proc => (
                <tr key={proc.id} className="border-b border-border/50 hover:bg-secondary/10 transition-colors cursor-pointer">
                  <td className="py-3 px-4 font-mono font-medium">{proc.name}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{proc.host}</td>
                  <td className="py-3 px-4">
                    <StatusBadge 
                      status={proc.status === 'running' ? 'healthy' : 'warning'} 
                      label={proc.status}
                    />
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{proc.cpu}%</td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{proc.memory} MB</td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{proc.io} KB/s</td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{proc.threads}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
