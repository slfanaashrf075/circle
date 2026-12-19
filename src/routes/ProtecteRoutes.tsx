import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../contexts/auth-context";

type ProtectedRoutesprops = {
    children: ReactNode;
};

export default function ProtecteRoutes({ children }: ProtectedRoutesprops) {
 const {isAuthenticated} = useContext(authContext)
    return isAuthenticated ?  children : 
    <Navigate to={"/auth/signin"}/>;
    
}

