import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ProjectsGrid from "@/components/ProjectGrid";
import ContactForm from "@/components/ContactForm";
import { supabase } from "@/lib/supabaseClient";
import { featuredProjects } from "@/data/projects";
import { Code2, MonitorPlay, Sparkles } from "lucide-react";

export const metadata = { title: "Home", description: "Portfolio Velgrynd" };

// Fetch data from Supabase directly
async function getSupabaseProjects() {
  const { data } = await supabase.from("projects").select("*").order("id", { ascending: true });
  return (data || []).map((p) => ({
    slug: p.id.toString(), // ID 1 or 2 as the slug
    title: p.title,
    description: p.description,
    image: p.image_url,
    tags: p.tech ? p.tech.split(",").map((t: string) => t.trim()) : [],
    href: p.link,
    repo: p.repo,
  }));
}

export default async function Page() {
  const dbProjects = [...featuredProjects, ...(await getSupabaseProjects())];

  return (
    <>
      <Hero />
      
      {/* =====================
          ABOUT BENTO GRID
          ===================== */}
      <Section id="about" title="About Me" subtitle="Frontend Developer based in Indonesia">
        <div className="grid md:grid-cols-12 gap-6 relative">
          
          {/* Main Bio Container */}
          <div className="md:col-span-8 glass-panel p-8 md:p-10 rounded-[2rem] border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-[100px] group-hover:bg-violet-500/20 transition-all duration-700"></div>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/5 rounded-2xl ring-1 ring-white/10 backdrop-blur-md">
                <Sparkles className="w-6 h-6 text-fuchsia-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Siapa Saya?</h3>
            </div>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Saya adalah seorang <strong className="text-white">Frontend Developer</strong> yang memiliki spesialisasi dalam merancang dan mengembangkan antarmuka website.
              Fokus utama saya adalah menciptakan desain <i>pixel-perfect</i> yang modern, memprioritaskan User Experience (UX), serta memastikan aplikasi berjalan mulus dan sangat cepat. Cukup berikan desainnya, saya akan mengubahnya menjadi baris kode yang elegan.
            </p>
          </div>

          {/* Core Focus Container */}
          <div className="md:col-span-4 glass-panel p-8 md:p-10 rounded-[2rem] border border-white/10 relative overflow-hidden group flex flex-col justify-center">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/10 blur-[80px] group-hover:bg-emerald-500/20 transition-all duration-700"></div>
            <div className="p-3 bg-white/5 w-fit rounded-2xl ring-1 ring-white/10 backdrop-blur-md mb-6">
              <MonitorPlay className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Fokus Utama</h3>
            <ul className="text-zinc-400 space-y-2 mt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full"></span> Web Aplikasi Modern
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span> E-Commerce & Top Up
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span> Interaktif & Animasi Halus
              </li>
            </ul>
          </div>

          {/* Tech Stack Container */}
          <div className="md:col-span-12 glass-panel p-8 rounded-[2rem] border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-x-0 top-0 h-32 bg-cyan-500/5 blur-[120px]"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-2xl ring-1 ring-white/10 backdrop-blur-md">
                  <Code2 className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Tech Stack</h3>
                  <p className="text-sm text-zinc-400">Teknologi yang saya gunakan sehari-hari</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {["Next.js", "React", "Tailwind CSS", "Framer Motion", "Supabase", "Node.js"].map((tech) => (
                  <span key={tech} className="px-4 py-2 bg-zinc-900/80 border border-white/10 text-white text-sm font-semibold rounded-xl shadow-lg hover:bg-white/10 transition-colors">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </Section>

      {/* =====================
          PROJECTS GALLERY
          ===================== */}
      <Section id="projects" title="Completed Projects" subtitle="Aplikasi asli yang telah saya buat dan selesaikan">
        <ProjectsGrid projects={dbProjects} />
      </Section>

      {/* =====================
          CONTACT FORM
          ===================== */}
      <Section id="contact" title="Get in Touch" subtitle="Mari buat project luar biasa bersama">
        <ContactForm />
      </Section>
    </>
  );
}
