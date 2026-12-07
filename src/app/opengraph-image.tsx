import { ImageResponse } from "next/og";

export const alt = "NEXORA — AI news explained simply";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "linear-gradient(135deg, #0b0b12 0%, #1b1640 55%, #3a1f5c 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              background: "radial-gradient(circle at 30% 30%, #9be7ff, #7c5cff 45%, #ff7ac6 90%)",
            }}
          />
          <div style={{ fontSize: 40, letterSpacing: 10, fontWeight: 700 }}>NEXORA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>AI news,</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#b9a8ff" }}>
            explained simply.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#c9c6dd" }}>
            Live stories from the AI labs and the best explainers. No ads, no outrage.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
