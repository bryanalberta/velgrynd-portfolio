import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden mt-20 border-t border-white/5 bg-zinc-950/50 backdrop-blur-xl">
      {/* Background Ambience */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo / Copyright */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-black tracking-tighter mb-2 flex items-center justify-center md:justify-start gap-1.5 bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
            Velgrynd<span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
          </h2>
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Dibuat dengan cinta menggunakan Next.js & Tailwind.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a href="https://github.com/bryanalberta" target="_blank" rel="noopener noreferrer" 
             className="p-3 bg-zinc-900 border border-white/5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all shadow-lg hover:shadow-violet-500/20">
            <Github className="w-5 h-5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
