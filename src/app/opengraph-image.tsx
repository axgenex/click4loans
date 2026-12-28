import { ImageResponse } from "next/og";

export const alt = "CLICK4LOANS — Your Loan Strategist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 84px",
        background: "linear-gradient(135deg, #141416 0%, #1d1e24 60%, #2a1816 100%)",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top brand badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "10px 22px",
            borderRadius: "12px",
            background: "linear-gradient(90deg, #ff0000 0%, #ff3300 52%, #ff6600 100%)",
            fontSize: "24px",
            fontWeight: 800,
            letterSpacing: "-0.02em",
          }}
        >
          Click4Loans
        </div>
        <span
          style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.72)",
            fontWeight: 500,
          }}
        >
          my loans...my choice
        </span>
      </div>

      {/* Center main headline */}
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: "68px",
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            maxWidth: "960px",
          }}
        >
          Your One-Stop Financial Supermarket.
        </div>
        <div
          style={{
            fontSize: "28px",
            color: "rgba(255,255,255,0.78)",
            fontWeight: 400,
            maxWidth: "820px",
          }}
        >
          Retail &amp; Corporate Loan Advisory across 150+ trusted lenders.
        </div>
      </div>

      {/* Bottom stats bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "28px",
          borderTop: "1px solid rgba(255,255,255,0.16)",
          fontSize: "22px",
          color: "rgba(255,255,255,0.86)",
        }}
      >
        <div style={{ display: "flex", gap: "42px" }}>
          <span style={{ display: "flex", gap: "10px" }}>
            <strong style={{ color: "#fde047" }}>30+</strong> Years Expertise
          </span>
          <span style={{ display: "flex", gap: "10px" }}>
            <strong style={{ color: "#fde047" }}>150+</strong> Trusted Lenders
          </span>
          <span style={{ display: "flex", gap: "10px" }}>
            <strong style={{ color: "#fde047" }}>11</strong> Solutions
          </span>
        </div>
        <span style={{ color: "rgba(255,255,255,0.62)", fontSize: "20px" }}>
          www.click4loans.in
        </span>
      </div>
    </div>,
    { ...size },
  );
}
