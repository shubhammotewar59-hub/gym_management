"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { CalendarCheck, CheckCircle2, Activity } from "lucide-react";

export default function Attendance() {
  const [logs, setLogs] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [memberId, setMemberId] = useState("");

  const loadData = async () => {
    const [lRes, mRes] = await Promise.all([
      api.get('/attendance'),
      api.get('/members')
    ]);
    setLogs(lRes.data);
    setMembers(mRes.data);
    if(mRes.data.length > 0) {
      setMemberId(mRes.data[0].id);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!memberId) return;
    await api.post('/attendance', { memberId });
    loadData();
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700 bg-[#0D0D0D] p-8 rounded-[2rem] border border-white/5 min-h-screen text-white">
        <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-8">
          <h1 className="text-3xl font-light tracking-[0.2em] uppercase flex items-center gap-3">
            <CalendarCheck className="w-8 h-8 text-[#D4AF37]" strokeWidth={1} /> 
            Access <span className="font-bold text-[#D4AF37]">Telemetry</span>
          </h1>
          <div className="text-[10px] font-mono text-emerald-400 tracking-[0.3em] uppercase">Security Level: High Priority</div>
        </div>

        <div className="max-w-4xl mx-auto bg-[#111111] border border-[#D4AF37]/30 p-10 rounded-[2rem] mb-12 relative overflow-hidden group shadow-2xl shadow-black">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
          <h2 className="text-[11px] font-mono text-[#D4AF37] tracking-[0.6em] mb-8 uppercase text-center flex justify-center items-center gap-3">
            <Activity className="w-4 h-4" /> AUTHORIZE HANDSHAKE
          </h2>
          <form onSubmit={handleCheckIn} className="flex flex-col sm:flex-row gap-6 items-end relative z-10">
            <div className="flex-1 w-full space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1">Select Identity</label>
              <select required value={memberId} onChange={e => setMemberId(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg outline-none focus:border-[#D4AF37]/50 transition-all text-white appearance-none">
                {members.map(m => <option key={m.id} value={m.id} className="bg-[#111111]">{m.name}</option>)}
              </select>
            </div>
            <button type="submit" className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#B8962E] text-black px-12 py-4 rounded-xl font-bold transition-all transform hover:scale-[1.05] active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-[#D4AF37]/10">
              <CheckCircle2 className="w-5 h-5" /> EXECUTE CHECK-IN
            </button>
          </form>
        </div>

        <div className="bg-[#111111] border border-white/5 rounded-[2rem] overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-white/[0.02]">
            <h2 className="text-[10px] font-mono text-white/30 tracking-[0.4em] uppercase">Handshake Logs (Live)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.01] text-white/20 text-[10px] font-mono uppercase tracking-widest">
                  <th className="p-6 font-semibold border-b border-white/5">IDENTITY</th>
                  <th className="p-6 font-semibold border-b border-white/5">ASSIGNED ASSET</th>
                  <th className="p-6 font-semibold border-b border-white/5 text-right">TIMESTAMP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {logs.map(log => (
                  <tr key={log.id} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-white/10 flex items-center justify-center text-[#D4AF37] font-mono text-xs">
                          {log.member.name.substring(0,2).toUpperCase()}
                        </div>
                        <span className="font-light tracking-wide text-white/80 group-hover:text-white transition-colors">{log.member.name}</span>
                      </div>
                    </td>
                    <td className="p-6">
                        <span className="text-[10px] font-mono border border-white/10 px-3 py-1 rounded bg-white/[0.02] text-white/40 group-hover:text-[#D4AF37] group-hover:border-[#D4AF37]/30 transition-all">
                          {log.member.trainer ? log.member.trainer.name.toUpperCase() : 'NO ASSET ASSIGNED'}
                        </span>
                    </td>
                    <td className="p-6 text-right">
                      <span className="text-[11px] font-mono text-white/20 group-hover:text-white/50 transition-colors">
                        {new Date(log.checkInTime).toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
                {logs.length === 0 && (
                  <tr><td colSpan={3} className="p-20 text-center text-white/10 font-mono tracking-[1em] text-xs">NO TELEMETRY RECORDED</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  );
}
