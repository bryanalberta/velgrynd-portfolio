"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download } from "lucide-react";

export type GalleryItem = { src: string; alt?: string };

export default function Gallery({ items = [] as GalleryItem[] }) {
  if (!items.length) return null;
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {items.map((it, i) => (
          <Thumb key={it.src} item={it} index={i} items={items} />
        ))}
      </div>
    </>
  );
}

function Thumb({ item, index, items }: { item: GalleryItem; index: number; items: GalleryItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-[var(--border)]"
      >
        <Image
          src={item.src}
          alt={item.alt || `Screenshot ${index + 1}`}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
          priority={index < 2}
        />
        <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
      </button>
      {open && (
        <Viewer
          items={items}
          initialIndex={index}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

/** Fullscreen viewer dengan zoom/drag/keyboard/download */
function Viewer({
  items,
  initialIndex,
  onClose,
}: {
  items: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(initialIndex);
  const reduce = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // zoom & pan
  const contRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const resetView = useCallback(() => {
    setScale(1); setTx(0); setTy(0);
  }, []);

  const prev = useCallback(() => { setI((p) => (p - 1 + items.length) % items.length); resetView(); }, [items.length, resetView]);
  const next = useCallback(() => { setI((p) => (p + 1) % items.length); resetView(); }, [items.length, resetView]);

  // keyboard + lock scroll
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "+" || e.key === "=") setScale(s => Math.min(4, +(s + 0.25).toFixed(2)));
      else if (e.key === "-") setScale(s => Math.max(1, +(s - 0.25).toFixed(2)));
      else if (e.key === "0") resetView();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", onKey); };
  }, [next, onClose, prev, resetView]);

  // drag to pan
  const onDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
  };
  const onMove = (e: React.MouseEvent) => {
    if (!dragging.current || scale <= 1) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setTx((v) => v + dx);
    setTy((v) => v + dy);
  };
  const onUp = () => { dragging.current = false; };

  // wheel zoom (centered)
  const onWheel = (e: React.WheelEvent) => {
    if (!e.ctrlKey && Math.abs(e.deltaY) < 40) return; // zoom saat ctrl+wheel, atau delta besar (trackpad)
    e.preventDefault();
    const rect = contRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = e.clientX - rect.left - rect.width / 2 - tx;
    const cy = e.clientY - rect.top - rect.height / 2 - ty;
    setScale((s) => {
      const ns = Math.max(1, Math.min(4, +(s - e.deltaY * 0.0015).toFixed(2)));
      if (ns !== s) {
        // translate agar zoom fokus ke cursor
        const k = ns / s - 1;
        setTx((vx) => vx - cx * k);
        setTy((vy) => vy - cy * k);
      }
      return ns;
    });
  };

  const dbl = () => setScale(s => (s === 1 ? 2 : 1));

  const img = items[i];

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog" aria-modal="true"
      onClick={onClose}
    >
      <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        {/* controls top */}
        <div className="absolute -top-12 right-0 flex items-center gap-2">
          <button onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-white/20 text-white/90 hover:bg-white/10">
            <X size={16}/> Tutup
          </button>
        </div>

        {/* canvas */}
        <div
          ref={contRef}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-white/20 bg-black/40 select-none"
          onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
          onWheel={onWheel} onDoubleClick={dbl}
          style={{ cursor: scale > 1 ? (dragging.current ? "grabbing" : "grab") : "default" }}
        >
          <Image
            src={img.src} alt={img.alt || "Screenshot"}
            fill sizes="100vw" priority
            className={[
              "object-contain will-change-transform",
              reduce ? "" : "animate-[fadeIn_.25s_ease-out]"
            ].join(" ")}
            style={{ transform: `translate(${tx}px, ${ty}px) scale(${scale})` }}
          />
        </div>

        {/* caption & toolbar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-white/85">
          <p className="text-sm truncate">{img.alt || img.src.split("/").pop()}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setScale(s => Math.max(1, +(s - 0.25).toFixed(2)))}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-white/20 hover:bg-white/10">
              <ZoomOut size={16}/> Zoom out
            </button>
            <button onClick={() => setScale(s => Math.min(4, +(s + 0.25).toFixed(2)))}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-white/20 hover:bg-white/10">
              <ZoomIn size={16}/> Zoom in
            </button>
            <button onClick={resetView}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-white/20 hover:bg-white/10">
              Reset
            </button>
            <a href={img.src} download target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-white/20 hover:bg-white/10">
              <Download size={16}/> Download
            </a>
            <div className="ml-2 inline-flex items-center gap-3">
              <button onClick={prev}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-white/20 hover:bg-white/10">
                <ChevronLeft size={18}/> Prev
              </button>
              <span className="text-sm">{i + 1} / {items.length}</span>
              <button onClick={next}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ring-white/20 hover:bg-white/10">
                Next <ChevronRight size={18}/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
