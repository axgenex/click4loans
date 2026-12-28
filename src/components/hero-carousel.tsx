"use client";

import {
  ArrowLeftRight,
  BadgePercent,
  Building2,
  CalendarClock,
  FileCheck2,
  Handshake,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useApplyModal } from "@/components/apply-modal";

type ChipIcon =
  "percent" | "clock" | "shield" | "file" | "handshake" | "building" | "switch" | "wallet";

interface HeroChip {
  icon: ChipIcon;
  label: string;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLines: string[];
  footnote: string;
  applyLabel: string;
  applyHref: string;
  knowMoreLabel: string;
  knowMoreHref: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  scrim: string;
  accentColor: string;
  chips: HeroChip[];
}

function SlideChipIcon({ icon }: { icon: ChipIcon }) {
  const props = { size: 17, "aria-hidden": true as const };
  switch (icon) {
    case "percent":
      return <BadgePercent {...props} />;
    case "clock":
      return <CalendarClock {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "file":
      return <FileCheck2 {...props} />;
    case "handshake":
      return <Handshake {...props} />;
    case "building":
      return <Building2 {...props} />;
    case "switch":
      return <ArrowLeftRight {...props} />;
    case "wallet":
      return <Wallet {...props} />;
  }
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "home-loans",
    eyebrow: "The Key to Your Castle",
    titleLines: ["Home Loans", "from 7.5%"],
    footnote:
      "₹25 Lakhs to ₹25 Crores. Subject to income profile, property profile, CIBIL & CMR scores.",
    applyLabel: "Enquire Now",
    applyHref: "/services/home-loans#enquire",
    knowMoreLabel: "Calculate EMI",
    knowMoreHref: "/#calculator",
    image: "/images/hero/home-loans.jpg",
    imageAlt: "Joyful young Indian couple outside their contemporary home",
    objectPosition: "68% center",
    scrim:
      "linear-gradient(92deg, rgba(14,16,22,0.95) 0%, rgba(24,27,36,0.78) 38%, rgba(24,27,36,0.18) 66%, rgba(14,16,22,0.04) 100%)",
    accentColor: "#FDE047",
    chips: [
      { icon: "percent", label: "Rates from 7.5% onwards" },
      { icon: "clock", label: "5 to 30 Years Tenure" },
      { icon: "shield", label: "Transparent Process" },
    ],
  },
  {
    id: "business-loans",
    eyebrow: "Support for your business, when you need it most",
    titleLines: ["Business Loans", "Up to ₹5 Crores"],
    footnote: "₹5 Lakhs to ₹5 Crores · Rates from 15% onwards. Subject to profile, CIBIL & CMR.",
    applyLabel: "Get Funded",
    applyHref: "/services/business-loan#enquire",
    knowMoreLabel: "Know More",
    knowMoreHref: "/services/business-loan",
    image: "/images/hero/business-loans.jpg",
    imageAlt: "Indian business professionals reviewing growth charts on a tablet",
    objectPosition: "68% 24%",
    scrim:
      "linear-gradient(92deg, rgba(12,38,94,0.95) 0%, rgba(18,62,140,0.82) 38%, rgba(18,62,140,0.2) 66%, rgba(12,38,94,0.06) 100%)",
    accentColor: "#93C5FD",
    chips: [
      { icon: "wallet", label: "₹5 L to ₹5 Cr Funding" },
      { icon: "clock", label: "12 to 48 Months Tenure" },
      { icon: "file", label: "Smooth File Support" },
    ],
  },
  {
    id: "loan-against-property",
    eyebrow: "Turn bricks into opportunities with",
    titleLines: ["Loan Against", "Property"],
    footnote:
      "₹25 Lakhs to ₹100 Crores · Rates from 8.5% onwards. Subject to property profile & scores.",
    applyLabel: "Enquire Now",
    applyHref: "/services/loan-against-property#enquire",
    knowMoreLabel: "Know More",
    knowMoreHref: "/services/loan-against-property",
    image: "/images/hero/loan-against-property.jpg",
    imageAlt: "Property owner and financial advisor inside a sunlit warehouse",
    objectPosition: "70% 25%",
    scrim:
      "linear-gradient(92deg, rgba(46,28,14,0.95) 0%, rgba(82,48,22,0.8) 38%, rgba(82,48,22,0.2) 66%, rgba(46,28,14,0.06) 100%)",
    accentColor: "#FCD34D",
    chips: [
      { icon: "building", label: "Up to ₹100 Crores" },
      { icon: "percent", label: "From 8.5% onwards" },
      { icon: "clock", label: "5 to 20 Years Tenure" },
    ],
  },
  {
    id: "car-refinance",
    eyebrow: "Unlock cash from your car · Switch & Save",
    titleLines: ["Car Refinance", "from 9.5%"],
    footnote: "₹5 Lakhs to ₹1 Crore · Subject to car profile, income profile, CIBIL & CMR scores.",
    applyLabel: "Check Options",
    applyHref: "/services/car-refinance#enquire",
    knowMoreLabel: "Call Advisor",
    knowMoreHref: "tel:+919840012399",
    image: "/images/hero/car-refinance.jpg",
    imageAlt: "Smiling Indian executive holding keys beside a red luxury SUV",
    objectPosition: "68% center",
    scrim:
      "linear-gradient(92deg, rgba(130,10,10,0.95) 0%, rgba(185,20,16,0.78) 38%, rgba(185,20,16,0.18) 66%, rgba(130,10,10,0.05) 100%)",
    accentColor: "#FDE047",
    chips: [
      { icon: "percent", label: "From 9.5% onwards" },
      { icon: "switch", label: "Switch & Save EMIs" },
      { icon: "clock", label: "1 to 7 Years Tenure" },
    ],
  },
  {
    id: "working-capital",
    eyebrow: "Borrow what you need · Pay interest only on usage",
    titleLines: ["OD & Working", "Capital Limits"],
    footnote: "₹25 Lakhs to ₹100 Crores · 5 to 20 years (Dropline OD) · From 8.5% onwards.",
    applyLabel: "Request Quote",
    applyHref: "/services/working-capital#enquire",
    knowMoreLabel: "Explore OD",
    knowMoreHref: "/services/working-capital",
    image: "/images/hero/working-capital.jpg",
    imageAlt: "Indian operations director holding a tablet in a modern distribution center",
    objectPosition: "68% 24%",
    scrim:
      "linear-gradient(92deg, rgba(10,50,64,0.95) 0%, rgba(16,82,102,0.82) 38%, rgba(16,82,102,0.2) 66%, rgba(10,50,64,0.06) 100%)",
    accentColor: "#67E8F9",
    chips: [
      { icon: "wallet", label: "Interest Only on Usage" },
      { icon: "percent", label: "From 8.5% onwards" },
      { icon: "clock", label: "5 to 20 Yrs (DOD)" },
    ],
  },
  {
    id: "corporate-finance",
    eyebrow: "Think of a Bank, Already we have a Link",
    titleLines: ["Corporate Debt", "& Trade Finance"],
    footnote:
      "Large Business, Mortgage, Equipment (10%+), Export/Import & AIFs across 150+ lenders.",
    applyLabel: "Talk to Us",
    applyHref: "/contact",
    knowMoreLabel: "View Corporate",
    knowMoreHref: "/services/large-business-loans",
    image: "/images/hero/corporate-finance.jpg",
    imageAlt: "Two senior Indian executives shaking hands in a glass boardroom at dusk",
    objectPosition: "72% 28%",
    scrim:
      "linear-gradient(92deg, rgba(28,36,46,0.95) 0%, rgba(48,60,74,0.8) 38%, rgba(48,60,74,0.22) 66%, rgba(28,36,46,0.08) 100%)",
    accentColor: "#FBBF24",
    chips: [
      { icon: "handshake", label: "150+ Trusted Lenders" },
      { icon: "shield", label: "30+ Years Expertise" },
      { icon: "building", label: "End-to-End Advisory" },
    ],
  },
];

