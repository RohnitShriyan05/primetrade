'use client';
import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {useAuth} from '@/lib/authContext';

export default function Home(){
  const router=useRouter();
  const {user,loading}=useAuth();

  useEffect(()=>{
    if(!loading){
      if(user){
        router.replace('/dashboard');
      }else{
        router.replace('/login');
      }
    }
  },[user,loading,router]);

  if(loading){
    return(
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return null;
}
