import axios from "axios"
import { createContext, useContext, useEffect, useState } from "react"

const AuthContext=createContext()
const API_URL = import.meta.env.VITE_BAKEND_URL;

export const AuthProvider=({children})=>{
const[loading,setLoading]=useState(true)
const [user,setUser]=useState(null)

const isLoggedIn=!!user
//checks authentication when application loads
useEffect(() => {
  const checkAuth = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/auth/me`,
        {
          withCredentials: true,
        }
      );

      setUser(response.data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  checkAuth();
}, []);


const Login=(userData)=>{
setUser(userData)
}
const Logout=()=>{
setUser(null)
}
return (<AuthContext.Provider value={{user,isLoggedIn,Login,Logout,loading}}>
{children}
</AuthContext.Provider>)
}
export const useAuth=()=>{
return useContext(AuthContext)
}