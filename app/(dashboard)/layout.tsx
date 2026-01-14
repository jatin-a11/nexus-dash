"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('/api/user');
        setUser(res.data);
      } catch (err) {
        router.push('/login');
      }
    };
    fetchProfile();
  }, [router]);

  const logout = async () => {
    await axios.post('/api/auth/logout');
    router.push('/login');
    router.refresh();
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-xl font-bold bg-slate-800">Nexus Dash</div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="block p-3 rounded hover:bg-slate-800 transition">Dashboard</Link>
          <Link href="/dashboard/tasks" className="block p-3 rounded hover:bg-slate-800 transition">Tasks</Link>
          <Link href="/dashboard/profile" className="block p-3 rounded hover:bg-slate-800 transition">Profile</Link>
        </nav>
        <button onClick={logout} className="p-4 text-left text-red-400 hover:bg-red-900/20 transition">Logout</button>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm">
          <h2 className="font-semibold text-gray-700 uppercase tracking-wider">Trading Intelligence</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600">{user?.name}</span>
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700">
              {user?.name?.[0]}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}