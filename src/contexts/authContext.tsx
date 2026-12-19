import axios from "axios";
import { useEffect, useState, type ReactNode } from "react";
import type { User } from "../interfaces/user";
import { authContext } from "./auth-context";

interface AuthContextProviderProps {
  children: ReactNode;
}

export default function AuthContextProvider({ children }: AuthContextProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [user, setUser] = useState<User>();

  useEffect(() => {
    if (!localStorage.getItem("token")) return;

    let isCancelled = false;

    axios
      .get("https://route-posts.routemisr.com/users/profile-data", {
        headers: {
          token: localStorage.getItem("token"),
        },
      })
      .then((res) => {
        if (isCancelled) return;
        const nextUser: User = res.data.data.user;
        setUser(nextUser);
      })
      .catch((err) => {
        if (isCancelled) return;
        if (err.response && err.response.status == 401) {
          localStorage.removeItem("token");
          setIsAuthenticated(false);
          setUser(undefined);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [isAuthenticated]);

  function logout() {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUser(undefined);
  }

  return (
    <authContext.Provider value={{ isAuthenticated, setIsAuthenticated, user, logout }}>
      {children}
    </authContext.Provider>
  );
}
