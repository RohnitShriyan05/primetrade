'use client';
import {useState,useEffect} from 'react';
import {useAuth} from '@/lib/authContext';
import {useRouter} from 'next/navigation';
import Link from 'next/link';

export default function Register(){
  const [email,setEmail]=useState('');
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [isAdmin,setIsAdmin]=useState(false);
  const {register,registerAdmin,user,loading}=useAuth();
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
      if(isAdmin){
        await registerAdmin(email,username,password);
      }else{
        await register(email,username,password);
      }
    }catch(err:any){
      setError(err.response?.data?.detail||'Registration failed');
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
        <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>
        {error&&<div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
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
              minLength={6}
            />
          </div>
          <div className="flex items-center gap-2 p-3 bg-gray-50 rounded border">
            <input
              type="checkbox"
              id="adminToggle"
              checked={isAdmin}
              onChange={(e)=>setIsAdmin(e.target.checked)}
              className="h-4 w-4 cursor-pointer"
            />
            <label htmlFor="adminToggle" className="text-sm cursor-pointer flex-1">
              Register as <strong className="text-blue-600">Admin</strong>
              <span className="text-xs text-gray-500 block">Admin accounts can view and manage all tasks</span>
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Already have an account? <Link href="/login" className="text-blue-600 hover:underline">Login</Link>
        </p>
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-800 font-semibold mb-2">🔐 Role-Based Access Control:</p>
          <div className="text-xs text-blue-700 space-y-2">
            <div>
              <strong>👤 User Account:</strong>
              <ul className="ml-4 mt-1 list-disc">
                <li>Create and manage your own tasks</li>
                <li>View only your tasks</li>
                <li>Standard dashboard access</li>
              </ul>
            </div>
            <div>
              <strong>👑 Admin Account:</strong>
              <ul className="ml-4 mt-1 list-disc">
                <li>All user privileges</li>
                <li>View ALL users' tasks</li>
                <li>Edit/Delete ANY task</li>
                <li>Access admin-only endpoints</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
