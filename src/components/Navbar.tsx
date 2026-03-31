"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Github, Menu, X } from "lucide-react";
import useActiveSection from "@/hooks/UseActiveSection";

const NAV = [
  { id:"about",    href:"#about",    label:"About" },
  { id:"projects", href:"#projects", label:"Projects" },
  { id:"contact",  href:"#contact",  label:"Contact" },
];

export default function Navbar(){
  const [scrolled,setScrolled] = useState(false);
  const [open,setOpen] = useState(false);
  const { activeId } = useActiveSection(NAV.map(n=>n.id));

  useEffect(()=>{
    const onScroll = ()=> setScrolled(window.scrollY>8);
    onScroll(); window.addEventListener("scroll",onScroll);
    return ()=> window.removeEventListener("scroll",onScroll);
  },[]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-3">
      <div className={[
        "flex items-center justify-between gap-3 h-14 px-3 sm:px-4 rounded-2xl transition-all backdrop-blur-md",
        scrolled ? "bg-white/10 ring-1 ring-[var(--border)] shadow-lg" : "bg-white/7.5 ring-1 ring-[var(--border)]",
        "neon-ring"
      ].join(" ")}>
        <Link href="/" className="flex items-center gap-1.5 px-2 group">
          <span className="font-black tracking-tighter text-xl bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500 group-hover:from-fuchsia-400 group-hover:to-cyan-400 transition-all duration-500">
            Velgrynd
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map(n=>{
            const active = activeId===n.id;
            return (
              <a key={n.href} href={n.href}
                 aria-current={active?"page":undefined}
                 className={[
                   "px-3 py-1.5 rounded-lg text-sm transition-all",
                   active
                     ? "text-[var(--neon-cyan)] bg-[color-mix(in_oklab,var(--neon-cyan)_18%,transparent)] shadow-[0_0_10px_color-mix(in_oklab,var(--neon-cyan)_35%,transparent)]"
                     : "text-zinc-300/90 hover:bg-white/10"
                 ].join(" ")}>
                {n.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href="https://github.com/bryanalberta" target="_blank"
             className="hidden sm:inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm
                        ring-1 ring-[var(--border)] hover:bg-white/10">
            <Github size={16}/>
            <span className="hidden lg:inline">GitHub</span>
          </a>
          <button className="md:hidden p-2 rounded-lg hover:bg-white/10"
                  onClick={()=>setOpen(v=>!v)} aria-label="Toggle menu">
            {open? <X size={18}/> : <Menu size={18}/>}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mt-2 rounded-2xl backdrop-blur-md ring-1 ring-[var(--border)] bg-white/12 shadow-xl">
          <div className="flex flex-col p-2">
            {NAV.map(n=>{
              const active = activeId===n.id;
              return (
                <a key={n.href} href={n.href}
                   className={[
                     "px-3 py-2 rounded-lg text-sm",
                     active
                       ? "text-[var(--neon-cyan)] bg-[color-mix(in_oklab,var(--neon-cyan)_16%,transparent)]"
                       : "hover:bg-white/10"
                   ].join(" ")}>
                  {n.label}
                </a>
              );
            })}
            <a href="https://github.com/bryanalberta" target="_blank" className="px-3 py-2 rounded-lg text-sm hover:bg-white/10">
              GitHub
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
