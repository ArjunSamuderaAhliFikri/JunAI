import {
  createContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
  useContext,
} from "react";

import type { AuthUserResponse } from "@/types/auth";

interface UserContextType {
  user: AuthUserResponse | null;
  isAuthenticated: boolean;
  setUser: Dispatch<SetStateAction<AuthUserResponse | null>>;
}

interface UserContextProviderProps {
  children: ReactNode;
}

export const UserContext = createContext<UserContextType | null>(null);

export function UserContextProvider({ children }: UserContextProviderProps) {
  const [user, setUser] = useState<AuthUserResponse | null>(null);

  const isAuthenticated = user !== null;

  return (
    <UserContext.Provider
      value={{
        user,
        isAuthenticated,
        setUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUserContext() {
  const context = useContext(UserContext);

  if (context == null) {
    throw new Error("UserContextProvider must be declared first!");
  }

  return context;
}
