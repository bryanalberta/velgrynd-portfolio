"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton({ fallback = "/#projects" }: { fallback?: string }) {
  const router = useRouter();
  return (
    <button
      onClick={() => {
        if (typeof window !== "undefined" && window.history.length > 1) router.back();
        else router.push(fallback);
      }}
      className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-[var(--border)] hover:bg-white/10"
    >
      <ArrowLeft size={16} /> Kembali
    </button>
  );
}
