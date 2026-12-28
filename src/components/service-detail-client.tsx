"use client";

import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  FileText,
  Info,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useApplyModal } from "@/components/apply-modal";
import { LoanVisual } from "@/components/brochure-visuals";
import { BtCalculatorModal } from "@/components/bt-calculator-modal";
import { Reveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT, LOAN_PRODUCTS, type LoanProduct } from "@/data/site-content";

interface ServiceDetailClientProps {
  product: LoanProduct;
  related: LoanProduct[];
}

export function ServiceDetailClient({ product, related }: ServiceDetailClientProps) {
  const router = useRouter();
  const { openApplyModal } = useApplyModal();
  const [showKpiDetails, setShowKpiDetails] = useState(false);
  const [isBtOpen, setIsBtOpen] = useState(false);

  useEffect(() => {
    setShowKpiDetails(false);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setShowKpiDetails(true);
      return;
    }
    const timer = window.setTimeout(() => setShowKpiDetails(true), 650);
    return () => window.clearTimeout(timer);
  }, [product.slug]);

  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <main className="svc-exec-page">
        {/* Clean Light Corporate Split Hero */}
        <section className="svc-exec-hero">
          <div className="container-xl">
            <Link href="/#solutions" className="svc-exec-back">
              <ArrowLeft size={14} aria-hidden="true" /> Back to All Solutions
            </Link>

            <div className="svc-exec-hero-grid">
              <Reveal variant="fade-right" className="svc-exec-hero-copy">
                <span className="wcu-eyebrow">
                  <Sparkles size={13} aria-hidden="true" />{" "}
                  {product.category === "retail"
                    ? "Retail Loan Service"
                    : "Corporate Financial Solution"}
                </span>
                <h1 className="svc-exec-title">{product.label}</h1>
                <p className="svc-exec-tagline">{product.tagline}</p>
                <p className="svc-exec-desc">{product.description}</p>

                <div className="svc-exec-hero-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => openApplyModal(product.id)}
                  >
                    Enquire Now <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <a className="btn-secondary-light" href={CONTACT.phoneHref}>
                    <Phone size={15} aria-hidden="true" /> {CONTACT.phoneDisplay}
                  </a>
                </div>

                <div className={`svc-exec-bt-strip${showKpiDetails ? " is-revealed" : ""}`}>
                  <span className="svc-exec-bt-icon" aria-hidden="true">
                    <ArrowLeftRight size={17} />
                  </span>
                  <div className="svc-exec-bt-copy">
                    <span className="svc-exec-bt-tag">Switch &amp; Save</span>
                    <strong>Already have a loan?</strong>
                    <span>Transfer your loans and check the savings.</span>
                  </div>
                  <button
                    type="button"
                    className="svc-exec-bt-btn"
                    onClick={() => setIsBtOpen(true)}
                  >
                    Balance Transfer <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </Reveal>

              <Reveal
                variant="fade-left"
                delay={100}
                className={`svc-exec-kpi-card${showKpiDetails ? " is-revealed" : ""}`}
              >
                <div className="svc-exec-visual-wrap">
                  <LoanVisual slug={product.slug} className="svc-exec-visual" />
                </div>
                <div className="svc-exec-kpi-collapse">
                  <div className="svc-exec-kpi-collapse-inner">
                    <div className="svc-exec-kpi-grid">
                      <div className="svc-exec-kpi-cell">
                        <small>Loan Amount</small>
                        <strong>{product.amountRange}</strong>
                      </div>
                      <div className="svc-exec-kpi-cell">
                        <small>Repayment Period</small>
                        <strong>{product.tenureRange}</strong>
                      </div>
                      <div className="svc-exec-kpi-cell">
                        <small>Indicative Rate</small>
                        <strong className="svc-exec-kpi-accent">{product.rateFrom}</strong>
                      </div>
                      <div className="svc-exec-kpi-cell">
                        <small>Best Suited For</small>
                        <strong>{product.idealFor}</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="svc-exec-kpi-note">
                  <Info size={13} aria-hidden="true" /> {product.rateNote}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 2×2 Architectural Details Grid */}
        <section className="svc-exec-body" id="enquire">
          <div className="container-xl">
            <div className="svc-exec-grid-2x2">
              <Reveal variant="fade-up" className="svc-exec-card-wrap">
                <article id="overview" className="svc-exec-card svc-exec-anchor">
                  <div className="legal-exec-sec-head">
                    <span className="legal-exec-sec-num">01</span>
                    <h2>Overview</h2>
                  </div>
                  {product.overview.map((paragraph) => (
                    <p key={paragraph} className="svc-exec-p">
                      {paragraph}
                    </p>
                  ))}
                </article>
              </Reveal>

              <Reveal variant="fade-up" delay={60} className="svc-exec-card-wrap">
                <article id="benefits" className="svc-exec-card svc-exec-anchor">
                  <div className="legal-exec-sec-head">
                    <span className="legal-exec-sec-num">02</span>
                    <h2>Key Features &amp; Benefits</h2>
                  </div>
                  <ul className="svc-exec-check-list">
                    {product.benefits.map((benefit) => (
                      <li key={benefit}>
                        <CheckCircle2 size={17} aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>

              <Reveal variant="fade-up" delay={100} className="svc-exec-card-wrap">
                <article id="eligibility" className="svc-exec-card svc-exec-anchor">
                  <div className="legal-exec-sec-head">
                    <span className="legal-exec-sec-num">03</span>
                    <h2 className="svc-exec-icon-heading">
                      <ShieldCheck size={18} aria-hidden="true" />
                      <span>
                        {product.category === "corporate" ? "Funding Requirements" : "Eligibility"}
                      </span>
                    </h2>
                  </div>
                  <ul className="svc-exec-bullet-list">
                    {product.eligibility.map((req) => (
                      <li key={req}>{req}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>

              <Reveal variant="fade-up" delay={140} className="svc-exec-card-wrap">
                <article id="documents" className="svc-exec-card svc-exec-anchor">
                  <div className="legal-exec-sec-head">
                    <span className="legal-exec-sec-num">04</span>
                    <h2 className="svc-exec-icon-heading">
                      <FileText size={18} aria-hidden="true" />
                      <span>Indicative Documents</span>
                    </h2>
                  </div>
                  <ul className="svc-exec-bullet-list">
                    {product.documents.map((doc) => (
                      <li key={doc}>{doc}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Related Solutions */}
        <section
          className="section-block"
          style={{ background: "#ffffff", borderTop: "1px solid #e4e4e7" }}
        >
          <div className="container-xl">
            <div className="solutions-top">
              <div className="section-header">
                <p className="section-eyebrow">Explore More</p>
                <h2 className="section-title">
                  Related {product.category === "retail" ? "Retail Loan" : "Corporate Financial"}{" "}
                  Solutions
                </h2>
              </div>
              <Link href="/#solutions" className="btn-secondary-light">
                View All {LOAN_PRODUCTS.length} Solutions <ArrowRight size={15} />
              </Link>
            </div>

            <div className="solutions-scroll-rail">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="loan-card"
                  style={{ cursor: "pointer" }}
                  onClick={() => router.push(`/services/${item.slug}`)}
                >
                  <div className="loan-card-visual-wrap">
                    <LoanVisual slug={item.slug} className="loan-card-visual" />
                    <span
                      className={`loan-badge loan-badge-float ${
                        item.category === "retail" ? "loan-badge-retail" : "loan-badge-corporate"
                      }`}
                    >
                      {item.category === "retail" ? "Retail" : "Corporate"}
                    </span>
                  </div>
                  <h3>{item.label}</h3>
                  <p className="loan-card-tagline">{item.tagline}</p>
                  <div className="loan-card-footer">
                    <Link
                      href={`/services/${item.slug}`}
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
                        openApplyModal(item.id);
                      }}
                    >
                      Enquire <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <BtCalculatorModal
        isOpen={isBtOpen}
        onClose={() => setIsBtOpen(false)}
        onConnectAdvisor={(summary) =>
          openApplyModal(product.id, {
            amount: summary.amount,
            message: summary.message,
            eyebrow: "Balance Transfer Enquiry",
          })
        }
        product={product}
      />
    </div>
  );
}
