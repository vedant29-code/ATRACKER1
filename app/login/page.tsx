"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { GraduationCap, LogIn, User, Sparkles, Mail, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { login, signup } = useStore();
  
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password.trim()) return;

    if (isSignUp) {
      if (!name.trim()) return;
      const res = await signup(name.trim(), role, email.trim(), password);
      if (res.success) {
        router.push("/");
      } else {
        setErrorMsg(res.error || "An error occurred");
      }
    } else {
      const res = await login(email.trim(), password);
      if (res.success) {
        router.push("/");
      } else {
        setErrorMsg(res.error || "An error occurred");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700 z-10 my-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-black mb-3">ATracker</h1>
          <p className="text-gray-400 font-medium">Your personal academic co-pilot</p>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative">
          
          <div className="flex justify-between items-center mb-8 bg-white/5 border border-white/10 rounded-xl p-1">
            <button 
              onClick={() => { setIsSignUp(false); setErrorMsg(""); }}
              className={cn("flex-1 py-2 rounded-lg font-bold text-sm transition-all", !isSignUp ? "bg-white/10 shadow-sm" : "text-gray-400 hover:text-white")}
            >
              Sign In
            </button>
            <button 
              onClick={() => { setIsSignUp(true); setErrorMsg(""); }}
              className={cn("flex-1 py-2 rounded-lg font-bold text-sm transition-all", isSignUp ? "bg-white/10 shadow-sm" : "text-gray-400 hover:text-white")}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {errorMsg && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 text-sm font-semibold rounded-xl p-3 text-center">
                {errorMsg}
              </div>
            )}

            {isSignUp && (
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Display Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all placeholder:text-gray-600"
                    placeholder="Enter your name"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all placeholder:text-gray-600"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all placeholder:text-gray-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Role</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("student")}
                    className={cn(
                      "py-3 rounded-xl font-semibold border transition-all text-sm",
                      role === "student" 
                        ? "bg-indigo-600/20 border-indigo-500 text-indigo-300" 
                        : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                    )}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("professor")}
                    className={cn(
                      "py-3 rounded-xl font-semibold border transition-all text-sm",
                      role === "professor" 
                        ? "bg-indigo-600/20 border-indigo-500 text-indigo-300" 
                        : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                    )}
                  >
                    Professor
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:from-indigo-400 hover:to-blue-500 focus:ring-4 focus:ring-indigo-500/50 transition-all shadow-lg shadow-indigo-500/25 mt-4"
            >
              <span>{isSignUp ? "Create Account" : "Sign In"}</span>
              <LogIn className="w-5 h-5" />
            </button>
          </form>
        </div>

        <p className="text-center text-sm font-medium text-gray-500 mt-8 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          Only for College Students
        </p>
        <p className="text-center text-xs font-medium text-gray-600 mt-4">
          &copy; Vedant Raj 2026
        </p>
      </div>
    </div>
  );
}
