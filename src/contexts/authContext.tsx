import axios from "axios";

import { createContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { User } from "../interfaces/user";


type AuthContextProviderProps = {
  children: ReactNode;
};

type authContextType= {

    isAuthenticated: boolean;
    setIsAuthenticated: Dispatch<SetStateAction<boolean>>
    user?: User;
    logout: () => void;
   
}
 export const authContext = createContext<authContextType>({
    isAuthenticated: false,
    setIsAuthenticated: () => {},
    logout: () => {},
})


export  default function AuthContextProvider({children}: AuthContextProviderProps){
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"),);


const [user, setUser] = useState<User>()


useEffect(() => {
if(localStorage.getItem("token")) {
    getUserProfile();
}
},[isAuthenticated]);


function getUserProfile(){
    axios.get("https://route-posts.routemisr.com//users/profile-data",{
        headers:{
            token:localStorage.getItem("token")
        }
    }).then((res) =>{
       const user: User = res.data.data.user;
       setUser(user);
    }).catch((err) => {
        if(err.response && err.response.status == 401){
            localStorage.removeItem("token")
            setIsAuthenticated(false)
        }
    }).finally(() => {

    })
}

function logout(){
    localStorage.removeItem("token")
    setIsAuthenticated(false)
    setUser(undefined);
}

    return(
    <authContext.Provider value={{isAuthenticated, setIsAuthenticated, user, logout }}>
{children}
    </authContext.Provider>
    );
}
