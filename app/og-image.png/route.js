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
  const [display, body] = await Promise.all([
    font("bricolage-grotesque", "bricolage-grotesque-latin-800-normal.woff"),
    font("geist-sans", "geist-sans-latin-400-normal.woff"),
  ]);
  const stats = career.stats.slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#f7f5f1",
          backgroundImage:
            "radial-gradient(700px 420px at 100% 0%, rgba(210,80,27,0.16), transparent 70%), radial-gradient(640px 400px at 0% 100%, rgba(194,122,8,0.14), transparent 70%)",
          color: "#1c1814",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            alignSelf: "flex-start",
            padding: "14px 26px",
            borderRadius: 999,
            border: "1px solid #e6e0d6",
            background: "#ffffff",
            fontSize: 26,
            color: "#6b6257",
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#c27a08" strokeWidth="2.4" />
            <path d="M15.5 15.5 21 21" stroke="#c27a08" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          {profile.searchQuery}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Bricolage", fontSize: 84, letterSpacing: "-0.03em", lineHeight: 1 }}>
            {profile.name}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 38,
              backgroundImage: "linear-gradient(100deg, #c27a08, #d2501b)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {profile.title}
          </div>
        </div>

        <div style={{ display: "flex", gap: 56 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", maxWidth: 300 }}>
              <div style={{ fontFamily: "Bricolage", fontSize: 64, lineHeight: 1, color: "#1c1814" }}>
                {`${s.value}${s.suffix}`}
              </div>
              <div style={{ marginTop: 8, fontSize: 24, color: "#6b6257" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, weight: 800, style: "normal" },
        { name: "Geist", data: body, weight: 400, style: "normal" },
      ],
    }
  );
}
