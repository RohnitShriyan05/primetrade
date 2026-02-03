'use client';
import {createContext,useContext,useState,useEffect,ReactNode} from 'react';
import {authApi} from '@/lib/api';
import {useRouter} from 'next/navigation';

interface User{
  id:number;
  email:string;
  username:string;
  role:string;
}

interface AuthContextType{
  user:User|null;
  loading:boolean;
  login:(username:string,password:string)=>Promise<void>;
  register:(email:string,username:string,password:string)=>Promise<void>;
  registerAdmin:(email:string,username:string,password:string)=>Promise<void>;
  logout:()=>void;
}

const AuthContext=createContext<AuthContextType|undefined>(undefined);

export function AuthProvider({children}:{children:ReactNode}){
  const [user,setUser]=useState<User|null>(null);
  const [loading,setLoading]=useState(true);
  const router=useRouter();

  useEffect(()=>{
    checkAuth();
  },[]);

  const checkAuth=async()=>{
    try{
      const token=localStorage.getItem('token');
      if(token){
        const userData=await authApi.getMe();
        setUser(userData);
      }
    }catch(error){
      localStorage.removeItem('token');
    }finally{
      setLoading(false);
    }
  };

  const login=async(username:string,password:string)=>{
    const data=await authApi.login(username,password);
    localStorage.setItem('token',data.accessToken);
    const userData=await authApi.getMe();
    setUser(userData);
    router.replace('/dashboard');
  };

  const register=async(email:string,username:string,password:string)=>{
    await authApi.register(email,username,password);
    await login(username,password);
  };

  const registerAdmin=async(email:string,username:string,password:string)=>{
    await authApi.registerAdmin(email,username,password);
    await login(username,password);
  };

  const logout=()=>{
    localStorage.removeItem('token');
    setUser(null);
    router.replace('/login');
  };

  return(
    <AuthContext.Provider value={{user,loading,login,register,registerAdmin,logout}}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(){
  const context=useContext(AuthContext);
  if(context===undefined){
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
