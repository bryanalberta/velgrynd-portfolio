/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { getProject } from "@/data/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG({ params }: { params: Promise<{ id: string }> }) {
  const p = getProject((await params).id);

  if (!p) {
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#070a13",
            color: "#e8f1ff",
            fontSize: 48,
            fontFamily: "Inter,ui-sans-serif,system-ui",
          }}
        >
          Velgrynd — Portfolio
        </div>
      ),
      size
    );
  }

  const g = `linear-gradient(135deg, ${p.cover?.from ?? "#22d3ee"} 0%, ${
    p.cover?.via ?? "#6366f1"
  } 50%, ${p.cover?.to ?? "#c084fc"} 100%)`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "#070a13",
          display: "flex",
          padding: 48,
          position: "relative",
          fontFamily: "Inter, ui-sans-serif, system-ui",
          color: "#e8f1ff",
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(600px 300px at 50% 0%, rgba(34,211,238,.25), transparent 60%), radial-gradient(500px 250px at 100% 100%, rgba(192,132,252,.22), transparent 60%)",
          }}
        />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 18, opacity: 0.7 }}>Case Study</div>
            <div style={{ fontSize: 56, fontWeight: 800 }}>{p.title}</div>
            <div style={{ fontSize: 24, opacity: 0.85 }}>{p.description}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              {p.tags.slice(0, 4).map((t) => (
                <div
                  key={t}
                  style={{
                    fontSize: 18,
                    padding: "6px 10px",
                    borderRadius: 9999,
                    border: "1px solid rgba(160,200,255,.18)",
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
            <div style={{ marginTop: "auto", fontSize: 20, opacity: 0.7 }}>velgrynd.dev</div>
          </div>
          <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid rgba(160,200,255,.18)" }}>
            <div style={{ width: "100%", height: "100%", background: g }} />
          </div>
        </div>
      </div>
    ),
    size
  );
}
