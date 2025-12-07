import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'student' | 'professor' | 'chef_filiere' | 'director';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  program?: string; // For students and chef_filiere
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE = '/api';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('auth_token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setUser(JSON.parse(savedUser));
    } else if (savedToken) {
      // Try to restore session from backend
      fetch(`${API_BASE}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${savedToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      })
        .then(async (res) => {
          if (!res.ok) {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            return;
          }
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
            localStorage.setItem('user', JSON.stringify(data.user));
          }
        })
        .catch(() => {
          // silent fail, stay logged out
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
        });
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || 'Login failed');
    }

    const data = await res.json();
    
    // Store token
    localStorage.setItem('auth_token', data.token);
    
    // Transform user data to match the expected interface
    const user: User = {
      id: data.user.id.toString(),
      email: data.user.email,
      firstName: data.user.first_name,
      lastName: data.user.last_name,
      role: data.user.role,
      program: data.user.program_id?.toString(),
    };

    setUser(user);
    localStorage.setItem('user', JSON.stringify(user));
  };

  const logout = async () => {
    const token = localStorage.getItem('auth_token');
    
    try {
      if (token) {
        await fetch(`${API_BASE}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
        });
      }
    } catch {
      // ignore network errors on logout
    }

    setUser(null);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
