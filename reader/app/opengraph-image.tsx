import { ImageResponse } from "next/og";

export const alt = "Inkwell: original webcomics to read online. A mangacn showcase.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// theme-sepia's paper, ink and vermilion spot as hex (lib/covers.ts): the renderer reads no var().
const PAPER = "#f3e8cf";
const TONE = "#d9c8a6";
const INK = "#2a1c12";
const SPOT = "#b34a2b";

const SHELF = ["The Saltglass Keeper", "Paper Kite Courier", "Ninth Floor Orchestra"];

// Type and boxes only, in the bundled face (Geist Regular): a stroke gives the name its weight.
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
            <div style={{ display: "flex", color: INK, fontSize: 28, letterSpacing: 6 }}>
              ORIGINAL WEBCOMICS
            </div>
            <div style={{ display: "flex", alignItems: "center", color: INK, fontSize: 24 }}>
              a mangacn showcase
              <div style={{ display: "flex", width: 40, height: 40, marginLeft: 20, borderRadius: 20, background: SPOT }} />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 168,
                lineHeight: 1,
                letterSpacing: 8,
                color: INK,
                WebkitTextStroke: `8px ${INK}`,
                textShadow: `8px 8px 0 ${SPOT}`,
              }}
            >
              INKWELL
            </div>
            <div style={{ display: "flex", marginTop: 28, color: INK, fontSize: 36 }}>
              Pick up where you left off.
            </div>
          </div>

          <div style={{ display: "flex" }}>
            <div style={{ display: "flex" }}>
              {SHELF.map((title) => (
                <div
                  key={title}
                  style={{
                    display: "flex",
                    marginRight: 16,
                    padding: "10px 18px",
                    border: `4px solid ${INK}`,
                    background: TONE,
                    color: INK,
                    fontSize: 22,
                  }}
                >
                  {title}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
