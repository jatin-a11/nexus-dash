"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Update Logic States
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('/api/user');
        setUser(res.data);
        setNewName(res.data.name); // Initial name set karna
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Profile Update Function
  const handleUpdate = async () => {
    if (!newName.trim()) return alert("Name cannot be empty");
    
    setIsUpdating(true);
    try {
      const res = await axios.patch('/api/user', { name: newName });
      setUser(res.data); // State update with new data
      setIsEditing(false); // Edit mode off
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Failed to update profile");
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500 font-medium">Loading profile intelligence...</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">User Profile</h1>
        <button 
          onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
        >
          {isEditing ? "Cancel" : "Edit Details"}
        </button>
      </div>
      
      <div className="bg-white shadow-xl rounded-3xl border border-gray-100 overflow-hidden">
        {/* Profile Header Background */}
        <div className="h-32 bg-gradient-to-r from-indigo-600 via-blue-500 to-teal-400"></div>
        
        <div className="px-8 pb-8">
          {/* Avatar */}
          <div className="relative -top-12 h-24 w-24 rounded-2xl bg-white p-1 shadow-lg">
            <div className="h-full w-full rounded-xl bg-indigo-50 flex items-center justify-center text-3xl font-black text-indigo-700">
              {user?.name?.[0].toUpperCase()}
            </div>
          </div>

          {/* User Details Form */}
          <div className="-mt-8 space-y-6">
            <div>
              {isEditing ? (
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-indigo-500 uppercase">Full Name</label>
                  <input 
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full text-xl font-bold text-gray-900 border-b-2 border-indigo-500 outline-none bg-indigo-50/50 px-2 py-1 rounded-t-md"
                    autoFocus
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                  <p className="text-gray-500 text-sm font-medium">Frontend Developer Intern Candidate</p>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-50">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email Address</label>
                <p className="text-gray-800 font-semibold">{user?.email}</p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Unique User ID</label>
                <p className="text-gray-500 font-mono text-xs truncate bg-gray-50 p-1 rounded">{user?._id}</p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account Status</label>
                <div className="flex">
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black rounded-full uppercase border border-green-200">
                    JWT Verified
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Access Role</label>
                <p className="text-gray-800 font-semibold">Authorized User</p>
              </div>
            </div>

            {/* Action Button Section */}
            <div className="pt-8">
              {isEditing ? (
                <button 
                  onClick={handleUpdate}
                  disabled={isUpdating}
                  className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isUpdating ? "Processing Intelligence..." : "Save Updated Profile"}
                </button>
              ) : (
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
                   <p className="text-xs text-blue-700 font-medium italic">
                    *Your profile data is encrypted and synced with MongoDB. Click "Edit Details" above to make changes.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}