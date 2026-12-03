import {createContext,useContext,useState} from "react";
import api from "../services/api";
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("fintrack_user"))}catch{return null}});
 const save=data=>{localStorage.setItem("fintrack_token",data.token);localStorage.setItem("fintrack_user",JSON.stringify(data.user));setUser(data.user)};
 const login=async credentials=>save((await api.post("/auth/login",credentials)).data);
 const register=async values=>save((await api.post("/auth/register",values)).data);
 const logout=()=>{localStorage.removeItem("fintrack_token");localStorage.removeItem("fintrack_user");setUser(null)};
 return <AuthContext.Provider value={{user,login,register,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
