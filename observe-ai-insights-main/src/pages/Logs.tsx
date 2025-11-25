import { useState } from 'react';
import { Download, Search, Filter } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useData } from '@/contexts/DataContext';
import { useToast } from '@/hooks/use-toast';
import { StatusBadge } from '@/components/StatusBadge';

export default function Logs() {
  const { logs } = useData();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.host.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === 'all' || log.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  const downloadLogs = () => {
    const logText = filteredLogs.map(log => 
      `[${log.timestamp.toISOString()}] [${log.level.toUpperCase()}] [${log.host}] [${log.service}] ${log.message}`
    ).join('\n');

    const blob = new Blob([logText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `observeai-logs-${new Date().toISOString()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: 'Logs Downloaded',
      description: `Downloaded ${filteredLogs.length} log entries`,
    });
  };

  const getLevelStatus = (level: string): 'healthy' | 'warning' | 'critical' | 'info' => {
    switch (level) {
      case 'error': return 'critical';
      case 'warning': return 'warning';
      case 'info': return 'info';
      case 'debug': return 'healthy';
      default: return 'info';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">System Logs</h1>
          <p className="text-muted-foreground">View and download application logs</p>
        </div>
        <Button onClick={downloadLogs} className="bg-primary hover:bg-primary/90">
          <Download className="h-4 w-4 mr-2" />
          Download Logs
        </Button>
      </div>

      <Card className="p-4 bg-card border border-border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input border-border"
            />
          </div>
          <div className="flex gap-2">
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-[180px] bg-input border-border">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
                <SelectItem value="debug">Debug</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <div className="space-y-2">
          <div className="grid grid-cols-12 gap-4 pb-3 border-b border-border text-sm font-medium text-muted-foreground">
            <div className="col-span-2">Timestamp</div>
            <div className="col-span-1">Level</div>
            <div className="col-span-2">Host</div>
            <div className="col-span-2">Service</div>
            <div className="col-span-5">Message</div>
          </div>
          <div className="space-y-1 max-h-[600px] overflow-y-auto">
            {filteredLogs.map(log => (
              <div 
                key={log.id} 
                className="grid grid-cols-12 gap-4 py-3 px-2 rounded-lg hover:bg-secondary/20 transition-colors text-sm"
              >
                <div className="col-span-2 font-mono text-xs text-muted-foreground">
                  {log.timestamp.toLocaleTimeString()}
                </div>
                <div className="col-span-1">
                  <StatusBadge status={getLevelStatus(log.level)} label={log.level} />
                </div>
                <div className="col-span-2 font-mono text-xs">{log.host}</div>
                <div className="col-span-2 text-primary font-medium">{log.service}</div>
                <div className="col-span-5 text-foreground">{log.message}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing {filteredLogs.length} of {logs.length} log entries</span>
        <span>Auto-refresh: <span className="text-primary font-medium">Enabled</span></span>
      </div>
    </div>
  );
}
