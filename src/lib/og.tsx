/**
 * og.tsx: shared Open Graph image renderer (1200×630), rendered to static PNGs
 * at build time. Uses the brand fonts (OFL) from /assets/fonts.
 */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { palette as p } from "@/lib/themes";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export async function renderOg({ kicker, title }: { kicker: string; title: string }) {
  const [serif, serifItalic, geist] = await Promise.all([
    font("InstrumentSerif-Regular.ttf"),
    font("InstrumentSerif-Italic.ttf"),
    font("Geist-Medium.ttf"),
  ]);
  const size = title.length > 60 ? 72 : title.length > 36 ? 88 : 108;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: `linear-gradient(180deg, ${p.card} 0%, ${p.base} 60%)`,
          color: p.fg,
          padding: "64px 72px",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: p.muted }}>
          <span>{kicker}</span>
          <span>Design · Development · SEO · GEO</span>
        </div>
        <div style={{ display: "flex", fontFamily: "Instrument Serif", fontSize: size, lineHeight: 1, letterSpacing: -2, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${p.line}`, paddingTop: 28 }}>
          <div style={{ display: "flex", fontFamily: "Instrument Serif", fontSize: 44 }}>
            Core Craft<span style={{ color: p.accent }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: p.muted }}>UI/UX design · Websites · Online stores · SEO · GEO</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "Geist", data: geist, style: "normal", weight: 500 },
      ],
    }
  );
}
