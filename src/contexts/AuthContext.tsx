import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password?: string; // Only stored for demo purposes
}

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (firstName: string, lastName: string, email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("civicSolvers_user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("civicSolvers_user");
      }
    }
  }, []);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    // Get all users from localStorage
    const usersJson = localStorage.getItem("civicSolvers_users");
    if (!usersJson) {
      return false;
    }

    try {
      const users: User[] = JSON.parse(usersJson);
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (foundUser) {
        // Remove password before storing
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem("civicSolvers_user", JSON.stringify(userWithoutPassword));
        return true;
      }

      return false;
    } catch (error) {
      console.error("Error during sign in:", error);
      return false;
    }
  };

  const signUp = async (
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    // Get existing users
    const usersJson = localStorage.getItem("civicSolvers_users");
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];

    // Check if user already exists
    if (users.some((u) => u.email === email)) {
      return false; // User already exists
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      password, // In production, this would be hashed
    };

    // Add to users array
    users.push(newUser);
    localStorage.setItem("civicSolvers_users", JSON.stringify(users));

    // Sign in the new user
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem("civicSolvers_user", JSON.stringify(userWithoutPassword));

    return true;
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("civicSolvers_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        signUp,
        signOut,
        isAuthenticated: !!user,
      }}
    >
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

