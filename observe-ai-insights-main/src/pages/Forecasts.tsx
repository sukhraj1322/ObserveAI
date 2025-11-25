import { TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Forecasts() {
  const cpuForecast = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}h`,
    actual: 45 + Math.sin(i / 4) * 15 + Math.random() * 5,
    predicted: 50 + Math.sin(i / 4) * 12,
    upper: 60 + Math.sin(i / 4) * 12,
    lower: 40 + Math.sin(i / 4) * 12,
  }));

  const memoryForecast = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}h`,
    actual: 62 + Math.sin(i / 3) * 10 + Math.random() * 3,
    predicted: 65 + Math.sin(i / 3) * 8,
    upper: 75 + Math.sin(i / 3) * 8,
    lower: 55 + Math.sin(i / 3) * 8,
  }));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Predictive Forecasting</h1>
          <p className="text-muted-foreground">AI-powered resource usage predictions with confidence intervals</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card border border-border">
          <div className="text-sm text-muted-foreground mb-2">Time to 80% CPU</div>
          <div className="text-2xl font-bold font-mono text-warning">~6.2 hours</div>
          <div className="text-xs text-muted-foreground mt-2">Confidence: 87%</div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="text-sm text-muted-foreground mb-2">Memory Peak Expected</div>
          <div className="text-2xl font-bold font-mono text-primary">14:30 UTC</div>
          <div className="text-xs text-muted-foreground mt-2">Confidence: 92%</div>
        </Card>
        <Card className="p-6 bg-card border border-border">
          <div className="text-sm text-muted-foreground mb-2">Resource Alert Risk</div>
          <div className="text-2xl font-bold font-mono text-critical">High</div>
          <div className="text-xs text-muted-foreground mt-2">Next 12 hours</div>
        </Card>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">CPU Usage Forecast (24h)</h2>
          <p className="text-sm text-muted-foreground">Predicted CPU utilization with confidence bands</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={cpuForecast}>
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
            <Area type="monotone" dataKey="upper" stroke="none" fill="hsl(var(--primary) / 0.1)" />
            <Area type="monotone" dataKey="lower" stroke="none" fill="hsl(var(--background))" />
            <Area type="monotone" dataKey="predicted" stroke="hsl(var(--primary))" strokeWidth={2} fill="none" strokeDasharray="5 5" />
            <Area type="monotone" dataKey="actual" stroke="hsl(var(--success))" strokeWidth={2} fill="none" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-success" />
            <span className="text-muted-foreground">Actual</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-primary border-dashed" />
            <span className="text-muted-foreground">Predicted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 bg-primary/10 border border-primary/20" />
            <span className="text-muted-foreground">Confidence Band</span>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Memory Usage Forecast (24h)</h2>
          <p className="text-sm text-muted-foreground">Predicted memory utilization with confidence bands</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={memoryForecast}>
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
            <Area type="monotone" dataKey="upper" stroke="none" fill="hsl(var(--warning) / 0.1)" />
            <Area type="monotone" dataKey="lower" stroke="none" fill="hsl(var(--background))" />
            <Area type="monotone" dataKey="predicted" stroke="hsl(var(--warning))" strokeWidth={2} fill="none" strokeDasharray="5 5" />
            <Area type="monotone" dataKey="actual" stroke="hsl(var(--info))" strokeWidth={2} fill="none" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 bg-card border border-primary/20 bg-primary/5">
        <h3 className="text-lg font-semibold mb-4 text-primary">AI Optimization Suggestions</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-primary text-sm">1</span>
            </div>
            <div>
              <h4 className="font-medium mb-1">Scale up cache-server-01</h4>
              <p className="text-sm text-muted-foreground">CPU usage expected to exceed 85% in 6 hours. Consider increasing instance size or adding replicas.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-primary text-sm">2</span>
            </div>
            <div>
              <h4 className="font-medium mb-1">Memory optimization opportunity</h4>
              <p className="text-sm text-muted-foreground">api-server-01 shows steady memory growth. Review for potential memory leaks in node processes.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-primary text-sm">3</span>
            </div>
            <div>
              <h4 className="font-medium mb-1">Implement auto-scaling</h4>
              <p className="text-sm text-muted-foreground">Usage patterns suggest benefit from auto-scaling rules based on CPU threshold at 70%.</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
