import { ImageResponse } from "next/og";

export const alt = "Oriha Sumi, manga artist: portfolio and studio diary. A mangacn showcase.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// theme-weekly's newsprint, ink and magenta spot as hex: the image renderer reads neither oklch nor var().
const PAPER = "#eef2e6";
const INK = "#0e1a20";
const SPOT = "#c2187a";

const WORKS = ["Lantern Tide", "Paper Comet", "Salt Letters"];

// The site's signature: the name lettered as a splash, its second half in the spot colour.
const word = (color: string) =>
  ({
    fontSize: 170,
    lineHeight: 1,
    letterSpacing: 8,
    color,
    WebkitTextStroke: `8px ${color}`,
    textShadow: `8px 8px 0 ${INK}`,
  }) as const;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 28, background: PAPER }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "40px 56px 48px",
            border: `12px solid ${INK}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", padding: "8px 18px", background: INK, color: PAPER, fontSize: 26, letterSpacing: 6 }}>
              MANGA ARTIST
            </div>
            <div
              style={{
                display: "flex",
                padding: "12px 26px",
                border: `5px solid ${INK}`,
                borderRadius: 48,
                background: "#ffffff",
                color: INK,
                fontSize: 30,
              }}
            >
              that&apos;s me, in ink
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", transform: "rotate(-2deg)" }}>
            <div style={{ ...word(INK), textShadow: `8px 8px 0 ${SPOT}`, marginRight: 56 }}>ORIHA</div>
            <div style={word(SPOT)}>SUMI</div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div style={{ display: "flex", color: INK, fontSize: 30 }}>{WORKS.join(" · ")}</div>
            <div style={{ display: "flex", color: INK, fontSize: 24 }}>a mangacn showcase</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
