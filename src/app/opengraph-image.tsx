import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Syed Bayzid — MERN Stack & Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share image shown on LinkedIn, Facebook, X, WhatsApp, Slack…
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", "profile.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;
  const skills: string[] = ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "70px 80px",
          background: "linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #0F2F3A 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#5EEAD4", fontWeight: 600, letterSpacing: 2 }}>
            PORTFOLIO
          </div>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 800, marginTop: 14, lineHeight: 1.05 }}>
            Syed Bayzid
          </div>
          <div style={{ display: "flex", fontSize: 38, color: "#93C5FD", marginTop: 18, fontWeight: 600 }}>
            MERN Stack & Frontend Developer
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 40 }}>
            {skills.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  fontSize: 24,
                  padding: "10px 22px",
                  marginRight: 14,
                  marginBottom: 14,
                  borderRadius: 999,
                  background: "rgba(37, 99, 235, 0.25)",
                  border: "2px solid #2563EB",
                  color: "#E2E8F0",
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 330,
            height: 420,
            borderRadius: 32,
            overflow: "hidden",
            border: "6px solid #0D9488",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} width={330} height={420} style={{ objectFit: "cover", width: "100%", height: "100%" }} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
