import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  requires2FA: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  verify2FA: (code: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [requires2FA, setRequires2FA] = useState(false);
  const [pendingUser, setPendingUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in production, this would call an API
    if (password.length >= 6) {
      const tempUser = { email, name: email.split('@')[0] };
      setPendingUser(tempUser);
      setRequires2FA(true);
      return true;
    }
    return false;
  };

  const verify2FA = async (code: string): Promise<boolean> => {
    // Mock 2FA verification - in production, this would verify with backend
    if (code === '123456' || code.length === 6) {
      if (pendingUser) {
        setUser(pendingUser);
        setPendingUser(null);
        setRequires2FA(false);
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setPendingUser(null);
    setRequires2FA(false);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      requires2FA, 
      login, 
      verify2FA, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
