"use client";

import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";

import { AnimatedCounter } from "@/components/animated-counter";
import { useApplyModal } from "@/components/apply-modal";
import { BankSwitchIllustration, LoanVisual } from "@/components/brochure-visuals";
import { EmiCalculator } from "@/components/emi-calculator";
import { HeroCarousel } from "@/components/hero-carousel";
import { Reveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  CONTACT,
  CREDIBILITY_STATS,
  FAQ_ITEMS,
  LOAN_PRODUCTS,
  PROCESS_STEPS,
  type LoanCategory,
} from "@/data/site-content";

type SolutionTab = "all" | LoanCategory;

export function HomePage() {
  const router = useRouter();
  const { openApplyModal } = useApplyModal();
  const [activeTab, setActiveTab] = useState<SolutionTab>("all");
  const [openFaq, setOpenFaq] = useState<number>(-1);
  const scrollRailRef = useRef<HTMLDivElement>(null);

  const handleTabChange = (tab: SolutionTab) => {
    setActiveTab(tab);
    scrollRailRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const scrollSolutions = (direction: "prev" | "next") => {
    const rail = scrollRailRef.current;
    if (!rail) return;
    const step = Math.max(320, rail.clientWidth * 0.72);
    rail.scrollBy({ left: direction === "next" ? step : -step, behavior: "smooth" });
  };

  const visibleProducts = useMemo(() => {
    if (activeTab === "all") return LOAN_PRODUCTS;
    return LOAN_PRODUCTS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const handleApplyEstimate = (
    productId: string,
    _amount: number,
    summary?: { amount: string; message: string },
  ) => {
    openApplyModal(productId, {
      amount: summary?.amount,
      message: summary?.message,
      eyebrow: "EMI Estimate Enquiry",
    });
  };

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" className="home-main">
        {/* Godrej Capital-inspired Full-Bleed Image Carousel */}
        <HeroCarousel />

        {/* Credibility Stats Strip */}
        <section className="pillars-strip" aria-label="Click4Loans key highlights">
          <div className="container-xl">
            <Reveal variant="fade-up" duration={600}>
              <div className="pillars-card stats-card">
                {CREDIBILITY_STATS.map((stat, idx) => (
                  <Reveal key={stat.label} variant="fade-up" delay={idx * 80} className="stat-cell">
                    <AnimatedCounter value={stat.value} className="stat-value" />
                    <h3>{stat.label}</h3>
                    <p>{stat.detail}</p>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Brand Positioning Strip */}
        <section className="brand-intro-strip" aria-labelledby="brand-intro-heading">
          <div className="container-xl">
            <div className="brand-intro-inner">
              <Reveal variant="fade-right" className="brand-intro-lead">
                <p className="brand-intro-eyebrow">
                  <span className="brand-intro-wordmark">CLICK4LOANS</span>
                  <span className="brand-intro-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="brand-intro-tagline">Your Loan Strategist.</span>
                </p>
                <h2 className="brand-intro-title" id="brand-intro-heading">
                  Funding decisions begin with understanding your business.
                </h2>
              </Reveal>

              <Reveal variant="fade-left" delay={120} className="brand-intro-body">
                <p>
                  We understand your financial requirements, structure the right funding approach
                  and connect you with suitable lending and institutional opportunities.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Single-Row Horizontal Scroll Loan Solutions */}
        <section className="section-block" id="solutions" aria-labelledby="solutions-heading">
          <div className="container-xl">
            <div className="solutions-top">
              <Reveal variant="fade-right" className="section-header">
                <p className="section-eyebrow">One-Stop Financial Supermarket</p>
                <h2 className="section-title" id="solutions-heading">
                  Retail &amp; Corporate Loan Solutions.
                </h2>
                <p className="section-subtitle">
                  Explore dedicated pages with eligibility checklists, features, ticket ranges, and
                  indicative starting rates.
                </p>
              </Reveal>

              <Reveal variant="fade-left" delay={120} className="solutions-controls-row">
                <div className="tab-switcher" role="tablist" aria-label="Filter loan categories">
                  {(
                    [
                      { key: "all", label: "All", count: LOAN_PRODUCTS.length },
                      {
                        key: "retail",
                        label: "Retail",
                        count: LOAN_PRODUCTS.filter((p) => p.category === "retail").length,
                      },
                      {
                        key: "corporate",
                        label: "Corporate",
                        count: LOAN_PRODUCTS.filter((p) => p.category === "corporate").length,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.key}
                      className={`tab-btn${activeTab === tab.key ? " is-active" : ""}`}
                      onClick={() => handleTabChange(tab.key)}
                    >
                      <span>{tab.label}</span>
                      <span className="tab-count">{tab.count}</span>
                    </button>
                  ))}
                </div>

                <div className="scroll-nav-btns" aria-label="Scroll loan solutions">
                  <button
                    type="button"
                    className="scroll-nav-btn"
                    onClick={() => scrollSolutions("prev")}
                    aria-label="Scroll left"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="scroll-nav-btn"
                    onClick={() => scrollSolutions("next")}
                    aria-label="Scroll right"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade-up" delay={140}>
              <div className="solutions-scroll-rail" ref={scrollRailRef}>
                {visibleProducts.map((product) => (
                  <article
                    key={product.id}
                    id={product.id}
                    className={`loan-card${
                      product.category === "corporate" ? " loan-card-corporate" : ""
                    }`}
                    style={{ cursor: "pointer" }}
                    onClick={() => router.push(`/services/${product.slug}`)}
                  >
                    <div className="loan-card-visual-wrap">
                      <LoanVisual slug={product.slug} className="loan-card-visual" />
                      <span
                        className={`loan-badge loan-badge-float ${
                          product.category === "retail"
                            ? "loan-badge-retail"
                            : "loan-badge-corporate"
                        }`}
                      >
                        {product.category === "retail" ? "Retail" : "Corporate"}
                      </span>
                    </div>

                    <h3>{product.label}</h3>
                    <p className="loan-card-tagline">{product.tagline}</p>

                    <div className="loan-card-footer">
                      <Link
                        href={`/services/${product.slug}`}
                        className="loan-details-link"
                        onClick={(event) => event.stopPropagation()}
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        className="loan-inquire-btn"
                        onClick={(event) => {
                          event.stopPropagation();
                          openApplyModal(product.id);
                        }}
                      >
                        Enquire <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Switch & Save Spotlight Banner */}
        <section className="switch-save-section" aria-labelledby="switch-heading">
          <div className="container-xl">
            <Reveal variant="zoom-in" duration={700}>
              <div className="switch-save-card switch-save-with-visual">
                <Reveal variant="fade-right" delay={120} className="switch-save-copy">
                  <span className="switch-save-eyebrow">Already have a loan?</span>
                  <h2 id="switch-heading">Switch &amp; Save — make your money work harder.</h2>
                  <p>
                    Upgrade your home loan, car loan, or existing business facility. We help you
                    unlock better rates, reduce monthly EMIs, and consolidate debt smoothly across
                    our 150+ lender network.
                  </p>
                  <div className="switch-save-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => openApplyModal("home-loans")}
                    >
                      Review My Loan <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    <a className="btn-secondary-dark" href={CONTACT.phoneHref}>
                      <Phone size={15} aria-hidden="true" /> Call Us
                    </a>
                  </div>
                </Reveal>
                <Reveal variant="fade-left" delay={200} className="switch-save-visual">
                  <BankSwitchIllustration className="switch-save-svg" />
                </Reveal>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Interactive EMI Calculator */}
        <section
          className="section-block section-subtle"
          id="calculator"
          aria-labelledby="calculator-heading"
        >
          <div className="container-xl">
            <Reveal variant="fade-up" className="section-header section-header-centered">
              <p className="section-eyebrow">Interactive Planning Tool</p>
              <h2 className="section-title" id="calculator-heading">
                Estimate your EMI before you apply.
              </h2>
              <p className="section-subtitle">
                Pre-loaded with CLICK4LOANS brochure starting rates for Home Loans (7.5%*), LAP
                &amp; OD (8.5%*), Car Refinance (9.5%*), Equipment Loans (10%*), and Business Loans
                (15%*).
              </p>
            </Reveal>

            <Reveal variant="zoom-in" delay={140} duration={700}>
              <EmiCalculator onApplyEstimate={handleApplyEstimate} />
            </Reveal>
          </div>
        </section>

        {/* 4-Step Process */}
        <section className="section-block" id="process" aria-labelledby="process-heading">
          <div className="container-xl">
            <Reveal variant="fade-up" className="section-header section-header-centered">
              <p className="section-eyebrow">How We Work</p>
              <h2 className="section-title" id="process-heading">
                From one call to final disbursement.
              </h2>
              <p className="section-subtitle">
                Simple, structured guidance designed to save your time and match you with the right
                lender on the first attempt.
              </p>
            </Reveal>

            <div className="process-grid">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} variant="fade-up" delay={idx * 90}>
                  <article className="process-step" style={{ height: "100%" }}>
                    <span className="process-badge">{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="section-block section-subtle" id="faq" aria-labelledby="faq-heading">
          <div className="container-xl faq-layout">
            <Reveal variant="fade-right" className="section-header">
              <p className="section-eyebrow">Common Questions</p>
              <h2 className="section-title" id="faq-heading">
                Clear answers before you reach out.
              </h2>
              <p className="section-subtitle">
                Everything you need to know about our lender network, ticket ranges, Switch &amp;
                Save transfers, and Loanspot branches.
              </p>
              <div className="faq-cta-row">
                <a className="btn-secondary-light" href={CONTACT.phoneHref}>
                  <Phone size={15} aria-hidden="true" /> Call Us
                </a>
                <button type="button" className="btn-primary" onClick={() => openApplyModal()}>
                  Request a Callback <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <Reveal key={item.question} variant="fade-up" delay={idx * 70}>
                    <div className={`faq-item${isOpen ? " is-open" : ""}`}>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{item.question}</span>
                        <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
                      </button>
                      {isOpen && <div className="faq-panel">{item.answer}</div>}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
