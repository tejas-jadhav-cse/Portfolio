import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content";
import { siteHost } from "@/lib/links";

/* The preview card shown when the site is shared on LinkedIn, WhatsApp and so on. */
export const alt = `${site.name}. ${site.headline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tones = ["#F4502E", "#5B3DF5", "#FFC531", "#17C964", "#FF5FA8", "#3D8BFF"];

export default async function Image() {
  const font = await readFile(
    path.join(process.cwd(), "node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff"),
  );
  // Rows of people at the bottom. The black one is me.
  const people = Array.from({ length: 4 * 34 }, (_, i) => ({
    x: 18 + (i % 34) * 35,
    y: 480 + Math.floor(i / 34) * 38,
    r: 9 + ((i * 7) % 6),
    fill: i === 94 ? "#0C0C10" : tones[(i * 11 + Math.floor(i / 34) * 5) % tones.length],
  }));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#fff",
          color: "#0C0C10",
          fontFamily: "DM Sans",
          position: "relative",
        }}
      >
        <div
          style={{ display: "flex", marginTop: 62, padding: "12px 28px", border: "2px solid #E6E6EA", borderRadius: 60, fontSize: 30, letterSpacing: "-0.045em" }}
        >
          {`${site.name}, ${site.city} · ${siteHost}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 34, fontSize: 108, lineHeight: 1, letterSpacing: "-0.055em" }}>
          {site.headline.map((row) => (
            <div key={row} style={{ display: "flex" }}>
              {row}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 32, color: "#6B6B73", letterSpacing: "-0.04em" }}>{site.role}</div>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          {people.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y + 24} r={p.r} fill={p.fill} />
          ))}
        </svg>
        <div style={{ position: "absolute", display: "flex", left: 120, top: 190, padding: "8px 18px", background: "#5B3DF5", color: "#fff", fontSize: 28 }}>
          Designer
        </div>
        <div style={{ position: "absolute", display: "flex", right: 170, top: 170, padding: "8px 18px", background: "#17C964", fontSize: 28 }}>Host</div>
      </div>
    ),
    { ...size, fonts: [{ name: "DM Sans", data: font, weight: 400, style: "normal" }] },
  );
}
