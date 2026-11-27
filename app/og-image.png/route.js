import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, career } from "../../content";

// Builds /og-image.png, the preview image shown when the site is shared on
// LinkedIn, X, Slack and so on. It is drawn from content.js at build time,
// so it stays in sync with the site. (A route named og-image.png, rather than
// Next's opengraph-image file, so the exported file keeps its .png extension.)
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

const font = (pkg, file) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

export async function GET() {
  const [sans, sansBold, mono] = await Promise.all([
    font("ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff"),
    font("ibm-plex-sans", "ibm-plex-sans-latin-600-normal.woff"),
    font("ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff"),
  ]);
  const stats = career.stats;
  const ink = "#111111";
  const muted = "#6b6b6b";
  const rule = "#e2e2e2";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px 64px",
          background: "#ffffff",
          color: ink,
          fontFamily: "Plex",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 22, fontSize: 34, color: "#444444" }}>
            {`${profile.title}. ${profile.location}.`}
          </div>
        </div>

        <div style={{ display: "flex", borderTop: `2px solid ${ink}`, paddingTop: 28 }}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                paddingLeft: i === 0 ? 0 : 28,
                borderLeft: i === 0 ? "none" : `1px solid ${rule}`,
              }}
            >
              <div style={{ fontFamily: "PlexMono", fontSize: 60, lineHeight: 1, color: i === 0 ? "#0b6e4f" : ink }}>
                {`${s.value}${s.suffix}`}
              </div>
              <div style={{ marginTop: 12, fontSize: 21, color: muted, paddingRight: 16 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex", data: sans, weight: 400, style: "normal" },
        { name: "Plex", data: sansBold, weight: 600, style: "normal" },
        { name: "PlexMono", data: mono, weight: 500, style: "normal" },
      ],
    }
  );
}
