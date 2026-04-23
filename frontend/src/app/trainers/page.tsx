"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { ClipboardList, Plus } from "lucide-react";

export default function TrainersPlans() {
  const [trainers, setTrainers] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);

  const [tForm, setTForm] = useState({ name: "", specialization: "" });
  const [pForm, setPForm] = useState({ name: "", duration: "", price: "" });

  const loadData = async () => {
    api.get('/trainers').then(res => setTrainers(res.data));
    api.get('/plans').then(res => setPlans(res.data));
  };

  useEffect(() => { loadData(); }, []);

  const addTrainer = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/trainers', tForm);
    setTForm({ name: "", specialization: "" });
    loadData();
  };

  const addPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/plans', pForm);
    setPForm({ name: "", duration: "", price: "" });
    loadData();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 bg-[#0D0D0D] p-8 rounded-[2rem] border border-white/5 min-h-screen text-white">
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <h1 className="text-3xl font-light tracking-[0.2em] uppercase flex items-center gap-3">
          <ClipboardList className="w-8 h-8 text-[#D4AF37]" strokeWidth={1} /> 
          Asset <span className="font-bold text-[#D4AF37]">Management</span>
        </h1>
        <div className="text-[10px] font-mono text-white/40 tracking-[0.3em] uppercase">Security Level: Level 4 Administrator</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trainers Section */}
        <div className="space-y-6">
          <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl group-hover:bg-[#D4AF37]/10 transition-all" />
            <h2 className="text-sm font-mono text-[#D4AF37] tracking-widest mb-6 flex items-center gap-2">
              <Plus className="w-4 h-4" /> RECRUIT TRAINER
            </h2>
            <form onSubmit={addTrainer} className="space-y-4 relative z-10">
              <input required type="text" placeholder="Full Name" value={tForm.name} onChange={e => setTForm({...tForm, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-colors placeholder:text-white/20" />
              <input required type="text" placeholder="Intelligence/Specialization" value={tForm.specialization} onChange={e => setTForm({...tForm, specialization: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-colors placeholder:text-white/20" />
              <button type="submit" className="w-full bg-[#D4AF37] hover:bg-[#B8962E] text-black py-3 rounded-xl font-bold transition-all transform hover:scale-[1.02] active:scale-95">
                EXECUTE ENROLLMENT
              </button>
            </form>
          </div>

          <div className="bg-[#111111] border border-white/5 rounded-3xl overflow-hidden">
            <h2 className="text-[10px] font-mono text-white/30 tracking-[0.4em] p-6 border-b border-white/5 uppercase bg-white/[0.02]">Active Personnel</h2>
            <ul className="divide-y divide-white/5">
              {trainers.map(t => (
                <li key={t.id} className="p-4 px-6 flex justify-between items-center hover:bg-white/[0.03] transition-colors group">
                  <span className="font-light tracking-wide text-white/80 group-hover:text-white">{t.name}</span>
                  <span className="text-[10px] font-mono border border-[#D4AF37]/20 text-[#D4AF37] px-3 py-1 rounded bg-[#D4AF37]/5 uppercase">{t.specialization}</span>
                </li>
              ))}
              {trainers.length === 0 && <li className="p-10 text-white/20 text-center text-xs font-mono tracking-widest">NO ASSETS REGISTERED</li>}
            </ul>
          </div>
        </div>

        {/* Plans Section */}
        <div className="space-y-6">
          <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all" />
            <h2 className="text-sm font-mono text-emerald-400 tracking-widest mb-6 flex items-center gap-2">
              <Plus className="w-4 h-4" /> CONFIGURE PLAN
            </h2>
            <form onSubmit={addPlan} className="space-y-4 relative z-10">
              <input required type="text" placeholder="Plan Tier Designation" value={pForm.name} onChange={e => setPForm({...pForm, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-emerald-500/50 transition-colors placeholder:text-white/20" />
              <div className="grid grid-cols-2 gap-4">
                <input required type="number" placeholder="Cycle (Months)" value={pForm.duration} onChange={e => setPForm({...pForm, duration: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-emerald-500/50 transition-colors placeholder:text-white/20" />
                <input required type="number" placeholder="Premium (Γé╣)" value={pForm.price} onChange={e => setPForm({...pForm, price: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-emerald-500/50 transition-colors placeholder:text-white/20 font-bold text-emerald-400" />
              </div>
              <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-black py-3 rounded-xl font-bold transition-all transform hover:scale-[1.02] active:scale-95">
                AUTHORIZE TIER
              </button>
            </form>
          </div>

          <div className="bg-[#111111] border border-white/5 rounded-3xl overflow-hidden">
            <h2 className="text-[10px] font-mono text-white/30 tracking-[0.4em] p-6 border-b border-white/5 uppercase bg-white/[0.02]">Market Offerings</h2>
            <div className="p-4 space-y-3">
              {plans.map(p => (
                <div key={p.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex justify-between items-center hover:bg-white/[0.04] transition-all group">
                  <div className="flex flex-col">
                    <span className="font-bold text-white/90 group-hover:text-white tracking-wide">{p.name.toUpperCase()} TIER</span>
                    <span className="text-[10px] font-mono text-white/40">{p.duration} MONTH CYCLE</span>
                  </div>
                  <span className="text-xl font-light text-emerald-400">Γé╣{(p.price/1000).toFixed(1)}K</span>
                </div>
              ))}
              {plans.length === 0 && <div className="p-10 text-white/20 text-center text-xs font-mono tracking-widest">ECONOMY OFFLINE</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
