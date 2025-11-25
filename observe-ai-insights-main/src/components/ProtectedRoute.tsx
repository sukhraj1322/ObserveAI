import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, requires2FA } = useAuth();

  if (!isAuthenticated && !requires2FA) {
    return <Navigate to="/auth/login" replace />;
  }

  if (requires2FA) {
    return <Navigate to="/auth/2fa" replace />;
  }

  return <>{children}</>;
}
