import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Memo — memories, shared with the people who were there";

// Branded share card: the landing's black band with its aurora of photo colors.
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
          padding: "72px 84px",
          backgroundColor: "#111114",
          backgroundImage:
            "radial-gradient(circle at 18% 12%, rgba(255,158,125,0.42), transparent 45%)," +
            "radial-gradient(circle at 86% 22%, rgba(90,167,240,0.36), transparent 45%)," +
            "radial-gradient(circle at 55% 105%, rgba(122,111,240,0.42), transparent 50%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>
          Memo
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              letterSpacing: "-3px",
              lineHeight: 1.06,
              maxWidth: 940,
            }}
          >
            Memories, shared with the people who were there.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 27,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Private pages for trips, parties and eras — in full quality.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
