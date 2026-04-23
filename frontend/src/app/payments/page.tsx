"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Trash2, Edit2, Plus, Users, Activity } from "lucide-react";

export default function Members() {
  const [members, setMembers] = useState<any[]>([]);
  const [trainers, setTrainers] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "", age: "", gender: "Male", phone: "", trainerId: "", planId: ""
  });

  const loadData = async () => {
    try {
      const [mRes, tRes, pRes] = await Promise.all([
        api.get('/members'),
        api.get('/trainers'),
        api.get('/plans')
      ]);
      setMembers(mRes.data);
      setTrainers(tRes.data);
      setPlans(pRes.data);
      if(tRes.data.length > 0 && pRes.data.length > 0) {
        setFormData(f => ({ ...f, trainerId: tRes.data[0].id, planId: pRes.data[0].id }));
      }
    } catch (error) {
      console.error("Network Error: Could not connect to backend.", error);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/members/${editId}`, { 
          age: Number(formData.age), 
          gender: formData.gender, 
          phone: formData.phone 
        });
      } else {
        // Ensure all numeric IDs are sent as numbers to the backend
        await api.post('/members', {
          ...formData,
          age: Number(formData.age),
          trainerId: Number(formData.trainerId),
          planId: Number(formData.planId)
        });
      }
      setFormData({ name: "", age: "", gender: "Male", phone: "", trainerId: trainers[0]?.id || "", planId: plans[0]?.id || "" });
      setIsAdding(false);
      setEditId(null);
      loadData();
    } catch (err: any) {
      console.error("CRUD Error:", err.response?.data || err.message);
      alert(`Operation Failed: ${err.response?.data?.error || "Check backend connection"}`);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this member?")) {
      try {
        await api.delete(`/members/${id}`);
        loadData();
      } catch (err: any) {
        console.error("Delete Error:", err.response?.data || err.message);
        alert(`Delete Failed: ${err.response?.data?.error || "Check relations"}`);
      }
    }
  };

  const startEdit = (m: any) => {
    setEditId(m.id);
    setFormData({ name: m.name, age: m.age, gender: m.gender, phone: m.phone, trainerId: m.trainerId, planId: m.planId });
    setIsAdding(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700 bg-[#0D0D0D] p-8 rounded-[2rem] border border-white/5 min-h-screen text-white">
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-light tracking-[0.2em] uppercase flex items-center gap-3">
            <Users className="w-8 h-8 text-[#D4AF37]" strokeWidth={1} /> 
            Member <span className="font-bold text-[#D4AF37]">Roster</span>
          </h1>
          <p className="text-[10px] font-mono text-white/40 tracking-[0.3em] uppercase mt-2">Active Population: {members.length} Identities Verified</p>
        </div>
        <button 
          onClick={() => { setIsAdding(!isAdding); setEditId(null); }} 
          className="bg-[#D4AF37] hover:bg-[#B8962E] text-black px-6 py-3 rounded-xl flex items-center gap-2 transition-all font-bold shadow-lg shadow-[#D4AF37]/10 active:scale-95">
          <Plus className="w-5 h-5" /> {isAdding ? 'CANCEL ACTION' : 'ADD NEW IDENTITY'}
        </button>
      </div>

      {isAdding && (
        <div className="bg-[#111111] border border-[#D4AF37]/30 p-8 rounded-[2rem] animate-in slide-in-from-top-10 duration-500 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
          <h2 className="text-[11px] font-mono text-[#D4AF37] tracking-[0.5em] mb-8 uppercase flex items-center gap-2">
            <Activity className="w-4 h-4" /> {editId ? 'Modify Encryption Parameters' : 'Protocol: New Identity Enrollment'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Full Name</label>
              <input required disabled={!!editId} type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-all text-white disabled:opacity-50" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Biological Age</label>
              <input required type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-all text-white" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Gender Identification</label>
              <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-all text-white appearance-none">
                <option className="bg-[#111111]">Male</option>
                <option className="bg-[#111111]">Female</option>
                <option className="bg-[#111111]">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Communication Channel</label>
              <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-all text-white" />
            </div>
            {!editId && (
              <>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Assigned Asset (Trainer)</label>
                  <select required value={formData.trainerId} onChange={e => setFormData({...formData, trainerId: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-all text-white appearance-none">
                    {trainers.map(t => <option key={t.id} value={t.id} className="bg-[#111111]">{t.name} [{t.specialization.toUpperCase()}]</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Access Tier (Plan)</label>
                  <select required value={formData.planId} onChange={e => setFormData({...formData, planId: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-all text-white appearance-none">
                    {plans.map(p => <option key={p.id} value={p.id} className="bg-[#111111]">{p.name.toUpperCase()} TIER</option>)}
                  </select>
                </div>
              </>
            )}
            <div className="md:col-span-2 flex justify-end mt-4">
              <button type="submit" className="bg-[#D4AF37] hover:bg-[#B8962E] text-black px-10 py-4 rounded-xl font-bold transition-all transform hover:scale-[1.05] active:scale-95">
                {editId ? 'CONFIRM DEPLOYMENT' : 'INITIALIZE ROSTER ENTRY'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-[#111111] border border-white/5 rounded-[2rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] text-white/30 text-[10px] font-mono uppercase tracking-[0.3em]">
                <th className="p-6 font-semibold">IDENTITY</th>
                <th className="p-6 font-semibold">METRICS</th>
                <th className="p-6 font-semibold">COMM CHANNEL</th>
                <th className="p-6 font-semibold">ASSET/TIER</th>
                <th className="p-6 font-semibold text-right">OPERATIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {members.map(m => (
                <tr key={m.id} className="hover:bg-white/[0.03] transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-white/10 flex items-center justify-center text-[#D4AF37] font-mono text-xs">
                          {m.name.substring(0,1)}{m.name.split(' ')[1]?.substring(0,1) || ''}
                        </div>
                        <span className="font-light text-white/90 group-hover:text-white transition-colors">{m.name}</span>
                    </div>
                  </td>
                  <td className="p-6 text-white/50 text-sm font-light">{m.age}Y ΓÇó {m.gender.toUpperCase()}</td>
                  <td className="p-6 text-[#D4AF37] font-mono text-xs tracking-tighter">{m.phone}</td>
                  <td className="p-6">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-mono text-emerald-400">TRAINER: {m.trainer.name.toUpperCase()}</span>
                      <span className="text-[10px] font-mono text-white/30">TIER: {m.plan.name.toUpperCase()}</span>
                    </div>
                  </td>
                  <td className="p-6 flex justify-end gap-4">
                    <button onClick={() => startEdit(m)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-white hover:bg-[#D4AF37]/20 transition-all">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(m.id)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {members.length === 0 && (
                <tr><td colSpan={5} className="p-20 text-center text-white/10 font-mono tracking-[1em] text-xs">ROSTER EMPTY</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
