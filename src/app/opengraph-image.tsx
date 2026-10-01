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
          background: "#121212",
          padding: 72,
          color: "#f0f0f0",
          borderLeft: "16px solid #ef6c42",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: "#9ca3af" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#ef6c42", marginRight: 16 }} />
          sanjyot.os
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>
            Sanjyot&nbsp;<span style={{ color: "#ef6c42" }}>Deshpande</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#9ca3af", marginTop: 20 }}>
            Hardware by instinct. Software by intent.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#2bbf9e" }}>
          ECE (AI/ML) · DES Pune University · Engineering portfolio
        </div>
      </div>
    ),
    { ...size }
  );
}
