import { ImageResponse } from "next/og";

export const alt = "Studio: the creator desk. A demo dashboard built with mangacn.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// theme-blueline's paper, ink, tone and spot as hex: the image renderer reads neither oklch nor var().
const PAPER = "#f4f8fa";
const TONE = "#dde4ea";
const INK = "#0f1a2b";
const SPOT = "#2f78b0";

// A chart printed like a page, as on /app: inked bars, the last one in the spot colour.
const BARS = [150, 210, 180, 260, 310];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 28, background: PAPER }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "space-between",
            padding: "40px 56px 48px",
            border: `12px solid ${INK}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", color: SPOT, fontSize: 28, letterSpacing: 6 }}>
              HOLLOW KITE STUDIO
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 160,
                  lineHeight: 1,
                  letterSpacing: 6,
                  color: INK,
                  WebkitTextStroke: `8px ${INK}`,
                }}
              >
                STUDIO
              </div>
              <div style={{ display: "flex", marginTop: 24, color: INK, fontSize: 40 }}>
                the creator desk
              </div>
            </div>
            <div style={{ display: "flex", color: INK, fontSize: 24 }}>
              a mangacn showcase · demo data
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: 8 }}>
            {BARS.map((height, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  width: 52,
                  height,
                  marginLeft: 14,
                  border: `5px solid ${INK}`,
                  background: i === BARS.length - 1 ? SPOT : TONE,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
