export type Step = { date: string; title: string; desc: string };
export default function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative ml-3 border-l border-[var(--border)] space-y-6">
      {steps.map((s, i) => (
        <li key={i} className="pl-6">
          <span className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full
                           bg-[var(--neon-cyan)] shadow-[0_0_12px_color-mix(in_oklab,var(--neon-cyan)_60%,transparent)]" />
          <p className="text-xs text-zinc-400">{s.date}</p>
          <h4 className="font-semibold">{s.title}</h4>
          <p className="text-zinc-300/85">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}
