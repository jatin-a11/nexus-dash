import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-6xl font-extrabold tracking-tighter bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          NEXUS DASH
        </h1>
        <p className="text-gray-400 text-xl">
          Advanced Intelligence Dashboard for Task Management & Real-time Analytics.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link href="/login" className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition">
            Login
          </Link>
          <Link href="/register" className="px-8 py-3 border border-gray-700 font-bold rounded-lg hover:bg-gray-900 transition">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}