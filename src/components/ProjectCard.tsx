"use client";

import Image from "next/image";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

type CardProps = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  cover?: { from: string; via: string; to: string };
  href?: string;
  repo?: string;
  wip?: boolean;
  featured?: boolean;
};

export default function ProjectCard(p: CardProps) {
  const router = useRouter();
  const gradient = `linear-gradient(135deg, ${p.cover?.from ?? "#22d3ee"} 0%, ${p.cover?.via ?? "#6366f1"} 50%, ${p.cover?.to ?? "#c084fc"} 100%)`;

  return (
    <div
      onClick={() => router.push(`/projects/${p.slug}`)}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 glass-panel cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)] bg-zinc-900/40"
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>

      {/* Cover Image */}
      <div className={["relative w-full overflow-hidden", p.featured ? "aspect-[21/9]" : "aspect-[16/10]"].join(" ")}>
        {p.image ? (
          <Image
            src={p.image}
            alt={p.title}
            fill
            sizes={p.featured ? "(max-width:1280px) 100vw, 66vw" : "(max-width:768px) 100vw, 50vw"}
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            priority={false}
          />
        ) : (
          <div className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity" style={{ background: gradient }} />
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent opacity-90" />
      </div>

      {/* Content Container */}
      <div className="relative p-6 md:p-8 z-10 flex flex-col h-full mt-[-4rem]">
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {p.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-white/10 bg-zinc-900/80 text-zinc-300 shadow-sm backdrop-blur-md"
            >
              {t}
            </span>
          ))}
          {p.tags.length > 3 && (
            <span className="text-xs font-semibold px-2 py-1.5 rounded-xl border border-white/10 bg-zinc-900/80 text-zinc-500 backdrop-blur-md">
              +{p.tags.length - 3}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <div className="flex items-center justify-between gap-3 mb-2">
          <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-fuchsia-400 transition-colors">{p.title}</h3>
          {p.wip && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border border-amber-500/30 text-amber-400 bg-amber-500/10 whitespace-nowrap">
              WIP
            </span>
          )}
        </div>
        <p className="text-zinc-400 leading-relaxed line-clamp-2 mb-6">{p.description}</p>

        {/* Footer Actions */}
        <div className="mt-auto border-t border-white/10 pt-6 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                onClick={(e) => e.stopPropagation()}
                className="p-2.5 rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110"
                aria-label="Source Code"
              >
                <Github size={18} />
              </a>
            )}
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-bold text-sm
                           bg-gradient-to-r from-fuchsia-600 to-cyan-600
                           shadow-[0_0_15px_rgba(217,70,239,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]
                           transition-all hover:scale-105"
              >
                <ExternalLink size={16} /> Live
              </a>
            )}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              router.push(`/projects/${p.slug}`);
            }}
            className="flex items-center gap-2 text-sm font-semibold text-zinc-300 group-hover:text-cyan-400 transition-colors"
          >
            Baca Studi Kasus <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
