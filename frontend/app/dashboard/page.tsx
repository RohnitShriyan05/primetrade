'use client';
import {useEffect,useState} from 'react';
import {useAuth} from '@/lib/authContext';
import {useRouter} from 'next/navigation';
import {taskApi} from '@/lib/api';

interface Task{
  id:number;
  title:string;
  description:string;
  completed:boolean;
  priority:string;
  createdAt:string;
}

export default function Dashboard(){
  const {user,logout,loading}=useAuth();
  const router=useRouter();
  const [tasks,setTasks]=useState<Task[]>([]);
  const [showModal,setShowModal]=useState(false);
  const [editingTask,setEditingTask]=useState<Task|null>(null);
  const [title,setTitle]=useState('');
  const [description,setDescription]=useState('');
  const [priority,setPriority]=useState('medium');
  const [error,setError]=useState('');
  const [success,setSuccess]=useState('');

  useEffect(()=>{
    if(!loading){
      if(!user){
        router.replace('/login');
      }else{
        loadTasks();
      }
    }
  },[user,loading]);

  const loadTasks=async()=>{
    try{
      const data=await taskApi.getTasks();
      setTasks(data);
    }catch(err){
      setError('Failed to load tasks');
    }
  };

  const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();
    setError('');
    setSuccess('');
    try{
      if(editingTask){
        await taskApi.updateTask(editingTask.id,{title,description,priority});
        setSuccess('Task updated successfully');
      }else{
        await taskApi.createTask(title,description,priority);
        setSuccess('Task created successfully');
      }
      resetForm();
      loadTasks();
    }catch(err:any){
      setError(err.response?.data?.detail||'Operation failed');
    }
  };

  const handleDelete=async(id:number)=>{
    if(!confirm('Delete this task?'))return;
    try{
      await taskApi.deleteTask(id);
      setSuccess('Task deleted');
      loadTasks();
    }catch(err){
      setError('Failed to delete task');
    }
  };

  const handleToggle=async(task:Task)=>{
    try{
      await taskApi.updateTask(task.id,{completed:!task.completed});
      loadTasks();
    }catch(err){
      setError('Failed to update task');
    }
  };

  const openEditModal=(task:Task)=>{
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setShowModal(true);
  };

  const resetForm=()=>{
    setTitle('');
    setDescription('');
    setPriority('medium');
    setEditingTask(null);
    setShowModal(false);
  };

  if(loading)return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  if(!user)return null;

  return(
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">PrimeTrade</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm">Welcome, <span className="font-semibold">{user.username}</span></span>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{user.role}</span>
            <button onClick={logout} className="text-sm text-red-600 hover:underline">Logout</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Tasks</h2>
          <button
            onClick={()=>setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            New Task
          </button>
        </div>

        {error&&<div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
        {success&&<div className="mb-4 p-3 bg-green-100 text-green-700 rounded">{success}</div>}

        <div className="grid gap-4">
          {tasks.length===0?(
            <div className="text-center py-12 text-gray-500">No tasks yet. Create your first task!</div>
          ):(
            tasks.map(task=>(
              <div key={task.id} className="bg-white p-4 rounded-lg shadow-sm border">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={()=>handleToggle(task)}
                      className="mt-1 h-5 w-5 cursor-pointer"
                    />
                    <div className="flex-1">
                      <h3 className={`font-semibold ${task.completed?'line-through text-gray-400':''}`}>
                        {task.title}
                      </h3>
                      {task.description&&<p className="text-sm text-gray-600 mt-1">{task.description}</p>}
                      <div className="flex gap-2 mt-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                          task.priority==='high'?'bg-red-100 text-red-800':
                          task.priority==='medium'?'bg-yellow-100 text-yellow-800':
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.priority}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={()=>openEditModal(task)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={()=>handleDelete(task.id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showModal&&(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">{editingTask?'Edit Task':'New Task'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e)=>setTitle(e.target.value)}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e)=>setDescription(e.target.value)}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e)=>setPriority(e.target.value)}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                  {editingTask?'Update':'Create'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
