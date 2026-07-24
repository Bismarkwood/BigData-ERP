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
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (fullName: string, email: string, phone: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const pathname = usePathname();

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const storedEmail = localStorage.getItem('auth_user_email');
    const storedName = localStorage.getItem('auth_user_name');
    
    if (token && storedEmail) {
      setUser({
        email: storedEmail,
        name: storedName || storedEmail.split('@')[0],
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

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        setIsLoading(false);
        return { success: false, error: data.detail || 'Login failed' };
      }
      
      localStorage.setItem('auth_token', data.access_token);
      localStorage.setItem('auth_user_email', data.user.email);
      localStorage.setItem('auth_user_name', data.user.name);
      
      setUser({
        email: data.user.email,
        name: data.user.name,
      });
      
      setIsLoading(false);
      router.push('/home');
      return { success: true };
    } catch (error) {
      setIsLoading(false);
      return { success: false, error: 'Network error occurred' };
    }
  };

  const signup = async (fullName: string, email: string, phone: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: fullName, email, phone, password }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        setIsLoading(false);
        return { success: false, error: data.detail || 'Signup failed' };
      }
      
      localStorage.setItem('auth_token', data.access_token);
      localStorage.setItem('auth_user_email', data.user.email);
      localStorage.setItem('auth_user_name', data.user.name);
      
      setUser({
        email: data.user.email,
        name: data.user.name,
      });
      
      setIsLoading(false);
      router.push('/home');
      return { success: true };
    } catch (error) {
      setIsLoading(false);
      return { success: false, error: 'Network error occurred' };
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user_email');
    localStorage.removeItem('auth_user_name');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout }}>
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
