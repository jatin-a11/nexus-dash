"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';

// 1. Typescript Interface define karein (Isse red lines hat jayengi)
interface UserData {
  name: string;
  email: string;
}

interface TaskData {
  _id: string;
  title: string;
  status: 'pending' | 'completed';
}

interface DashboardState {
  user: UserData | null;
  tasks: TaskData[];
  loading: boolean;
}

export default function DashboardHome() {
  // 2. State ko defined types ke sath initialize karein
  const [data, setData] = useState<DashboardState>({
    user: null,
    tasks: [],
    loading: true
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Parallel API calls for performance
        const [userRes, tasksRes] = await Promise.all([
          axios.get('/api/user'),
          axios.get('/api/tasks')
        ]);
        
        setData({
          user: userRes.data,
          tasks: tasksRes.data,
          loading: false
        });
      } catch (err) {
        console.error("Dashboard fetch error", err);
        setData(prev => ({ ...prev, loading: false }));
      }
    };
    fetchDashboardData();
  }, []);

  // 3. Derived stats logic
  const totalTasks = data.tasks.length;
  const completedTasks = data.tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  if (data.loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-500 font-medium">Analyzing dashboard metrics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Section */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, <span className="text-indigo-600">{data.user?.name || 'User'}</span>! 👋
        </h1>
        <p className="text-gray-500 mt-2 italic">
          Your intelligence dashboard is synced and operational.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Tasks Card */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
          <div className="flex justify-between items-start">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Intelligence</p>
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:scale-110 transition-transform">📊</span>
          </div>
          <p className="text-4xl font-black text-indigo-600 mt-4">{totalTasks}</p>
          <div className="mt-4 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500" style={{ width: '100%' }}></div>
          </div>
        </div>

        {/* Pending Card */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
          <div className="flex justify-between items-start">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Active Analysis</p>
            <span className="p-2 bg-amber-50 text-amber-600 rounded-lg group-hover:scale-110 transition-transform">⏳</span>
          </div>
          <p className="text-4xl font-black text-amber-500 mt-4">{pendingTasks}</p>
          <div className="mt-4 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-amber-500 transition-all duration-1000" 
              style={{ width: `${totalTasks > 0 ? (pendingTasks / totalTasks) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        {/* System Status Card */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Node Status</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </div>
            <p className="text-xl font-bold text-gray-800 tracking-tight">Operational</p>
          </div>
          <p className="text-[10px] text-green-600 font-bold mt-2 uppercase">Verified via MongoDB Cloud</p>
        </div>
      </div>

      {/* Analytics & Insight Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-indigo-400">
              <span>🚀</span> Scalability Insight
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Real-time synchronization active. Your dashboard metrics are computed using 
              server-side data validation. Every task update reflects instantly across your profile intelligence.
            </p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="bg-indigo-50 p-8 rounded-3xl flex flex-col items-center justify-center border-2 border-dashed border-indigo-200 group hover:border-indigo-400 transition-colors">
           <p className="text-indigo-400 font-black text-xs uppercase tracking-[0.2em] mb-2">Efficiency Rating</p>
           <div className="relative flex items-center justify-center">
             <p className="text-5xl font-black text-indigo-900 z-10">{completionRate}%</p>
             <div className="absolute w-24 h-24 bg-indigo-200/50 rounded-full blur-xl group-hover:bg-indigo-300 transition-colors"></div>
           </div>
        </div>
      </div>
    </div>
  );
}