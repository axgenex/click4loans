import { Mail, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy | CLICK4LOANS",
  description: "Privacy Policy explaining how CLICK4LOANS handles enquiry and contact information.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | CLICK4LOANS",
    description:
      "Privacy Policy explaining how CLICK4LOANS handles enquiry and contact information.",
    url: "/privacy-policy",
    type: "website",
  },
};

const SECTIONS = [
  {
    id: "information",
    num: "01",
    title: "Information You Share",
    body: "When you contact CLICK4LOANS via phone, email, or our enquiry forms, you may share details such as your name, phone number, email address, city, approximate loan requirement, and preferred financial solution.",
  },
  {
    id: "usage",
    num: "02",
    title: "How We Use Your Information",
    body: "We use the details you choose to share solely to respond to your enquiry, understand your financing needs, explain suitable loan or corporate funding options, and coordinate documentation or lender discussions with your consent.",
  },
  {
    id: "sharing",
    num: "03",
    title: "Sharing With Lenders & Partners",
    body: "CLICK4LOANS does not sell your personal contact information. Relevant financial details are shared with banks, NBFCs, or institutional funding partners only when you explicitly proceed with an application or request assessment.",
  },
  {
    id: "third-party",
    num: "04",
    title: "Third-Party Communication Tools",
    body: "Links such as Google Maps, email clients, and social media platforms are governed by their respective privacy policies. Please avoid sending sensitive ID copies or confidential financial statements until instructed during a verified consultation.",
  },
  {
    id: "contact",
    num: "05",
    title: "Contact for Privacy Questions",
    body: null,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <main className="legal-exec-page">
        <section className="legal-exec-hero">
          <div className="container-xl legal-exec-hero-inner">
            <Reveal variant="fade-up">
              <div className="legal-exec-top-row">
                <span className="wcu-eyebrow" style={{ marginBottom: 0 }}>
                  <ShieldCheck size={13} aria-hidden="true" /> Legal Documentation
                </span>
                <div className="legal-exec-tabs" role="tablist" aria-label="Legal pages">
                  <Link href="/privacy-policy" className="legal-exec-tab is-active">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="legal-exec-tab">
                    Terms &amp; Conditions
                  </Link>
                </div>
              </div>

              <h1 className="legal-exec-title">Privacy Policy</h1>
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
                <nav aria-label="Privacy policy sections">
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
                <p>Reach our advisory desk directly regarding your data or privacy.</p>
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
                      For any questions about your information, write to us at{" "}
                      <a href={CONTACT.emailHref}>{CONTACT.email}</a> or call{" "}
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
