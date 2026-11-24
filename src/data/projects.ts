// src/data/projects.ts

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  cover?: { from: string; via: string; to: string };
  image?: string;
  gallery?: { src: string; alt?: string }[];
  stack?: string[];
  timeline?: { date: string; title: string; desc: string }[];
  wip?: boolean;
};

export const projects: Project[] = [
  {
    slug: "retailscope",
    title: "RetailScope",
    description:
      "Platform analitik retail Indonesia berbasis web: tren penjualan, Pareto 80/20, Market Basket Analysis (Apriori), segmentasi pelanggan RFM + K-Means++, prediksi churn & CLV, plus pipeline Apache Spark (PySpark). Semua data diproses di browser lewat Web Worker, mendukung upload CSV/XLSX hingga 120 MB.",
    tags: ["Big Data", "RFM + K-Means++", "Apriori", "PySpark", "Web Worker", "JavaScript"],
    href: "https://retail-scope-one.vercel.app",
    repo: "https://github.com/bryanalberta/Retail-Scope",
    image: "/images/retailscope.jpg",
    stack: ["JavaScript", "Web Worker", "IndexedDB", "SheetJS", "PySpark", "Vercel"],
  },
  {
    slug: "mlbb-esports-hub",
    title: "MLBB Esports Hub",
    description: "Katalog pemain, favorit, dan statistik ringan dengan Next.js + ISR.",
    tags: ["Next.js", "Tailwind", "ISR"],
    wip: true,
    image: "/images/mlbb.jpg",
    stack: ["Next.js", "React 19", "Tailwind", "ISR", "Vercel"],
  },
  {
    slug: "ciel-topup",
    title: "Ciel Top Up",
    description: "Website top up game cepat & simpel, daftar produk, keranjang, dan checkout.",
    tags: ["Next.js", "Tailwind", "Payment"],
    wip: true,
    image: "/images/topup.jpg", // pastikan file ini ada di public/images/topup.jpg
    stack: ["Next.js", "Tailwind", "Vercel"],
  },
  {
    slug: "anime-web",
    title: "Anime Web",
    description: "Website katalog anime dengan pencarian & halaman detail interaktif.",
    tags: ["Next.js", "Tailwind", "AnimeAPI"],
    wip: true,
    image: "/images/anime.jpg", // pastikan file ini ada
    stack: ["Next.js", "Tailwind", "API"],
  },
  {
    slug: "indie-horror-site",
    title: "Indie Horror Site",
    description: "Landing sinematik + devlog MDX untuk game Unity.",
    tags: ["Next.js", "MDX", "OG Image"],
    wip: true,
    cover: { from: "#f59e0b", via: "#c084fc", to: "#22d3ee" },
    stack: ["MDX", "OG", "Next.js"],
  },
];

// Proyek statis yang sudah selesai: tampil di beranda bersama proyek dari Supabase
export const featuredProjects: Project[] = projects.filter((p) => !p.wip);

// Buat index cepat agar tidak salah ekspor
const bySlug = new Map<string, Project>(projects.map((p) => [p.slug, p]));

// Named export YANG PASTI FUNCTION
export function getProject(slug: string): Project | null {
  return bySlug.get(slug) ?? null;
}
