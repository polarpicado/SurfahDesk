
"use client";

import { users as initialUsers } from "@/lib/data";
import { hashPassword } from "@/lib/auth";
import { User, UserRole } from "@/lib/types";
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
  users: User[];
  addUser: (user: User) => void;
  login: (email: string, password?: string) => LoginResult;
  logout: () => void;
  updateUser: (user: User) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setLoading(true);
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      setUsers(initialUsers);
    }
    setLoading(false);
  }, []);

  const login = (email: string, password?: string): LoginResult => {
    const foundUser = users.find((u) => u.email === email);
    
    if (!foundUser) {
        return 'user-not-found';
    }

    // This is a simulation. In a real app, you'd compare hashed passwords.
    // The password for all users is 'contra' in the seed data.
    if (password && foundUser.password && hashPassword(password) !== foundUser.password) {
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
    setUsers(currentUsers => {
        const newUsers = currentUsers.map(u => u.id === updatedUser.id ? updatedUser : u);
        localStorage.setItem("users", JSON.stringify(newUsers));
        return newUsers;
    });
  };

  const addUser = (newUser: User) => {
    setUsers(currentUsers => {
        const newUsers = [...currentUsers, newUser];
        localStorage.setItem("users", JSON.stringify(newUsers));
        return newUsers;
    });
  }

  return (
    <AuthContext.Provider value={{ user, users, addUser, login, logout, updateUser, loading }}>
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
