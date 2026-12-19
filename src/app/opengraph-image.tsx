import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(70% 80% at 85% 10%, rgba(60,120,255,0.35), transparent 60%), #030812",
          color: "#eef0f4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "#eef0f4",
              color: "#030812",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: 26, color: "#a4abb9" }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 300, letterSpacing: -4, lineHeight: 1.02, maxWidth: 980 }}>
            Engineered to scale.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#a9caff" }}>
            {`${site.title} · .NET · ASP.NET Core · React`}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#a4abb9" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#a9caff" }} />
          <div style={{ display: "flex" }}>{`${site.availability.label} · ${site.availability.detail}`}</div>
        </div>
      </div>
    ),
    size,
  );
}