const SLIDE_DURATION_MS = 6000;

export function HeroCarousel() {
  const { openApplyModal } = useApplyModal();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]!;

  return (
    <section className="gc-full-hero" aria-label="Featured loan offers">
      {/* Full-bleed background photos (stacks cleanly on top in mobile view) */}
      <div className="gc-full-hero-media">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <img
              key={slide.id}
              src={slide.image}
              alt={isCurrent ? slide.imageAlt : ""}
              aria-hidden={!isCurrent}
              className={`gc-full-hero-bg${isCurrent ? " is-active" : ""}`}
              style={{ objectPosition: slide.objectPosition }}
              width={1600}
              height={900}
              fetchPriority={idx === 0 ? "high" : "auto"}
            />
          );
        })}

        {/* Per-slide color-matched directional gradient fade (desktop only) */}
        <div
          className="gc-full-hero-scrim"
          aria-hidden="true"
          style={{ background: activeSlide.scrim }}
        />

        {/* Bottom-centered pill indicators with live slide progress */}
        <div className="gc-full-dots" role="tablist" aria-label="Choose slide">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Slide ${idx + 1}: ${slide.titleLines.join(" ")}`}
                className={`gc-full-dot${isCurrent ? " is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              >
                {isCurrent && (
                  <span
                    key={`${slide.id}-${activeIndex}`}
                    className="gc-full-dot-progress"
                    aria-hidden="true"
                    style={{
                      background: slide.accentColor,
                      animationDuration: `${SLIDE_DURATION_MS}ms`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Left copy + horizontal highlight row */}
      <div className="container-xl gc-full-hero-layout" key={activeSlide.id}>
        <div className="gc-full-hero-content">
          <p className="gc-full-hero-eyebrow" style={{ color: activeSlide.accentColor }}>
            {activeSlide.eyebrow}
          </p>
          <h1 className="gc-full-hero-title">
            {activeSlide.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="gc-full-hero-footnote">{activeSlide.footnote}</p>

          <div className="gc-full-hero-ctas">
            <button
              type="button"
              className="btn-primary gc-full-hero-apply"
              onClick={() => {
                const slideProductMap: Record<string, string> = {
                  "business-loans": "business-loan",
                  "corporate-finance": "large-business-loans",
                };
                openApplyModal(slideProductMap[activeSlide.id] ?? activeSlide.id);
              }}
            >
              {activeSlide.applyLabel}
            </button>
            <Link href={activeSlide.knowMoreHref} className="gc-full-hero-outline">
              {activeSlide.knowMoreLabel}
            </Link>
          </div>
        </div>

        <aside className="gc-full-hero-chips" aria-label="Key highlights">
          <div className="gc-hero-chips-heading">Key Highlights</div>
          <div className="gc-hero-chips-list">
            {activeSlide.chips.map((chip, idx) => (
              <div
                key={chip.label}
                className="gc-hero-chip"
                style={
                  {
                    animationDelay: `${idx * 55 + 60}ms`,
                    "--chip-accent": activeSlide.accentColor,
                  } as React.CSSProperties
                }
              >
                <span className="gc-hero-chip-icon">
                  <SlideChipIcon icon={chip.icon} />
                </span>
                <span className="gc-hero-chip-label">{chip.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
