import { ImageResponse } from "next/og";

export const alt = "Abhishek Dambe - Senior React.js Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#070a12",
        color: "#edf2f7",
        padding: 80,
      }}
    >
      <div style={{ color: "#60a5fa", fontSize: 28, marginBottom: 24 }}>
        Senior React.js / Frontend Developer
      </div>
      <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -5 }}>
        Abhishek Dambe
      </div>
      <div style={{ marginTop: 28, fontSize: 34, color: "#94a3b8" }}>
        Production-grade React applications · Mumbai / Remote
      </div>
    </div>,
    { ...size },
  );
}
