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
          background: "#f4f1ea",
          padding: 64,
          color: "#111111",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#57534c", borderBottom: "2px solid #111111", paddingBottom: 18 }}>
          <span style={{ color: "#b8361d" }}>§ 1 · ENGINEERING PORTFOLIO</span>
          <span>sanjyotdeshpande.vercel.app</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 800, letterSpacing: -5, lineHeight: 0.95 }}>Sanjyot Deshpande</div>
          <div style={{ display: "flex", fontSize: 40, color: "#57534c", marginTop: 26 }}>
            Hardware by instinct.&nbsp;<span style={{ color: "#111111" }}>Software by intent.</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 24 }}>
          <div style={{ display: "flex", background: "#0f3b2f", color: "#e3ece6", padding: "10px 18px" }}>HARDWARE · PCB</div>
          <div style={{ display: "flex", background: "#111a28", color: "#e8edf7", padding: "10px 18px" }}>SOFTWARE · SYSTEMS</div>
          <div style={{ display: "flex", color: "#57534c", padding: "10px 0" }}>ECE (AI/ML) · DES Pune University</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
