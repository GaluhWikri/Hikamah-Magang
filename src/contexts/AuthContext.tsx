import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  role: 'parent' | 'student' | 'teacher' | 'bendahara' | 'admin';
  studentName?: string;
  className?: string;
  teacherSubject?: string;
  department?: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

// Mock user data - in real app, this would come from API
const MOCK_USERS = {
  'wali@santri.com': {
    id: '1',
    name: 'Bapak Ahmad',
    role: 'parent' as const,
    studentName: 'Ahmad Fadil Rahman',
    className: 'Kelas 3 Aliyah',
    email: 'wali@santri.com',
    password: 'password123'
  },
  'guru@santri.com': {
    id: '2',
    name: 'Ustadz Muhammad',
    role: 'teacher' as const,
    teacherSubject: 'Fiqih & Hafalan',
    email: 'guru@santri.com',
    password: 'guru123'
  },
  'bendahara@santri.com': {
    id: '3',
    name: 'Ibu Siti Khadijah',
    role: 'bendahara' as const,
    department: 'Keuangan & Administrasi',
    email: 'bendahara@santri.com',
    password: 'bendahara123'
  },
  'admin@santri.com': {
    id: '4',
    name: 'Administrator',
    role: 'admin' as const,
    department: 'Sistem & Manajemen',
    email: 'admin@santri.com',
    password: 'admin123'
  }
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = MOCK_USERS[email as keyof typeof MOCK_USERS];
    
    if (mockUser && mockUser.password === password) {
      const { password: _, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}