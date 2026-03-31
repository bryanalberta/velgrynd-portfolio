"use client";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles, Code2, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12 pb-20">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[120px] -z-10"></div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* KOLOM KIRI: Teks */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-xs font-semibold mb-6 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Freelance
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[1.05] tracking-tighter"
          >
            I Build <br />
            <span className="text-transparent bg-clip-text bg-[linear-gradient(to_right,var(--neon-magenta),var(--neon-cyan),#ffffff)]">
              Digital Dreams.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-zinc-400 text-lg mb-10 max-w-lg leading-relaxed"
          >
            Halo, saya <b className="text-white">Velgrynd</b>. Frontend Developer & UI Designer yang fokus menciptakan website interaktif dengan performa tinggi.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <a href="#projects" className="px-7 py-3.5 bg-white text-zinc-950 rounded-full font-bold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]">
              Lihat Proyek <ArrowRight className="w-5 h-5" />
            </a>
            <a href="/resume.pdf" download className="px-7 py-3.5 glass-panel text-white rounded-full font-bold hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-2 active:scale-95">
              <Download className="w-5 h-5" /> Download CV
            </a>
            <a href="#contact" className="w-12 h-12 glass-panel text-white rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all active:scale-95" aria-label="Contact">
              <Mail className="w-5 h-5 ml-0" />
            </a>
          </motion.div>
        </div>

        {/* KOLOM KANAN: Gambar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end relative"
        >
          <div className="relative w-full max-w-[400px] aspect-[3.5/4.5] group">
            
            {/* Background Glow Kartu */}
            <div className="absolute -inset-1 bg-[linear-gradient(to_bottom,var(--neon-magenta),var(--neon-cyan))] rounded-[2rem] blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
            
            {/* Kartu Utama */}
            <div className="relative h-full w-full bg-slate-900 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="/images/r.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay Gradient Bawah */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(9,9,11,0.9),transparent)]"></div>

              {/* Teks/Badge di Atas Gambar */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3 mb-2">
                   <div className="p-2 bg-slate-800/80 backdrop-blur-md rounded-xl border border-white/10">
                     <Code2 className="w-5 h-5 text-fuchsia-400" />
                   </div>
                   <div className="p-2 bg-slate-800/80 backdrop-blur-md rounded-xl border border-white/10">
                     <Sparkles className="w-5 h-5 text-violet-400" />
                   </div>
                </div>
                <p className="text-white font-bold text-lg">Next.js Enthusiast</p>
                <p className="text-zinc-400 text-xs">Menciptakan UI yang Clean & Modern.</p>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-6 top-10 bg-zinc-900/90 backdrop-blur-md border border-white/10 p-3 rounded-2xl shadow-xl hidden md:block"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs font-bold text-white">10+ Projects Done</span>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
