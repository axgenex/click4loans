import { FileText, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Terms & Conditions | CLICK4LOANS",
  description:
    "Terms and conditions governing use of the CLICK4LOANS website and indicative loan estimates.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions | CLICK4LOANS",
    description:
      "Terms and conditions governing use of the CLICK4LOANS website and indicative loan estimates.",
    url: "/terms",
    type: "website",
  },
};

const SECTIONS = [
  {
    id: "role",
    num: "01",
    title: "Advisory & Facilitation Role",
    body: "CLICK4LOANS acts as a loan strategist and financial consultancy platform connecting prospective retail and corporate borrowers with banks, NBFCs, and institutional lenders. Final credit underwriting, approval, sanction, and disbursement decisions rest solely with the respective lender.",
  },
  {
    id: "estimates",
    num: "02",
    title: "Indicative Rates, Amounts & EMI Estimates",
    body: "All loan ranges, tenures, starting interest rates (e.g. Home Loans from 7.5%*, LAP & OD from 8.5%*, Car Refinance from 9.5%*, Equipment Loans from 10%*, Business Loans from 15%*), and EMI calculator figures are indicative planning estimates. All offers are subject to income profile, property/car profile, CIBIL and CMR scores, and prevailing lender policies.",
  },
  {
    id: "accuracy",
    num: "03",
    title: "Accuracy of Submitted Details",
    body: "Users agree to provide accurate and truthful information when making enquiries so our advisory team can offer meaningful guidance.",
  },
  {
    id: "ip",
    num: "04",
    title: "Intellectual Property",
    body: `All branding, logos, text, and original content displayed on ${CONTACT.websiteDisplay} belong to CLICK4LOANS unless otherwise noted.`,
  },
  {
    id: "contact",
    num: "05",
    title: "Contact Us",
    body: null,
  },
];

export default function TermsPage() {
  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <main className="legal-exec-page">
        <section className="legal-exec-hero">
          <div className="container-xl legal-exec-hero-inner">
            <Reveal variant="fade-up">
              <div className="legal-exec-top-row">
                <span className="wcu-eyebrow" style={{ marginBottom: 0 }}>
                  <FileText size={13} aria-hidden="true" /> Legal Documentation
                </span>
                <div className="legal-exec-tabs" role="tablist" aria-label="Legal pages">
                  <Link href="/privacy-policy" className="legal-exec-tab">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="legal-exec-tab is-active">
                    Terms &amp; Conditions
                  </Link>
                </div>
              </div>

              <h1 className="legal-exec-title">Terms &amp; Conditions</h1>
              <p className="legal-exec-meta">
                Last updated: December 2026 &nbsp;·&nbsp; CLICK4LOANS
              </p>
            </Reveal>
          </div>
        </section>

        <section className="legal-exec-content">
          <div className="container-xl legal-exec-grid">
            <aside className="legal-exec-sidebar">
              <div className="legal-exec-toc">
                <div className="legal-exec-toc-label">On this page</div>
                <nav aria-label="Terms and conditions sections">
                  {SECTIONS.map((sec) => (
                    <a key={sec.id} href={`#${sec.id}`} className="legal-exec-toc-link">
                      <span>{sec.num}</span>
                      <span>{sec.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="legal-exec-help">
                <div className="legal-exec-help-title">Questions?</div>
                <p>Reach our advisory desk directly regarding these terms.</p>
                <div className="legal-exec-help-links">
                  <a href={CONTACT.emailHref}>
                    <Mail size={14} aria-hidden="true" /> {CONTACT.email}
                  </a>
                  <a href={CONTACT.phoneHref}>
                    <Phone size={14} aria-hidden="true" /> {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </aside>

            <Reveal variant="fade-up" delay={80} className="legal-exec-card">
              {SECTIONS.map((sec) => (
                <article key={sec.id} id={sec.id} className="legal-exec-section">
                  <div className="legal-exec-sec-head">
                    <span className="legal-exec-sec-num">{sec.num}</span>
                    <h2>{sec.title}</h2>
                  </div>
                  {sec.body ? (
                    <p>{sec.body}</p>
                  ) : (
                    <p>
                      Questions regarding these terms may be sent to{" "}
                      <a href={CONTACT.emailHref}>{CONTACT.email}</a> or{" "}
                      <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
                    </p>
                  )}
                </article>
              ))}
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
