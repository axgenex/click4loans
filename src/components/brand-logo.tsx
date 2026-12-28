interface BrandLogoProps {
  variant?: "light" | "dark";
  height?: number;
}

export function BrandLogo({ variant = "dark", height = 42 }: BrandLogoProps) {
  return (
    <span className={`c4l-brand-wrap${variant === "light" ? " c4l-brand-light" : ""}`}>
      <img
        src="/images/click4loans-logo.png"
        alt="Click4Loans — my loans...my choice"
        className="c4l-brand-img"
        style={{ height: `${height}px`, width: "auto" }}
      />
    </span>
  );
}
