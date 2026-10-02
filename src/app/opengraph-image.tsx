import { ImageResponse } from "next/og";

export const alt = "Sanjyot Deshpande — Hardware by instinct. Software by intent.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card shown when the site is shared on LinkedIn, WhatsApp, etc.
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
          background: "#eff2f5",
          padding: 72,
          color: "#15202c",
          borderLeft: "16px solid #0e5c46",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: "#546173" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#0e5c46", marginRight: 16 }} />
          sanjyot-deshpande-nine.vercel.app
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>
            Sanjyot&nbsp;Deshpande
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#546173", marginTop: 20 }}>
            Hardware by instinct. Software by intent.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#2453a6" }}>
          Embedded systems, robotics, IoT and machine learning
        </div>
      </div>
    ),
    { ...size }
  );
}
