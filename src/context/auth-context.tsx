
"use client";

import { users as initialUsers } from "@/lib/data";
import { hashPassword } from "@/lib/auth";
import { User } from "@/lib/types";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type LoginResult = 'success' | 'user-not-found' | 'invalid-password';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => LoginResult;
  logout: () => void;
  updateUser: (user: User) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setLoading(true);
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, password?: string): LoginResult => {
    const foundUser = initialUsers.find((u) => u.email === email);
    
    if (!foundUser) {
        return 'user-not-found';
    }

    const hashedPassword = hashPassword(password || '');
    if (foundUser.password !== hashedPassword) {
        return 'invalid-password';
    }
    
    localStorage.setItem("user", JSON.stringify(foundUser));
    setUser(foundUser);
    router.push("/dashboard");
    return 'success';
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
  };
  
  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
