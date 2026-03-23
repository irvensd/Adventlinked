"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

type AuthContextType = AuthState & {
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
  completeOnboarding: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });

  const signIn = useCallback(async (email: string, _password: string) => {
    setState((s) => ({ ...s, isLoading: true }));
    await new Promise((r) => setTimeout(r, 600));
    setState({
      user: {
        id: "user-1",
        name: "Sarah Mitchell",
        email,
        avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Sarah+Mitchell&backgroundColor=1a3d2f&textColor=ffffff",
      },
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  const signUp = useCallback(
    async (email: string, _password: string, name: string) => {
      setState((s) => ({ ...s, isLoading: true }));
      await new Promise((r) => setTimeout(r, 600));
      setState({
        user: { id: "user-new", name, email, avatar: undefined },
        isAuthenticated: true,
        isLoading: false,
      });
    },
    []
  );

  const signOut = useCallback(() => {
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((s) =>
      s.user
        ? { ...s, user: { ...s.user, id: "user-1", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Sarah+Mitchell&backgroundColor=1a3d2f&textColor=ffffff" } }
        : s
    );
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signIn,
        signUp,
        signOut,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
