import { ShieldCheck, Zap, Rocket } from "lucide-react";

export default function TrustBar() {
  return (
    <div className="relative mt-8 mb-4 max-w-4xl mx-auto">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-xl opacity-50 rounded-full"></div>
      
      {/* Main Glass Panel */}
      <div className="relative rounded-2xl md:rounded-full px-6 py-4 glass-panel border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
        <div className="flex flex-col md:flex-row items-center justify-around gap-6">
          
          <div className="flex items-center gap-3">
            <div className="flex justify-center items-center w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Rocket className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-semibold text-white leading-tight">Fast</p>
              <p className="text-xs text-zinc-400">Optimized Performance</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10"></div>

          <div className="flex items-center gap-3">
            <div className="flex justify-center items-center w-10 h-10 rounded-full bg-violet-500/10 border border-violet-500/20">
              <ShieldCheck className="w-5 h-5 text-violet-400" />
            </div>
            <div>
              <p className="font-semibold text-white leading-tight">Secure</p>
              <p className="text-xs text-zinc-400">Safe & Reliable</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10"></div>

          <div className="flex items-center gap-3">
            <div className="flex justify-center items-center w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20">
              <Zap className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="font-semibold text-white leading-tight">Performance</p>
              <p className="text-xs text-zinc-400">Lightning Fast Loading</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
