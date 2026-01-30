import { useState, createContext, useEffect } from "react";

export const AuthContext= createContext();

export function AuthProvider({children}){
    const [token, setToken]= useState(()=>{
        localStorage.getItem("token")
    })
    const [user,setUser]=useState(null)

    const login = (token)=>{
        setToken(token);
        localStorage.setItem("token", token);
    }

    const logout= (token)=>{
        setToken(null);
        setUser(null);
        localStorage.removeItem("token")
    }

    useEffect(()=>{

    }, [token])

    const value = {
        token,
        user,
        login,
        logout,
        isAuthenticated:!!token
    }

    
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}