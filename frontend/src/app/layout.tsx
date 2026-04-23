import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Activity, Users, ClipboardList, Wallet, Dumbbell, CalendarCheck } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gym Flow - Membership Management",
  description: "Modern gym membership and attendance management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[#0D0D0D] text-white selection:bg-[#D4AF37]/30`}>
        <div className="flex h-screen overflow-hidden">
          {/* Executive Sidebar */}
          <aside className="w-72 bg-[#111111] border-r border-white/5 flex flex-col flex-shrink-0 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50" />
            
            <div className="p-8">
              <Link href="/" className="flex flex-col gap-1 group">
                <div className="flex items-center gap-3">
                  <Dumbbell className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition-transform duration-500" strokeWidth={1} />
                  <span className="text-2xl font-light tracking-[0.2em] uppercase">Skyva <span className="font-bold text-[#D4AF37]">Core</span></span>
                </div>
                <span className="text-[10px] font-mono text-white/20 tracking-[0.4em] mt-2 group-hover:text-white/40 transition-colors">OS VERSION 4.2.0-STABLE</span>
              </Link>
            </div>
            
            <nav className="mt-8 px-6 space-y-4 flex-1">
              {[
                { href: "/", label: "Dashboard", Icon: Activity },
                { href: "/members", label: "Roster", Icon: Users },
                { href: "/trainers-plans", label: "Assets", Icon: ClipboardList },
                { href: "/payments", label: "Revenue", Icon: Wallet },
                { href: "/attendance", label: "Telemetry", Icon: CalendarCheck }
              ].map(({ href, label, Icon }) => (
                <Link key={href} href={href} className="flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-white/[0.03] border border-transparent hover:border-white/5 transition-all group">
                  <Icon className="w-5 h-5 text-white/30 group-hover:text-[#D4AF37] transition-colors" strokeWidth={1.5} />
                  <span className="text-sm font-light tracking-widest text-white/60 group-hover:text-white uppercase transition-colors">{label}</span>
                </Link>
              ))}
            </nav>
            
            <div className="p-8 border-t border-white/5">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[10px] text-[#D4AF37] font-bold">SA</div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white/80">S. Admin</span>
                  <span className="text-[9px] font-mono text-white/30 truncate">SYSTEM_ROOT_ACCCESS</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Visual Stream */}
          <main className="flex-1 overflow-y-auto bg-[#0D0D0D] relative">
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#D4AF37]/5 to-transparent pointer-events-none" />
            <div className="max-w-7xl mx-auto relative z-10">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
