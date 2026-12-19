import { createContext, type Dispatch, type SetStateAction } from "react";
import type { User } from "../interfaces/user";

export interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
  user?: User;
  logout: () => void;
}

export const authContext = createContext<AuthContextType>({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  logout: () => {},
});
