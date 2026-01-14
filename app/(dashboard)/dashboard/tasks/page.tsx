"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('/api/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async (e: any) => {
    e.preventDefault();
    if (!input) return;
    try {
      await axios.post('/api/tasks', { title: input });
      setInput("");
      fetchTasks();
    } catch (err) {
      alert("Failed to add task");
    }
  };

  // 1. DELETE function (Calls your [id] DELETE route)
  const deleteTask = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await axios.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter((t: any) => t._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  // 2. TOGGLE function (Calls your [id] PATCH route)
  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    try {
      await axios.patch(`/api/tasks/${id}`, { status: newStatus });
      fetchTasks(); // UI refresh
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-gray-50 p-6 min-h-screen">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-indigo-950">Project Tasks</h2>
        
        <form onSubmit={addTask} className="flex gap-3 mb-8">
          <input 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            className="border-2 border-gray-100 p-3 flex-1 rounded-xl text-black focus:border-indigo-500 outline-none transition" 
            placeholder="What's the next milestone?..."
          />
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-indigo-200">
            Add
          </button>
        </form>

        <div className="space-y-4">
          {loading ? <p className="text-center text-gray-400">Loading intelligence data...</p> : 
           tasks.map((t: any) => (
            <div key={t._id} className="p-5 bg-white border border-gray-100 rounded-2xl flex items-center justify-between hover:shadow-md transition group">
              <div className="flex items-center gap-4">
                <input 
                  type="checkbox" 
                  checked={t.status === 'completed'}
                  onChange={() => toggleStatus(t._id, t.status)}
                  className="w-5 h-5 accent-indigo-600 cursor-pointer"
                />
                <div>
                  <p className={`font-semibold ${t.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {t.title}
                  </p>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                    ID: {t._id.slice(-6)} • {new Date(t.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${t.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                  {t.status}
                </span>
                <button 
                  onClick={() => deleteTask(t._id)}
                  className="text-gray-300 hover:text-red-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}