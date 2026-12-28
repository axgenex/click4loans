interface VisualProps {
  className?: string;
}

const CARD_ALT_MAP: Record<string, string> = {
  "personal-loan": "Friendly Click4Loans financial advisor",
  "business-loan": "Executive briefcase and business growth chart",
  "home-loans": "Modern family home model",
  "loan-against-property": "Commercial and residential property with gold equity coins",
  "car-refinance": "Red luxury compact SUV beside gold coin stack",
  "large-business-loans": "Classical bank headquarters flanked by corporate glass towers",
  "mortgage-loans": "Modern mid-rise commercial office building",
  "working-capital": "Revolving arrows symbolizing flexible overdraft working capital",
  "equipment-loans": "Industrial forklift lifting gold coins",
  "export-import-finance": "Global trade finance globe with cargo container",
  "alternate-investment-funds": "Ascending institutional capital pillars",
};

/** Renders the cohesive studio PNG card image for any Click4Loans product slug. */
export function LoanVisual({ slug, className }: { slug: string; className?: string }) {
  return (
    <img
      src={`/images/cards/${slug}.png`}
      alt={CARD_ALT_MAP[slug] ?? "Click4Loans financial solution"}
      width={800}
      height={450}
      className={className}
      loading="lazy"
    />
  );
}

/** Crisp Switch & Save bank-transfer graphic for the red banner. */
export function BankSwitchIllustration({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 320 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="c4l-switch-arc"
          x1="88"
          y1="44"
          x2="232"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FDE047" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <g transform="translate(22 50)">
        <path d="M0 24L36 2L72 24H0Z" fill="#FFFFFF" opacity="0.95" />
        <rect x="4" y="24" width="64" height="5" fill="#F5B400" />
        <rect x="10" y="31" width="9" height="30" rx="1.5" fill="#FFFFFF" opacity="0.9" />
        <rect x="25" y="31" width="9" height="30" rx="1.5" fill="#FFFFFF" opacity="0.9" />
        <rect x="40" y="31" width="9" height="30" rx="1.5" fill="#FFFFFF" opacity="0.9" />
        <rect x="55" y="31" width="9" height="30" rx="1.5" fill="#FFFFFF" opacity="0.9" />
        <rect x="2" y="61" width="68" height="7" rx="2" fill="#18181B" />
      </g>
      <g transform="translate(132 76)">
        <path d="M0 18L28 0L56 18H0Z" fill="#F5B400" />
        <rect x="8" y="18" width="40" height="24" rx="2" fill="#FFFFFF" />
        <rect x="23" y="26" width="10" height="16" rx="1.5" fill="#18181B" />
      </g>
      <g transform="translate(226 50)">
        <path d="M0 24L36 2L72 24H0Z" fill="#18181B" />
        <rect x="4" y="24" width="64" height="5" fill="#F5B400" />
        <rect x="10" y="31" width="9" height="30" rx="1.5" fill="#18181B" opacity="0.92" />
        <rect x="25" y="31" width="9" height="30" rx="1.5" fill="#18181B" opacity="0.92" />
        <rect x="40" y="31" width="9" height="30" rx="1.5" fill="#18181B" opacity="0.92" />
        <rect x="55" y="31" width="9" height="30" rx="1.5" fill="#18181B" opacity="0.92" />
        <rect x="2" y="61" width="68" height="7" rx="2" fill="#FFFFFF" />
      </g>
      <path
        d="M84 44C122 14 198 14 236 42"
        stroke="url(#c4l-switch-arc)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M225 44L239 44L234 31"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="160" cy="20" r="11" fill="#18181B" />
      <text
        x="160"
        y="24"
        textAnchor="middle"
        fill="#FDE047"
        fontSize="11"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        %
      </text>
    </svg>
  );
}
