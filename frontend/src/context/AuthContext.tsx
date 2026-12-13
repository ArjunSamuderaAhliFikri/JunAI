import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { apiClient } from "@/services/api/client";
import { authAPI } from "@/services/api/auth.api";

interface AuthContextType {
  accessToken: string | null;
  setAccessToken: Dispatch<SetStateAction<string | null>>;
  isAuthenticated: boolean;
  isCheckingAuth: boolean;
  refreshAuth: () => Promise<boolean>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);
  const accessTokenRef = useRef<string | null>(null);
  const refreshPromiseRef = useRef<Promise<boolean> | null>(null);

  useEffect(() => {
    accessTokenRef.current = accessToken;
  }, [accessToken]);

  // Attach Authorization header in-memory (no localStorage) alongside HttpOnly cookies
  useEffect(() => {
    const removeInterceptor = apiClient.addRequestInterceptor((url, config) => {
      const token = accessTokenRef.current;
      if (token && !config.skipAuth) {
        return {
          url,
          config: {
            ...config,
            headers: {
              ...config.headers,
              Authorization: `Bearer ${token}`,
            },
          },
        };
      }
      return { url, config };
    });

    return () => {
      removeInterceptor();
    };
  }, []);

  const refreshAuth = useCallback(async (): Promise<boolean> => {
    if (refreshPromiseRef.current) {
      return refreshPromiseRef.current;
    }

    const promise = (async () => {
      try {
        const res = await authAPI().refreshToken();
        if (res.success && res.data?.accessToken) {
          setAccessToken(res.data.accessToken);
          return true;
        }
        setAccessToken(null);
        return false;
      } catch {
        setAccessToken(null);
        return false;
      } finally {
        refreshPromiseRef.current = null;
      }
    })();

    refreshPromiseRef.current = promise;
    return promise;
  }, []);

  // Verify refresh-token cookie on initial mount (survives browser restarts)
  useEffect(() => {
    let mounted = true;
    (async () => {
      setIsCheckingAuth(true);
      await refreshAuth();
      if (mounted) {
        setIsCheckingAuth(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [refreshAuth]);

  const logout = useCallback(async () => {
    try {
      await authAPI().logout();
    } catch {
      // Clear local state even if network request fails
    } finally {
      setAccessToken(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        setAccessToken,
        isAuthenticated: Boolean(accessToken),
        isCheckingAuth,
        refreshAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthContextProvider");
  }
  return ctx;
}
