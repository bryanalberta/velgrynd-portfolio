import { notFound } from "next/navigation";
import type { Metadata } from "next";
import LogoMarquee from "@/components/LogoMarquee";
import { ExternalLink, Github } from "lucide-react";
import BackButton from "@/components/BackButton";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { featuredProjects } from "@/data/projects";

type Params = Promise<{ id: string }>;

type ProjectRow = {
  title: string;
  description: string;
  tech?: string | null;
  repo?: string | null;
  link?: string | null;
  image_url?: string | null;
};

// Proyek statis (src/data/projects.ts) dulu, lalu fallback ke tabel Supabase
async function loadProject(id: string): Promise<ProjectRow | null> {
  const local = featuredProjects.find((p) => p.slug === id);
  if (local) {
    return {
      title: local.title,
      description: local.description,
      tech: local.tags.join(", "),
      repo: local.repo,
      link: local.href,
      image_url: local.image,
    };
  }
  const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();
  return error || !data ? null : data;
}

export async function generateStaticParams() {
  const local = featuredProjects.map((p) => ({ id: p.slug }));
  const { data } = await supabase.from("projects").select("id");
  return [...local, ...(data ?? []).map((p) => ({ id: p.id.toString() }))];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const data = await loadProject((await params).id);
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const p = await loadProject((await params).id);

  if (!p) return notFound();

  const tags = p.tech ? p.tech.split(",").map((t: string) => t.trim()) : [];

  return (
    <div className="py-12 md:py-20 relative overflow-hidden text-zinc-200 min-h-screen">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-[50vh] bg-[linear-gradient(to_bottom,rgba(139,92,246,0.1),transparent)] -z-10"></div>
      <div className="absolute top-20 left-[-10%] w-[400px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[150px] -z-10" />

      <div className="mb-12">
        <BackButton />
      </div>

      <div className="rounded-3xl glass-panel p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
        <div className="absolute inset-x-0 -bottom-32 h-64 bg-violet-600/20 blur-[100px] -z-10"></div>
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <p className="text-xs uppercase font-bold tracking-[0.2em] text-fuchsia-400 mb-2">Case Study</p>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">{p.title}</h1>
            <p className="mt-6 text-zinc-400 text-lg leading-relaxed">{p.description}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              {p.repo ? (
                <a href={p.repo} target="_blank" className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 border border-white/10 hover:bg-white/10 transition-colors font-semibold shadow-lg">
                  <Github size={18} /> Source Code
                </a>
              ) : (
                <span className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900/50 border border-white/5 opacity-50 cursor-not-allowed font-semibold">
                  <Github size={18} /> Source Code
                </span>
              )}
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold
                  bg-[linear-gradient(135deg,var(--neon-magenta)_0%,var(--btn)_50%,var(--neon-cyan)_100%)]
                  shadow-[0_0_20px_color-mix(in_oklab,var(--neon-magenta)_30%,transparent)]
                  hover:shadow-[0_0_30px_color-mix(in_oklab,var(--neon-cyan)_40%,transparent)] transition-all"
                >
                  <ExternalLink size={18} /> Live Website
                </a>
              ) : (
                <span className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900/50 border border-white/5 opacity-50 cursor-not-allowed font-semibold">
                  <ExternalLink size={18} /> Live Website
                </span>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-2">
              <span className="text-zinc-500 text-sm font-semibold w-full block mb-2">Technologies Used:</span>
              {tags.map((t: string) => (
                <span key={t} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-zinc-800 border border-white/10 text-zinc-300">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl ring-1 ring-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {p.image_url ? (
              <Image
                src={p.image_url}
                alt={p.title}
                width={1200}
                height={750}
                className="object-cover w-full h-auto aspect-[16/10] hover:scale-105 transition-transform duration-700"
                priority
              />
            ) : (
              <div
                className="aspect-[16/10] w-full"
                style={{
                  background: `linear-gradient(135deg, #22d3ee 0%, #6366f1 50%, #c084fc 100%)`,
                }}
              />
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
