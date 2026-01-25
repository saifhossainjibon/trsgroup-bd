// types/auth.d.ts
declare module '/src/contexts/AuthContext.js' {
  interface LoginResult {
    success: boolean;
    error?: string;
  }

  export const useAuth: () => {
    user: any;
    token: string | null;
    login: (username: string, password: string) => Promise<LoginResult>;
    logout: () => void;
    loading: boolean;
    isAuthenticated: boolean;
  };
}