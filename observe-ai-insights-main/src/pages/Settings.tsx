import { Settings as SettingsIcon, User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/contexts/AuthContext';

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <SettingsIcon className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Configure system preferences and monitoring parameters</p>
        </div>
      </div>

      <Card className="p-6 bg-card border border-border">
        <div className="flex items-center gap-3 mb-6">
          <User className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">User Profile</h2>
        </div>
        <div className="space-y-4 max-w-md">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={user?.name || ''} className="bg-input border-border" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={user?.email || ''} className="bg-input border-border" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <h2 className="text-lg font-semibold mb-6">Monitoring Configuration</h2>
        <div className="space-y-6 max-w-md">
          <div className="space-y-2">
            <Label htmlFor="polling">Agent Polling Interval</Label>
            <Select defaultValue="5">
              <SelectTrigger id="polling" className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 second</SelectItem>
                <SelectItem value="5">5 seconds</SelectItem>
                <SelectItem value="10">10 seconds</SelectItem>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="retention">Data Retention Period</Label>
            <Select defaultValue="30">
              <SelectTrigger id="retention" className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7 days</SelectItem>
                <SelectItem value="30">30 days</SelectItem>
                <SelectItem value="90">90 days</SelectItem>
                <SelectItem value="365">1 year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <h2 className="text-lg font-semibold mb-6">Alert Rules</h2>
        <div className="space-y-4 max-w-md">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="cpu-alert">CPU Threshold Alert</Label>
              <p className="text-xs text-muted-foreground mt-1">Alert when CPU exceeds 80%</p>
            </div>
            <Switch id="cpu-alert" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="memory-alert">Memory Threshold Alert</Label>
              <p className="text-xs text-muted-foreground mt-1">Alert when memory exceeds 85%</p>
            </div>
            <Switch id="memory-alert" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="disk-alert">Disk Space Alert</Label>
              <p className="text-xs text-muted-foreground mt-1">Alert when disk usage exceeds 90%</p>
            </div>
            <Switch id="disk-alert" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="anomaly-alert">Anomaly Detection</Label>
              <p className="text-xs text-muted-foreground mt-1">AI-powered anomaly notifications</p>
            </div>
            <Switch id="anomaly-alert" defaultChecked />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border border-border">
        <h2 className="text-lg font-semibold mb-6">Integrations</h2>
        <div className="space-y-4 max-w-md">
          <div className="flex items-center justify-between">
            <div>
              <Label>Slack Notifications</Label>
              <p className="text-xs text-muted-foreground mt-1">Send alerts to Slack workspace</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Email Notifications</Label>
              <p className="text-xs text-muted-foreground mt-1">Receive alerts via email</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Webhook Integration</Label>
              <p className="text-xs text-muted-foreground mt-1">Send alerts to custom webhook</p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>
    </div>
  );
}
