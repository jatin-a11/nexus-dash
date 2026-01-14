"use client";
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/login', formData);
      router.push('/dashboard'); // Login ke baad protected route par
      router.refresh(); // Middleware ko naya cookie detect karne ke liye
    } catch (err: any) {
      setError(err.response?.data?.error || "Invalid Credentials");
    }
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}
      <div className="rounded-md shadow-sm space-y-4">
        <input
          type="email"
          placeholder="Email address"
          className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          required
        />
      </div>
      <button type="submit" className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold transition">
        Sign In
      </button>
      <p className="text-center text-sm text-gray-600">
        New to Nexus? <Link href="/register" className="text-blue-600 hover:underline">Register now</Link>
      </p>
    </form>
  );
}