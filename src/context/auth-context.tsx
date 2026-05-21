'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const pathname = usePathname();

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const storedEmail = localStorage.getItem('auth_user_email');
    
    if (token && storedEmail) {
      setUser({
        email: storedEmail,
        name: storedEmail.split('@')[0],
      });
    }
    setIsLoading(false);
  }, []);

  // Handle route protection
  useEffect(() => {
    if (isLoading) return;

    const token = localStorage.getItem('auth_token');
    const isLoginPage = pathname === '/';

    if (!token) {
      if (!isLoginPage) {
        router.push('/');
      }
    } else {
      if (isLoginPage) {
        router.push('/home');
      }
    }
  }, [user, isLoading, pathname, router]);

  const login = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API request to microservices auth gateway
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockToken = 'mock_jwt_token_for_' + email;
        localStorage.setItem('auth_token', mockToken);
        localStorage.setItem('auth_user_email', email);
        
        setUser({
          email,
          name: email.split('@')[0],
        });
        setIsLoading(false);
        router.push('/home');
        resolve(true);
      }, 800);
    });
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user_email');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
