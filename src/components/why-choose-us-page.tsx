"use client";

import { ArrowRight, CheckCircle2, Minus, Phone, Sparkles } from "lucide-react";
import Link from "next/link";

import { AnimatedCounter } from "@/components/animated-counter";
import { useApplyModal } from "@/components/apply-modal";
import { Reveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT, CREDIBILITY_STATS, WHY_US_ITEMS } from "@/data/site-content";

const COMPARISON_ROWS = [
  {
    aspect: "Lender Access",
    direct: "Limited to one bank's internal products",
    withUs: "Compare suitable options across 150+ banks & NBFCs",
  },
  {
    aspect: "Credit Profile Protection",
    direct: "Applying to many banks triggers multiple inquiries",
    withUs: "Structured matching helps avoid unnecessary inquiries",
  },
  {
    aspect: "Documentation & Follow-Up",
    direct: "Self-managed visits, paperwork, and bank calls",
    withUs: "End-to-end file preparation & lender coordination",
  },
  {
    aspect: "Existing Loan Optimization",
    direct: "Continue paying older higher interest rates",
    withUs: "Switch & Save review for balance transfers & top-ups",
  },
];

export function WhyChooseUsPageClient() {
  const { openApplyModal } = useApplyModal();

  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <main>
        {/* Clean Light Corporate Split Hero */}
        <section className="wcu-hero">
          <div className="container-xl wcu-hero-grid">
            <Reveal variant="fade-right" className="wcu-hero-copy">
              <span className="wcu-eyebrow">
                <Sparkles size={13} aria-hidden="true" /> Why Choose CLICK4LOANS
              </span>
              <h1 className="wcu-hero-title">{CONTACT.bankLinkLine}</h1>
              <p className="wcu-hero-desc">
                Forget visiting every bank or dialing every number. One call connects you to 150+
                trusted lenders and corporates—guided by three decades of structured financial
                advisory.
              </p>

              <div className="wcu-hero-actions">
                <button type="button" className="btn-primary" onClick={() => openApplyModal()}>
                  Speak to an Advisor <ArrowRight size={16} aria-hidden="true" />
                </button>
                <a href={CONTACT.phoneHref} className="btn-secondary-light">
                  <Phone size={15} aria-hidden="true" /> {CONTACT.phoneDisplay}
                </a>
              </div>
            </Reveal>

            <Reveal variant="fade-left" delay={100} className="wcu-metrics-card">
              <div className="wcu-metrics-head">Track Record at a Glance</div>
              <div className="wcu-metrics-grid">
                {CREDIBILITY_STATS.map((stat) => (
                  <div className="wcu-metric-cell" key={stat.label}>
                    <AnimatedCounter value={stat.value} className="wcu-metric-value" />
                    <strong>{stat.label}</strong>
                    <span>{stat.detail}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Core Advantages Grid */}
        <section className="section-block">
          <div className="container-xl">
            <Reveal variant="fade-up" className="section-header section-header-centered">
              <p className="section-eyebrow">Our Advisory Edge</p>
              <h2 className="section-title">Built to simplify every funding decision.</h2>
              <p className="section-subtitle">
                Honest comparison, prepared documentation, and direct lender access for both retail
                borrowers and corporate teams.
              </p>
            </Reveal>

            <div className="wcu-advantages-grid">
              {WHY_US_ITEMS.map((item, idx) => (
                <Reveal key={item.index} variant="fade-up" delay={idx * 70}>
                  <article className="wcu-advantage-card">
                    <span className="wcu-advantage-num">{item.index}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Direct vs CLICK4LOANS Comparison */}
        <section className="section-block section-subtle">
          <div className="container-xl">
            <Reveal variant="fade-up" className="section-header section-header-centered">
              <p className="section-eyebrow">Smarter Approach</p>
              <h2 className="section-title">Applying directly vs. working with CLICK4LOANS.</h2>
            </Reveal>

            <Reveal variant="fade-up" delay={100}>
              <div className="wcu-compare-wrap">
                <div className="wcu-compare-head">
                  <div>What Matters</div>
                  <div>Going Direct to One Bank</div>
                  <div className="wcu-compare-brand-col">With CLICK4LOANS</div>
                </div>
                {COMPARISON_ROWS.map((row) => (
                  <div className="wcu-compare-row" key={row.aspect}>
                    <div className="wcu-compare-aspect">{row.aspect}</div>
                    <div className="wcu-compare-direct">
                      <Minus size={14} aria-hidden="true" />
                      <span>{row.direct}</span>
                    </div>
                    <div className="wcu-compare-ours">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{row.withUs}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="section-block">
          <div className="container-xl">
            <Reveal variant="fade-up">
              <div className="wcu-cta-bar" style={{ marginTop: 0 }}>
                <div>
                  <h3>Ready to compare your loan options?</h3>
                  <p>
                    Explore all 11 Retail &amp; Corporate solutions—subject to income profile,
                    property/asset profile, CIBIL and CMR scores.
                  </p>
                </div>
                <div className="wcu-cta-bar-actions">
                  <button type="button" className="btn-primary" onClick={() => openApplyModal()}>
                    Enquire Now <ArrowRight size={15} aria-hidden="true" />
                  </button>
                  <Link href="/#solutions" className="btn-secondary-light">
                    View All Solutions
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
