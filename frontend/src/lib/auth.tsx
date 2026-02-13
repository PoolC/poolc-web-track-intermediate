import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { api } from './api.ts';
import type { User, LoginData, RegisterData, AuthResponse } from '@/types/auth.ts';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function getInitialUser(): User | null {
  const storedUser = localStorage.getItem('user');
  const token = localStorage.getItem('accessToken');
  if (storedUser && token) {
    try {
      return JSON.parse(storedUser);
    } catch {
      return null;
    }
  }
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getInitialUser);

  const handleAuthResponse = useCallback((data: AuthResponse) => {
    setUser(data.user);
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('accessToken', data.accessToken);
  }, []);

  const login = useCallback(
    async (data: LoginData) => {
      const response = await api.post('/auth/login', data);
      handleAuthResponse(response.data.data);
    },
    [handleAuthResponse]
  );

  const register = useCallback(
    async (data: RegisterData) => {
      const response = await api.post('/auth/register', data);
      handleAuthResponse(response.data.data);
    },
    [handleAuthResponse]
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
