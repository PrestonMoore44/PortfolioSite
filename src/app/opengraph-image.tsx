import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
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
          background: "#0b0b0a",
          color: "#efeee9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, color: "#a09f97", letterSpacing: 2 }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#d7f36b", marginRight: 16 }} />
          {site.role.toUpperCase()} · {site.location.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, letterSpacing: -3, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#d7f36b", marginTop: 24 }}>Senior frontend engineer for high-stakes products.</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a09f97" }}>prestonmoore.io</div>
      </div>
    ),
    size,
  );
}
