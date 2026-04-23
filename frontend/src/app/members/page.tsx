"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Wallet, Plus, CreditCard } from "lucide-react";

export default function Payments() {
  const [payments, setPayments] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [form, setForm] = useState({ memberId: "", amount: "" });

  const loadData = async () => {
    const [pRes, mRes] = await Promise.all([
      api.get('/payments'),
      api.get('/members')
    ]);
    setPayments(pRes.data);
    setMembers(mRes.data);
    if(mRes.data.length > 0) {
      setForm(f => ({ ...f, memberId: mRes.data[0].id }));
    }
  };

  useEffect(() => { loadData(); }, []);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/payments', form);
    setForm({ ...form, amount: "" });
    loadData();
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700 bg-[#0D0D0D] p-8 rounded-[2rem] border border-white/5 min-h-screen text-white">
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <h1 className="text-3xl font-light tracking-[0.2em] uppercase flex items-center gap-3">
          <Wallet className="w-8 h-8 text-[#D4AF37]" strokeWidth={1} /> 
          Revenue <span className="font-bold text-[#D4AF37]">Intelligence</span>
        </h1>
        <div className="text-[10px] font-mono text-emerald-400 tracking-[0.3em] uppercase">Status: Transactions Synchronized</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-[#111111] border border-white/5 rounded-3xl p-6 h-fit relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all" />
          <h2 className="text-sm font-mono text-[#D4AF37] tracking-widest mb-6 flex items-center gap-2">
            <CreditCard className="w-5 h-5" /> RECORD TRANSACTION
          </h2>
          <form onSubmit={handlePayment} className="space-y-6 relative z-10">
            <div>
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 mb-2 block">Source (Member)</label>
              <select required value={form.memberId} onChange={e => setForm({...form, memberId: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-[#D4AF37]/50 transition-all text-white appearance-none">
                {members.map(m => <option key={m.id} value={m.id} className="bg-[#111111]">{m.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 mb-2 block">Volume (Γé╣)</label>
              <input required type="number" placeholder="Enter amount..." value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-emerald-500/50 transition-all text-2xl font-bold text-emerald-400 placeholder:text-white/10" />
            </div>
            <button type="submit" className="w-full bg-[#D4AF37] hover:bg-[#B8962E] text-black py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#D4AF37]/10">
              EXECUTE TRANSFER
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-[#111111] border border-white/5 rounded-[2rem] overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
            <h2 className="text-[10px] font-mono text-white/30 tracking-[0.4em] uppercase">Ledger History</h2>
            <span className="text-[10px] font-mono text-emerald-400">{payments.length} SUCCESSFUL HANDSHAKES</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.01] text-white/20 text-[10px] font-mono uppercase tracking-widest">
                  <th className="p-6 font-semibold border-b border-white/5">ENTITY</th>
                  <th className="p-6 font-semibold border-b border-white/5">VOLUME</th>
                  <th className="p-6 font-semibold border-b border-white/5 text-right">TIMESTAMP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {payments.map(p => (
                  <tr key={p.id} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-light tracking-wide text-white/80 group-hover:text-white">{p.member.name}</span>
                      </div>
                    </td>
                    <td className="p-6 font-bold text-emerald-400 tracking-tight">Γé╣{p.amount.toLocaleString()}</td>
                    <td className="p-6 text-white/20 text-xs font-mono text-right">{new Date(p.paymentDate).toLocaleString()}</td>
                  </tr>
                ))}
                {payments.length === 0 && (
                  <tr><td colSpan={3} className="p-20 text-center text-white/10 font-mono tracking-[1em] text-xs">NO FINANCIAL DATA</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
