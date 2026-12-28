"use client";

import { ArrowRight, ChevronDown, Info, MapPin, Menu, Phone, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { useApplyModal } from "@/components/apply-modal";
import { BrandLogo } from "@/components/brand-logo";
import { CONTACT, LOAN_PRODUCTS, type LoanProduct } from "@/data/site-content";

interface MegaGroup {
  id: string;
  label: string;
  slugs: string[];
  extraLinks: { label: string; href: string }[];
}

const MEGA_GROUPS: MegaGroup[] = [
  {
    id: "personal",
    label: "Personal Loan",
    slugs: ["personal-loan"],
    extraLinks: [
      { label: "₹1 L to ₹1 Cr · From 9.90%*", href: "/services/personal-loan#overview" },
      { label: "1 to 7 Years Tenure*", href: "/services/personal-loan#benefits" },
      { label: "Eligibility Criteria", href: "/services/personal-loan#eligibility" },
      { label: "Indicative Documents", href: "/services/personal-loan#documents" },
      { label: "Personal Loan Enquiry", href: "/services/personal-loan#enquire" },
    ],
  },
  {
    id: "business",
    label: "Business Loan",
    slugs: ["business-loan"],
    extraLinks: [
      { label: "₹5 L to ₹5 Cr · From 15%*", href: "/services/business-loan#overview" },
      { label: "12 to 48 Months Tenure*", href: "/services/business-loan#benefits" },
      { label: "Eligibility & Checklist", href: "/services/business-loan#eligibility" },
      { label: "Indicative Documents", href: "/services/business-loan#documents" },
      { label: "Business Loan EMI Calculator", href: "/#calculator" },
    ],
  },
  {
    id: "home",
    label: "Home Loans",
    slugs: ["home-loans"],
    extraLinks: [
      { label: "₹25 L to ₹25 Cr · From 7.5%*", href: "/services/home-loans#overview" },
      { label: "5 to 30 Years Tenure*", href: "/services/home-loans#benefits" },
      { label: "Eligibility & Documents", href: "/services/home-loans#eligibility" },
      { label: "Switch & Save Balance Transfer", href: "/#switch-heading" },
      { label: "Home Loan EMI Calculator", href: "/#calculator" },
    ],
  },
  {
    id: "property",
    label: "Loan Against Property",
    slugs: ["loan-against-property"],
    extraLinks: [
      { label: "₹25 L to ₹100 Cr · From 8.5%*", href: "/services/loan-against-property#overview" },
      { label: "5 to 20 Years Tenure*", href: "/services/loan-against-property#benefits" },
      { label: "Property Eligibility", href: "/services/loan-against-property#eligibility" },
      { label: "Title & Income Documents", href: "/services/loan-against-property#documents" },
      { label: "LAP EMI Calculator", href: "/#calculator" },
    ],
  },
  {
    id: "working-capital",
    label: "Working Capital",
    slugs: ["working-capital"],
    extraLinks: [
      { label: "OD & Dropline OD · From 8.5%*", href: "/services/working-capital#overview" },
      { label: "5 to 20 Years (DOD)*", href: "/services/working-capital#benefits" },
      { label: "Funding Requirements", href: "/services/working-capital#eligibility" },
      { label: "Indicative Documents", href: "/services/working-capital#documents" },
      { label: "Working Capital Enquiry", href: "/services/working-capital#enquire" },
    ],
  },
  {
    id: "more",
    label: "More Solutions",
    slugs: [
      "car-refinance",
      "large-business-loans",
      "mortgage-loans",
      "equipment-loans",
      "export-import-finance",
      "alternate-investment-funds",
    ],
    extraLinks: [
      { label: "Car Refinance", href: "/services/car-refinance#overview" },
      { label: "Large Business Loans", href: "/services/large-business-loans#overview" },
      { label: "Mortgage Loans (LRD / CRE)", href: "/services/mortgage-loans#overview" },
      { label: "Equipment Loans", href: "/services/equipment-loans#overview" },
      { label: "Export / Import Finance", href: "/services/export-import-finance#overview" },
      {
        label: "Alternate Investment Funds",
        href: "/services/alternate-investment-funds#overview",
      },
    ],
  },
];

function findProduct(slug: string): LoanProduct | undefined {
  return LOAN_PRODUCTS.find((item) => item.slug === slug);
}

export function SiteHeader() {
  const { openApplyModal } = useApplyModal();
  const headerRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);
  const [activeProductSlug, setActiveProductSlug] = useState<string>("home-loans");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isTopHidden, setIsTopHidden] = useState(false);

  const clearHoverTimers = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeAll = () => {
    clearHoverTimers();
    setOpenGroupId(null);
    setIsMobileOpen(false);
    setMobileExpanded(null);
  };

  const openGroup = (group: MegaGroup) => {
    setOpenGroupId(group.id);
    setActiveProductSlug(group.slugs[0] ?? "home-loans");
  };

  const handleNavEnter = (group: MegaGroup) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openGroupId !== null) {
      openGroup(group);
      return;
    }
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }
    openTimerRef.current = window.setTimeout(() => {
      openGroup(group);
      openTimerRef.current = null;
    }, 220);
  };

  const handleNavLeave = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  };

  const handleHeaderLeave = () => {
    handleNavLeave();
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenGroupId(null);
      closeTimerRef.current = null;
    }, 140);
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearHoverTimers();
        setOpenGroupId(null);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        clearHoverTimers();
        setOpenGroupId(null);
      }
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      clearHoverTimers();
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastY;

      if (currentY <= 40) {
        setIsTopHidden(false);
        lastY = currentY;
      } else if (delta > 10 && currentY > 120) {
        setIsTopHidden(true);
        lastY = currentY;
      } else if (delta < -10) {
        setIsTopHidden(false);
        lastY = currentY;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentGroup = MEGA_GROUPS.find((g) => g.id === openGroupId) ?? null;
  const lastGroupRef = useRef<MegaGroup>(MEGA_GROUPS[0]!);
  if (currentGroup) {
    lastGroupRef.current = currentGroup;
  }
  const renderGroup = currentGroup ?? lastGroupRef.current;
  const isMegaOpen = Boolean(currentGroup);
  const currentProducts = renderGroup.slugs
    .map((slug) => findProduct(slug))
    .filter((item): item is LoanProduct => Boolean(item));
  const featuredProduct =
    currentProducts.find((item) => item.slug === activeProductSlug) ??
    currentProducts[0] ??
    LOAN_PRODUCTS[0]!;

  const shouldHideTop = isTopHidden && !isMobileOpen;

  return (
    <div
      className={`gc-header-wrap${shouldHideTop ? " is-top-hidden" : ""}`}
      ref={headerRef}
      onMouseEnter={() => {
        if (closeTimerRef.current !== null) {
          window.clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
      }}
      onMouseLeave={handleHeaderLeave}
    >
      {/* Slim white top utility strip (slides out smoothly via transform — zero layout jump) */}
      <div className="gc-top-strip">
        <div className="container-xl gc-top-strip-inner">
          <Link href="/about" onClick={closeAll}>
            <Info size={13} aria-hidden="true" /> About Us
          </Link>
          <Link href="/why-choose-us" onClick={closeAll}>
            <ShieldCheck size={13} aria-hidden="true" /> Why Choose Us
          </Link>
          <Link href="/contact" onClick={closeAll}>
            <MapPin size={13} aria-hidden="true" /> Contact
          </Link>
          <a href={CONTACT.phoneHref} className="gc-top-phone">
            <Phone size={13} aria-hidden="true" /> Call Us
          </a>
        </div>
      </div>

      {/* Main sticky white header row */}
      <header className="gc-header">
        <div className="container-xl gc-header-inner">
          <Link href="/" className="brand-anchor" aria-label="Click4Loans home" onClick={closeAll}>
            <BrandLogo variant="dark" height={38} />
          </Link>

          {/* Desktop horizontal product nav */}
          <nav className="gc-nav" aria-label="Product navigation">
            {MEGA_GROUPS.map((group) => {
              const isActive = openGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  className={`gc-nav-btn${isActive ? " is-active" : ""}`}
                  aria-expanded={isActive}
                  onMouseEnter={() => handleNavEnter(group)}
                  onMouseLeave={handleNavLeave}
                  onClick={() => {
                    clearHoverTimers();
                    if (isActive) {
                      setOpenGroupId(null);
                    } else {
                      openGroup(group);
                    }
                  }}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    size={13}
                    className={`gc-nav-chevron${isActive ? " is-rotated" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          <div className="gc-header-actions">
            <button
              type="button"
              className="btn-header-cta"
              onClick={() => {
                closeAll();
                openApplyModal();
              }}
            >
              Enquire Now
            </button>
            <button
              className="menu-toggle"
              type="button"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen((open) => !open)}
            >
              {isMobileOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 3-Column Interactive Desktop Mega Menu (smooth open + close transitions) */}
        <div
          className={`gc-mega-backdrop${isMegaOpen ? " is-open" : ""}`}
          aria-hidden={!isMegaOpen}
        >
          <div className="container-xl">
            <div className="gc-mega-panel" role="region" aria-label={renderGroup.label}>
              {/* Column 1: Sub-products */}
              <div className="gc-mega-col gc-mega-col-left">
                {currentProducts.map((product) => {
                  const isSelected = product.slug === featuredProduct.slug;
                  return (
                    <Link
                      key={product.slug}
                      href={`/services/${product.slug}`}
                      className={`gc-mega-item${isSelected ? " is-selected" : ""}`}
                      onMouseEnter={() => setActiveProductSlug(product.slug)}
                      onClick={closeAll}
                      tabIndex={isMegaOpen ? 0 : -1}
                    >
                      <span>{product.label}</span>
                      <ArrowRight
                        size={15}
                        className={`gc-mega-item-arrow${isSelected ? " is-visible" : ""}`}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>

              {/* Column 2: Quick Links & Use Cases */}
              <div className="gc-mega-col gc-mega-col-mid" key={`mid-${renderGroup.id}`}>
                <p className="gc-mega-col-heading">{featuredProduct.label}</p>
                {renderGroup.extraLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="gc-mega-sublink"
                    onClick={closeAll}
                    tabIndex={isMegaOpen ? 0 : -1}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Column 3: Featured Preview + Real PNG Visual */}
              <div
                className="gc-mega-col gc-mega-col-preview"
                key={`preview-${featuredProduct.slug}`}
              >
                <div className="gc-mega-preview-copy">
                  <h3>{featuredProduct.label}</h3>
                  <p>{featuredProduct.description}</p>
                  <p className="gc-mega-inline-links">
                    <Link
                      href={`/services/${featuredProduct.slug}#benefits`}
                      onClick={closeAll}
                      tabIndex={isMegaOpen ? 0 : -1}
                    >
                      Key Benefits
                    </Link>
                    <span>|</span>
                    <Link
                      href={`/services/${featuredProduct.slug}#eligibility`}
                      onClick={closeAll}
                      tabIndex={isMegaOpen ? 0 : -1}
                    >
                      Eligibility
                    </Link>
                    <span>|</span>
                    <Link
                      href={`/services/${featuredProduct.slug}#documents`}
                      onClick={closeAll}
                      tabIndex={isMegaOpen ? 0 : -1}
                    >
                      Documents
                    </Link>
                    <span>|</span>
                    <Link href="/#calculator" onClick={closeAll} tabIndex={isMegaOpen ? 0 : -1}>
                      Calculator
                    </Link>
                  </p>
                  <button
                    type="button"
                    className="btn-primary gc-mega-cta"
                    onClick={() => {
                      const productId = featuredProduct.id;
                      closeAll();
                      openApplyModal(productId);
                    }}
                    tabIndex={isMegaOpen ? 0 : -1}
                  >
                    Enquire Now
                  </button>
                </div>
                <div className="gc-mega-preview-media">
                  <img
                    src={`/images/cards/${featuredProduct.slug}.png`}
                    alt={featuredProduct.label}
                    width={800}
                    height={450}
                    className="gc-mega-preview-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileOpen && (
          <div className="gc-mobile-drawer">
            <div className="container-xl gc-mobile-inner">
              {MEGA_GROUPS.map((group) => {
                const items = group.slugs
                  .map((s) => findProduct(s))
                  .filter((p): p is LoanProduct => Boolean(p));
                const isCorporate = group.id === "more";

                if (!isCorporate && items.length === 1 && items[0]) {
                  return (
                    <div className="gc-mobile-group" key={group.id}>
                      <Link
                        href={`/services/${items[0].slug}`}
                        className="gc-mobile-direct-link"
                        onClick={closeAll}
                      >
                        <span>{group.label}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  );
                }

                const expanded = mobileExpanded === group.id;
                return (
                  <div className="gc-mobile-group" key={group.id}>
                    <button
                      type="button"
                      className="gc-mobile-trigger"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : group.id)}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        size={16}
                        className={expanded ? "is-rotated" : ""}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="gc-mobile-sub">
                        {items.map((item) => (
                          <Link key={item.slug} href={`/services/${item.slug}`} onClick={closeAll}>
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="gc-mobile-links">
                <Link href="/about" onClick={closeAll}>
                  About Us
                </Link>
                <Link href="/why-choose-us" onClick={closeAll}>
                  Why Choose Us
                </Link>
                <Link href="/contact" onClick={closeAll}>
                  Contact
                </Link>
                <a href={CONTACT.phoneHref} className="gc-mobile-phone">
                  <Phone size={15} aria-hidden="true" /> Call Us
                </a>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    closeAll();
                    openApplyModal();
                  }}
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
