import { ImageResponse } from "next/og";
import { sourceKind, sources } from "@/lib/feed-core";
import { getItem } from "@/lib/feed";
import { simpleSummary } from "@/lib/simple";

export const alt = "A NEXORA story, explained in simple words";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function clip(text: string, max: number) {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const item = await getItem((await params).id);
  const source = item ? sources[item.source] : null;
  const title = item ? clip(item.title, 110) : "AI news, explained simply";
  const summary = item ? clip(simpleSummary(item), 170) : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(135deg, #0b0b12 0%, #191538 60%, #2d1a4d 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {source ? (
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: source.avatar,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                {source.initials}
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 30, fontWeight: 700 }}>{source.name}</div>
                <div style={{ fontSize: 22, color: "#b9b4d6" }}>{sourceKind[item!.source].label}</div>
              </div>
            </div>
          ) : (
            <div />
          )}
          <div style={{ fontSize: 28, letterSpacing: 8, fontWeight: 700, color: "#d9d2ff" }}>NEXORA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1 }}>{title}</div>
          {summary ? (
            <div style={{ display: "flex", flexDirection: "column", marginTop: 28 }}>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 3, color: "#b9a8ff" }}>IN SIMPLE WORDS</div>
              <div style={{ marginTop: 8, fontSize: 28, lineHeight: 1.35, color: "#d6d3e8" }}>{summary}</div>
            </div>
          ) : null}
        </div>
      </div>
    ),
    size,
  );
}
