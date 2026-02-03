import axios from 'axios';

const API_BASE=process.env.NEXT_PUBLIC_API_URL||'http://localhost:8000/api/v1';

const api=axios.create({
  baseURL:API_BASE,
  headers:{'Content-Type':'application/json'}
});

api.interceptors.request.use((config)=>{
  const token=localStorage.getItem('token');
  if(token){
    config.headers.Authorization=`Bearer ${token}`;
  }
  return config;
});

export const authApi={
  register:async(email:string,username:string,password:string)=>{
    const response=await api.post('/auth/register',{email,username,password});
    return response.data;
  },
  registerAdmin:async(email:string,username:string,password:string)=>{
    const response=await api.post('/auth/register/admin',{email,username,password});
    return response.data;
  },
  login:async(username:string,password:string)=>{
    const formData=new FormData();
    formData.append('username',username);
    formData.append('password',password);
    const response=await api.post('/auth/login',formData,{
      headers:{'Content-Type':'multipart/form-data'}
    });
    return response.data;
  },
  getMe:async()=>{
    const response=await api.get('/auth/me');
    return response.data;
  }
};

export const taskApi={
  getTasks:async()=>{
    const response=await api.get('/tasks/');
    return response.data;
  },
  getTask:async(id:number)=>{
    const response=await api.get(`/tasks/${id}`);
    return response.data;
  },
  createTask:async(title:string,description:string,priority:string)=>{
    const response=await api.post('/tasks/',{title,description,priority});
    return response.data;
  },
  updateTask:async(id:number,data:any)=>{
    const response=await api.put(`/tasks/${id}`,data);
    return response.data;
  },
  deleteTask:async(id:number)=>{
    const response=await api.delete(`/tasks/${id}`);
    return response.data;
  }
};

export default api;
