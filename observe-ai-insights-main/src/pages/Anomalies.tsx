import { AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/contexts/DataContext';

export default function Anomalies() {
  const { anomalies } = useData();

  const getSeverityStatus = (severity: string): 'healthy' | 'warning' | 'critical' | 'info' => {
    switch (severity) {
      case 'critical': return 'critical';
      case 'high': return 'warning';
      case 'medium': return 'info';
      default: return 'healthy';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <AlertTriangle className="h-8 w-8 text-warning" />
        <div>
          <h1 className="text-3xl font-bold">Anomaly Detection</h1>
          <p className="text-muted-foreground">AI-powered anomaly detection and correlation analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card border border-critical/50">
          <div className="text-3xl font-bold text-critical mb-2">
            {anomalies.filter(a => a.severity === 'critical').length}
          </div>
          <div className="text-sm text-muted-foreground">Critical Anomalies</div>
        </Card>
        <Card className="p-6 bg-card border border-warning/50">
          <div className="text-3xl font-bold text-warning mb-2">
            {anomalies.filter(a => a.severity === 'high').length}
          </div>
          <div className="text-sm text-muted-foreground">High Severity</div>
        </Card>
        <Card className="p-6 bg-card border border-info/50">
          <div className="text-3xl font-bold text-info mb-2">
            {anomalies.filter(a => a.severity === 'medium').length}
          </div>
          <div className="text-sm text-muted-foreground">Medium Severity</div>
        </Card>
      </div>

      <div className="space-y-4">
        {anomalies.map(anomaly => (
          <Card key={anomaly.id} className="p-6 bg-card border border-border hover:border-primary/50 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold">{anomaly.host}</h3>
                  <StatusBadge status={getSeverityStatus(anomaly.severity)} label={anomaly.severity} />
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Metric: <span className="text-foreground font-mono">{anomaly.metric}</span></span>
                  <span>•</span>
                  <span>{anomaly.timestamp.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-1">Description</h4>
                <p className="text-foreground">{anomaly.description}</p>
              </div>

              {anomaly.correlation && (
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <h4 className="text-sm font-medium text-primary mb-1">AI Correlation Analysis</h4>
                  <p className="text-sm text-foreground">{anomaly.correlation}</p>
                </div>
              )}

              <div className="pt-3 border-t border-border">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Suggested Actions</h4>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Investigate process resource consumption patterns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Check for recent configuration changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Review system logs for error patterns</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
