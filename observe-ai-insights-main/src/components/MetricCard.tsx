import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  status?: 'healthy' | 'warning' | 'critical';
  trend?: number;
}

export function MetricCard({ title, value, unit, icon: Icon, status = 'healthy', trend }: MetricCardProps) {
  const statusColors = {
    healthy: 'text-success',
    warning: 'text-warning',
    critical: 'text-critical',
  };

  return (
    <Card className="p-6 bg-card border border-border hover:border-primary/50 transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-bold font-mono ${statusColors[status]}`}>
              {value}
            </span>
            {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
          </div>
          {trend !== undefined && (
            <p className={`text-xs mt-2 ${trend >= 0 ? 'text-success' : 'text-critical'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% from last hour
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-secondary/20 ${statusColors[status]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
}
