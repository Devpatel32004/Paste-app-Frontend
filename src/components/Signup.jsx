import { useState } from "react";
import axios from "axios"
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  })

  const navigate = useNavigate();
  
async function handleSubmit(e) {
    e.preventDefault()
    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/user/signup`, formData, {withCredentials: true}); 
      const message = res.data.message;
      toast.success(message)
      navigate("/login");
    } catch (error) {
      console.error("Signup failed:", error);
       toast.error("signup failed")
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-950 px-4">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl shadow-2xl border border-gray-800">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">Create Account</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Username</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              required 
              value={formData.username}
              onChange={(e) => {setFormData({...formData, username: e.target.value})}}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              required 
             value={formData.email}
              onChange={(e) => {setFormData({...formData, email: e.target.value})}}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              required 
               value={formData.password}
              onChange={(e) => {setFormData({...formData, password: e.target.value})}}
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition duration-200"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold hover:underline transition">
            Log in instead
          </Link>
        </p>
      </div>
    </div>
  );
}