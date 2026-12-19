import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../contexts/auth-context";

type GuestRouteprops = {
    children: ReactNode;
};
export default function GuestRoute({ children }: GuestRouteprops){
     const {isAuthenticated} = useContext(authContext);
  return isAuthenticated ? (
     <Navigate to={"/"}/>
         
    ):( 
   children 
    );
}





