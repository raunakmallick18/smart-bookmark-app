import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLocation } from "wouter";

interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    // Simulate checking session
    const storedUser = localStorage.getItem("mock_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = () => {
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      const mockUser: User = {
        id: "user_123",
        email: "demo@example.com",
        name: "Demo User",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
      };
      localStorage.setItem("mock_user", JSON.stringify(mockUser));
      setUser(mockUser);
      setIsLoading(false);
      setLocation("/");
    }, 1000);
  };

  const logout = () => {
    localStorage.removeItem("mock_user");
    setUser(null);
    setLocation("/auth");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
