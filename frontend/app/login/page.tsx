'use client';
import {useState,useEffect} from 'react';
import {useAuth} from '@/lib/authContext';
import {useRouter} from 'next/navigation';
import Link from 'next/link';

export default function Login(){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const {login,user,loading}=useAuth();
  const router=useRouter();

  useEffect(()=>{
    if(!loading&&user){
      router.replace('/dashboard');
    }
  },[user,loading,router]);

  const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();
    setError('');
    try{
      await login(username,password);
    }catch(err:any){
      setError(err.response?.data?.detail||'Login failed');
    }
  };

  if(loading){
    return(
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return(
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        {error&&<div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Don't have an account? <Link href="/register" className="text-blue-600 hover:underline">Register</Link>
        </p>
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-800 font-semibold mb-2">👤 Account Types:</p>
          <ul className="text-xs text-blue-700 space-y-1">
            <li><strong>User:</strong> Manage your own tasks</li>
            <li><strong>Admin:</strong> View and manage all users' tasks + access admin dashboard</li>
          </ul>
          <p className="text-xs text-blue-600 mt-2 italic">Register as admin to get elevated privileges</p>
        </div>
      </div>
    </div>
  );
}
