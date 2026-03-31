export default function LogoMarquee({ items }: { items: string[] }) {
  const content = [...items, ...items]; // duplikat untuk loop mulus
  return (
    <div className="relative overflow-hidden rounded-xl ring-1 ring-[var(--border)] bg-white/5 backdrop-blur">
      <div className="marquee py-3 px-4">
        {content.map((t, i) => (
          <span key={i}
            className="text-sm px-3 py-1 rounded-full ring-1 ring-[var(--border)]
                       bg-[color-mix(in_oklab,var(--neon-magenta)_10%,transparent)]">
            {t}
          </span>
        ))}
      </div>
      {/* soft edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[var(--background)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[var(--background)] to-transparent" />
    </div>
  );
}
