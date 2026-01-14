"use client";
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      // Token delete hone ke baad login page par bhejein
      router.push('/login');
      router.refresh(); // Page refresh taaki middleware check kar sake
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <aside className="w-64 bg-white h-screen border-r flex flex-col justify-between p-4">
      <div>
        {/* Aapke existing Nav Links yahan honge */}
        <h2 className="text-xl font-bold text-indigo-600 mb-8 px-4">Nexus Dash</h2>
        <nav className="space-y-2">
           {/* Dash, Tasks, Profile links... */}
        </nav>
      </div>

      {/* Logout Button at Bottom */}
      <button 
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition font-semibold"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Logout
      </button>
    </aside>
  );
}