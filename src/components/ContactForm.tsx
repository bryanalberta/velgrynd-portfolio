"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { User, Mail, MessageSquare, Send } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle"|"loading"|"ok"|"error">("idle");
  const [msg, setMsg] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading"); setMsg("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      subject: String(fd.get("subject") || "Tanpa Subjek"),
      message: String(fd.get("message") || ""),
      company: String(fd.get("company") || ""),
    };

    if (payload.company) { setStatus("ok"); setMsg("Terkirim."); (e.currentTarget as HTMLFormElement).reset(); return; }

    try {
      const { error } = await supabase.from("messages").insert([
        {
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
        }
      ]);

      if (error) throw new Error(error.message);
      
      setStatus("ok"); setMsg("Terkirim! Pesan Anda sudah masuk ke database utama.");
      (e.currentTarget as HTMLFormElement).reset();
    } catch {
      setStatus("error"); setMsg("Gagal mengirim. Coba lagi ya.");
    }
  }

  const baseInputClass = "w-full pl-12 pr-4 py-3 bg-zinc-900/50 border border-white/10 rounded-xl text-zinc-100 placeholder:text-zinc-500 focus:bg-zinc-900/80 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 hover:border-white/20 outline-none transition-all";

  return (
    <div className="relative group">
      {/* Glow Effect di sekeliling form */}
      <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
      
      <form onSubmit={onSubmit} className="relative rounded-3xl p-8 backdrop-blur-xl bg-zinc-950/80 border border-white/10 grid gap-6 shadow-2xl">
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative">
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-zinc-400 pl-1">Nama Lengkap</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input name="name" required placeholder="John Doe" className={baseInputClass} />
            </div>
          </div>
          
          <div className="relative">
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-zinc-400 pl-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input type="email" name="email" required placeholder="john@example.com" className={baseInputClass} />
            </div>
          </div>
        </div>

        <div className="relative">
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-zinc-400 pl-1">Subjek Pembicaraan</label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input name="subject" required placeholder="Tawaran Freelance / Proyek Baru" className={baseInputClass} />
          </div>
        </div>

        <div className="relative hidden">
          {/* Honeypot */}
          <input name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="relative">
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-zinc-400 pl-1">Pesan Anda</label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-zinc-500" />
            <textarea name="message" rows={5} required placeholder="Ceritakan bagaimana saya bisa membantu project Anda..." 
                      className="w-full pl-12 pr-4 py-3 bg-zinc-900/50 border border-white/10 rounded-xl text-zinc-100 placeholder:text-zinc-500 focus:bg-zinc-900/80 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 hover:border-white/20 outline-none transition-all resize-none" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
          <button
            disabled={status === "loading"}
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-white font-bold disabled:opacity-60 overflow-hidden w-full sm:w-auto"
          >
            {/* Konfigurasi Glow Spesial pada Tombol */}
            <span className="absolute inset-0 w-full h-full bg-[linear-gradient(135deg,var(--neon-magenta)_0%,var(--btn)_50%,var(--neon-cyan)_100%)] group-hover:blur-[2px] transition-all duration-300"></span>
            <span className="absolute inset-0 w-full h-full bg-[linear-gradient(135deg,var(--neon-magenta)_0%,var(--neon-cyan)_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            
            <span className="relative flex items-center gap-2">
              {status === "loading" ? "Mengirim ke Database…" : "Kirim Pesan"}
              {status !== "loading" && <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
            </span>
          </button>

          {msg && (
            <p className={`text-sm font-medium px-4 py-2 rounded-lg ${status === 'ok' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
              {msg}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
