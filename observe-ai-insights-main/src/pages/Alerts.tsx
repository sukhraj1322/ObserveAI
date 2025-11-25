import { Bell, Check, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/contexts/DataContext';

export default function Alerts() {
  const { alerts, acknowledgeAlert, dismissAlert } = useData();

  const getSeverityStatus = (severity: string): 'healthy' | 'warning' | 'critical' | 'info' => {
    switch (severity) {
      case 'critical': return 'critical';
      case 'warning': return 'warning';
      default: return 'info';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Bell className="h-8 w-8 text-warning" />
        <div>
          <h1 className="text-3xl font-bold">Alert Management</h1>
          <p className="text-muted-foreground">Monitor and manage system alerts and notifications</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card border border-border">
          <div className="text-3xl font-bold text-critical mb-2">
            {alerts.filter(a => !a.acknowledged && a.severity === 'critical').length}
          </div>
          <div className="text-sm text-muted-foreground">Critical Alerts</div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="text-3xl font-bold text-warning mb-2">
            {alerts.filter(a => !a.acknowledged && a.severity === 'warning').length}
          </div>
          <div className="text-sm text-muted-foreground">Warnings</div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="text-3xl font-bold text-primary mb-2">
            {alerts.filter(a => a.acknowledged).length}
          </div>
          <div className="text-sm text-muted-foreground">Acknowledged</div>
        </Card>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="space-y-3">
          {alerts.map(alert => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border transition-all ${
                alert.acknowledged 
                  ? 'bg-secondary/10 border-border opacity-60' 
                  : 'bg-card border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <StatusBadge status={getSeverityStatus(alert.severity)} label={alert.severity} />
                    <span className="font-mono text-sm text-muted-foreground">{alert.host}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{alert.timestamp.toLocaleString()}</span>
                  </div>
                  <h3 className="font-semibold mb-1">{alert.type}</h3>
                  <p className="text-sm text-muted-foreground">{alert.message}</p>
                </div>
                {!alert.acknowledged && (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => acknowledgeAlert(alert.id)}
                      className="border-success/50 hover:bg-success/10"
                    >
                      <Check className="h-4 w-4 mr-1" />
                      Acknowledge
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => dismissAlert(alert.id)}
                      className="border-critical/50 hover:bg-critical/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
