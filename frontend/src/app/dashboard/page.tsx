"use client";

import React from "react";
import { User, Dumbbell, Shield, Lock, Utensils, Calendar } from "lucide-react";

interface MemberProfileProps {
  member: {
    name: string;
    joinDate: string;
    tier: string;
  };
  trainer: {
    name: string;
    specialization: string;
  };
  locker: {
    number: number | string;
    status: string;
  };
  dietPlan: {
    calories: number;
    type: string;
  };
}

export const MemberProfileCard: React.FC<MemberProfileProps> = ({
  member,
  trainer,
  locker,
  dietPlan,
}) => {
  return (
    <div className="relative group overflow-hidden rounded-3xl p-[1px] max-w-sm w-full mx-auto font-sans transition-all duration-500 hover:scale-[1.02]">
      {/* Animated Gradient Border */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-900 to-slate-900 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Glassmorphism Inner Card */}
      <div className="relative h-full w-full bg-slate-950/80 backdrop-blur-xl rounded-3xl p-6 flex flex-col gap-6 shadow-2xl overflow-hidden border border-white/5">
        
        {/* Glow Effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl opacity-50 group-hover:bg-emerald-400/30 transition-all duration-700" />

        {/* Header Section */}
        <div className="flex items-center gap-4 z-10">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <User className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            {/* Online Status Dot */}
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-slate-900 rounded-full" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{member.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider border border-emerald-500/20">
                {member.tier}
              </span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 z-10 w-full mt-2">
          
          {/* Trainer Card */}
          <div className="flex flex-col bg-white/[0.03] p-4 rounded-2xl border border-white/5 hover:bg-white/[0.06] transition-colors">
            <div className="flex items-center gap-2 mb-2 text-slate-400">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium uppercase tracking-wider">Coach</span>
            </div>
            <p className="text-white font-semibold">{trainer.name}</p>
            <p className="text-xs text-slate-500 mt-1">{trainer.specialization}</p>
          </div>

          {/* Diet Card */}
          <div className="flex flex-col bg-white/[0.03] p-4 rounded-2xl border border-white/5 hover:bg-white/[0.06] transition-colors">
            <div className="flex items-center gap-2 mb-2 text-slate-400">
              <Utensils className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium uppercase tracking-wider">Nutrition</span>
            </div>
            <p className="text-white font-semibold">{dietPlan.calories} kcal</p>
            <p className="text-xs text-slate-500 mt-1 capitalize">{dietPlan.type}</p>
          </div>

          {/* Locker Card */}
          <div className="flex flex-col bg-white/[0.03] p-4 rounded-2xl border border-white/5 hover:bg-white/[0.06] transition-colors">
            <div className="flex items-center gap-2 mb-2 text-slate-400">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium uppercase tracking-wider">Locker</span>
            </div>
            <p className="text-white font-semibold">#{locker.number}</p>
            <p className="text-xs flex items-center gap-1 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-emerald-400/80">{locker.status}</span>
            </p>
          </div>

          {/* Activity Goal */}
          <div className="flex flex-col bg-white/[0.03] p-4 rounded-2xl border border-white/5 hover:bg-white/[0.06] transition-colors">
            <div className="flex items-center gap-2 mb-2 text-slate-400">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium uppercase tracking-wider">Joined</span>
            </div>
            <p className="text-white font-semibold">{member.joinDate}</p>
            <p className="text-xs text-slate-500 mt-1">Founding Member</p>
          </div>

        </div>

      </div>
    </div>
  );
};
