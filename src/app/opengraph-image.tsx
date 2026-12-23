import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content";

/* The preview card shown when the site is shared on LinkedIn, WhatsApp and so on. */
export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const font = await readFile(
    path.join(process.cwd(), "node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ffffff",
          color: "#0c0c11",
          fontFamily: "DM Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32 }}>
          <div style={{ width: 20, height: 20, borderRadius: 20, background: site.accent }} />
          {site.name}
        </div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1, letterSpacing: "-0.045em", maxWidth: 940 }}>
          {site.headline}
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#6b6b75" }}>
          {`${site.role} · ${site.city}`}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "DM Sans", data: font, weight: 400, style: "normal" }] },
  );
}
