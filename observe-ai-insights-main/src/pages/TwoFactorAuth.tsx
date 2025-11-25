import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export default function TwoFactorAuth() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { verify2FA, requires2FA } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  if (!requires2FA) {
    navigate('/auth/login');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const success = await verify2FA(code);
      if (success) {
        toast({
          title: 'Authentication Successful',
          description: 'Welcome to ObserveAI',
        });
        navigate('/');
      } else {
        toast({
          title: 'Verification Failed',
          description: 'Invalid verification code',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'An error occurred during verification',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-8 bg-card border border-border">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Activity className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold">
            <span className="text-primary">Observe</span>
            <span className="text-foreground">AI</span>
          </h1>
        </div>

        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-primary/10">
            <Shield className="h-12 w-12 text-primary" />
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-2 text-center">Two-Factor Authentication</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Enter the 6-digit code from your authenticator app
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code">Verification Code</Label>
            <Input
              id="code"
              type="text"
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              required
              maxLength={6}
              className="bg-input border-border text-center text-2xl font-mono tracking-widest"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={loading || code.length !== 6}
          >
            {loading ? 'Verifying...' : 'Verify'}
          </Button>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-6">
          Demo: Enter any 6-digit code (e.g., 123456)
        </p>
      </Card>
    </div>
  );
}
