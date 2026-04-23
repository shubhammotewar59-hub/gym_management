"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Fingerprint, Dumbbell, Utensils, Lock, Shield, IndianRupee, Activity, Server, CircleDot } from "lucide-react";
import { api } from "@/lib/api";

export default function SkyvaExecutiveDashboard() {
  const [authStatus, setAuthStatus] = useState<"scanning" | "verified" | "dashboard">("scanning");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/dashboard');
      setData(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Dashboard Sync Error:", error);
    }
  };

  useEffect(() => {
    // Biometric Check-in flow simulation (ACCELERATED)
    const verify = setTimeout(() => setAuthStatus("verified"), 400);
    const enter = setTimeout(() => setAuthStatus("dashboard"), 800);

    // Initial fetch
    fetchDashboardData();

    // Setup Real-time Polling Engine (Every 5 seconds)
    const pollInterval = setInterval(fetchDashboardData, 5000);

    return () => { 
      clearTimeout(verify); 
      clearTimeout(enter); 
      clearInterval(pollInterval);
    };
  }, []);

  // Biometric Handshake: Animated entrance check-in UI
  if (authStatus !== "dashboard") {
    return (
      <div className="fixed inset-0 bg-[#0D0D0D] flex flex-col items-center justify-center z-50">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative flex flex-col items-center"
        >
          <div className={`absolute inset-0 rounded-full blur-3xl transition-colors duration-500 ${authStatus === "scanning" ? "bg-[#D4AF37] opacity-20" : "bg-emerald-500 opacity-30"}`} />
          <motion.div 
            animate={authStatus === "scanning" ? { scale: [1, 1.1, 1] } : { scale: 1.2 }}
            transition={{ repeat: authStatus === "scanning" ? Infinity : 0, duration: 1.5 }}
            className={`p-10 border rounded-full backdrop-blur-xl transition-all duration-500 ${authStatus === "scanning" ? "border-[#D4AF37]/30 bg-[#0D0D0D]" : "border-emerald-500 bg-emerald-500/10"}`}
          >
            <Fingerprint className={`w-24 h-24 stroke-[1] transition-colors duration-500 ${authStatus === "scanning" ? "text-[#D4AF37]" : "text-emerald-400"}`} />
            {authStatus === "scanning" && (
                <motion.div 
                   animate={{ y: [0, 80, 0] }}
                   transition={{ duration: 2, repeat: Infinity }}
                   className="absolute top-8 left-0 right-0 h-[2px] bg-[#D4AF37] shadow-[0_0_15px_#D4AF37] mx-6"
                />
            )}
          </motion.div>
          <h2 className="mt-8 text-xs font-mono tracking-[0.4em] uppercase text-white/50">
             {authStatus === "scanning" ? "Awaiting Handshake" : "Biometric Verified"}
          </h2>
        </motion.div>
      </div>
    );
  }

  const member = data?.member;
  const grossVolume = data?.grossVolume || 0;
  const equipments = data?.equipments || [];
  const lockers = data?.lockers || [];

  // Dashboard Interface
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen bg-[#0D0D0D] font-sans text-white selection:bg-[#D4AF37]/30 p-6 lg:p-10"
    >
      {/* Header Panel */}
      <header className="max-w-7xl mx-auto flex items-end justify-between border-b border-white/5 pb-6 mb-10">
        <div>
          <h1 className="text-3xl font-light tracking-[0.2em] uppercase">Skyva <span className="font-bold text-[#D4AF37]">Executive</span></h1>
          <p className="text-[10px] text-white/40 font-mono tracking-widest mt-2">{loading ? "SYNCING TELEMETRY..." : "SQL / NOSQL HYBRID TELEMETRY CORE"}</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-emerald-400">
            <CircleDot className={`w-3 h-3 ${loading ? 'animate-pulse' : ''}`} />
            <span className="text-[10px] font-mono tracking-widest">POSTGRESQL SYNCHED</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded text-[#D4AF37]">
            <CircleDot className={`w-3 h-3 ${loading ? 'animate-pulse' : ''}`} />
            <span className="text-[10px] font-mono tracking-widest">MONGODB ACTIVE</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* MEMBER 360 COMPONENT (SQL + NoSQL Fusion) */}
        <div className="lg:col-span-8 bg-[#111111] border border-white/5 rounded-[2rem] p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px] group-hover:bg-[#D4AF37]/10 transition-colors duration-700" />
          
          <h2 className="text-sm font-mono text-white/40 tracking-widest mb-8 border-b border-white/5 pb-4">MEMBER 360 VIEW</h2>
          
          <div className="flex items-center gap-6 mb-10 relative z-10">
             <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-white/10 flex items-center justify-center shadow-lg shadow-black">
                <Fingerprint className="w-10 h-10 text-[#D4AF37]" strokeWidth={1} />
             </div>
             <div>
                <h3 className="text-3xl font-light">{member?.name || "Initializing..."}</h3>
                <span className="text-[11px] font-mono tracking-[0.2em] text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-1 rounded inline-block mt-2">{member?.plan?.name?.toUpperCase() || "VIP TIER"}</span>
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            {/* SQL Data Block */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
               <Shield className="w-4 h-4 text-white/40 mb-3" />
               <p className="text-[10px] font-mono text-[#D4AF37] mb-1">SQL DB</p>
               <p className="text-xs text-white/60 mb-1">Assigned Trainer</p>
               <p className="font-semibold truncate">{member?.trainer?.name || "None"}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
               <Shield className="w-4 h-4 text-white/40 mb-3" />
               <p className="text-[10px] font-mono text-[#D4AF37] mb-1">SQL DB</p>
               <p className="text-xs text-white/60 mb-1">Locker Number</p>
               <p className="font-semibold">#{member?.lockerAssignment?.lockerNumber || "N/A"}</p>
            </div>
            {/* NoSQL Data Block */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
               <Server className="w-4 h-4 text-white/40 mb-3" />
               <p className="text-[10px] font-mono text-emerald-400 mb-1">NOSQL DB</p>
               <p className="text-xs text-white/60 mb-1">Active Workout</p>
               <p className="font-semibold truncate">{member?.workouts?.[0]?.muscleGroup || "Steady State"}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
               <Server className="w-4 h-4 text-white/40 mb-3" />
               <p className="text-[10px] font-mono text-emerald-400 mb-1">NOSQL DB</p>
               <p className="text-xs text-white/60 mb-1">Health Metric</p>
               <p className="font-semibold truncate">{member?.dietPlans?.[0]?.calories || "2000"} kcal</p>
            </div>
          </div>
        </div>

        {/* FINANCIAL ANALYTICS (Revenue Pulse) */}
        <div className="lg:col-span-4 bg-[#111111] border border-white/5 rounded-[2rem] p-8 flex flex-col justify-between relative overflow-hidden">
          <div>
             <h2 className="text-sm font-mono text-white/40 tracking-widest mb-8 border-b border-white/5 pb-4 flex justify-between">
                REVENUE PULSE <IndianRupee className="w-4 h-4 text-[#D4AF37]" />
             </h2>
             <motion.p 
               key={grossVolume}
               initial={{ opacity: 0.5 }}
               animate={{ opacity: 1 }}
               className="text-5xl font-light text-white mb-2"
             >
               Γé╣{(grossVolume / 1000).toFixed(1)}<span className="text-2xl text-white/40">K</span>
             </motion.p>
             <p className="text-xs text-emerald-400 tracking-wider">Γû▓ LIVE UPDATING</p>
          </div>
          
          <div className="w-full h-32 mt-6 relative flex items-end">
             <svg viewBox="0 0 100 40" className="absolute inset-0 w-full h-full preserve-3d overflow-visible" preserveAspectRatio="none">
               <defs>
                 <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4"/>
                   <stop offset="100%" stopColor="#D4AF37" stopOpacity="0"/>
                 </linearGradient>
               </defs>
               <motion.path 
                 initial={{ pathLength: 0, opacity: 0 }}
                 animate={{ pathLength: 1, opacity: 1 }}
                 transition={{ duration: 2, ease: "easeInOut" }}
                 d="M 0 35 Q 10 20, 20 25 T 40 15 T 60 20 T 80 5 T 100 10" 
                 fill="none" stroke="#D4AF37" strokeWidth="1.5"
               />
               <motion.path 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ duration: 1, delay: 1 }}
                 d="M 0 35 Q 10 20, 20 25 T 40 15 T 60 20 T 80 5 T 100 10 L 100 40 L 0 40 Z" 
                 fill="url(#goldGradient)"
               />
             </svg>
          </div>
        </div>

        {/* FACILITY HEATMAP */}
        <div className="lg:col-span-12 bg-[#111111] border border-white/5 rounded-[2rem] p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-sm font-mono text-white/40 tracking-widest mb-6 uppercase border-b border-white/5 pb-4 flex items-center gap-2">
                <Server className="w-4 h-4 text-[#00E5FF]" /> Equipment Network Status
              </h2>
              <div className="grid grid-cols-8 md:grid-cols-10 gap-3">
                {equipments.map((eq: any) => {
                  const isActive = eq.status?.toUpperCase() === "ACTIVE";
                  return (
                    <motion.div 
                      key={eq.id}
                      title={`${eq.name} (${eq.status})`}
                      animate={{ 
                        backgroundColor: isActive ? "rgba(212, 175, 55, 0.3)" : "rgba(244, 63, 94, 0.4)",
                        borderColor: isActive ? "rgba(212, 175, 55, 0.6)" : "rgba(244, 63, 94, 0.8)",
                        boxShadow: isActive ? "0 0 15px rgba(212, 175, 55, 0.2)" : "none"
                      }}
                      whileHover={{ scale: 1.2, zIndex: 10 }}
                      className="aspect-square rounded-lg border transition-all cursor-help"
                    />
                  );
                })}
                {equipments.length === 0 && Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className="aspect-square rounded-lg border border-white/5 bg-white/[0.02] opacity-20" />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-mono text-white/40 tracking-widest mb-6 uppercase border-b border-white/5 pb-4 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#00E5FF]" /> Storage Array Utilization
              </h2>
              <div className="grid grid-cols-8 md:grid-cols-12 gap-2">
                {Array.from({ length: 96 }).map((_, i) => {
                  const isOccupied = lockers.some((l: any) => l.lockerNumber === i + 101);
                  return (
                    <motion.div 
                      key={i}
                      title={isOccupied ? `Locker ${i + 101}: OCCUPIED` : `Locker ${i + 101}: AVAILABLE`}
                      animate={{ 
                        backgroundColor: isOccupied ? "#00E5FF" : "rgba(255, 255, 255, 0.05)",
                        boxShadow: isOccupied ? "0 0 15px rgba(0, 229, 255, 0.6)" : "none",
                        opacity: isOccupied ? 1 : 0.3
                      }}
                      whileHover={{ scale: 1.5, zIndex: 10 }}
                      className="aspect-square rounded-sm transition-all cursor-crosshair"
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

      </main>
    </motion.div>
  );
}
