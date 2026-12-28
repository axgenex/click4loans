"use client";

import { Mail, Phone, Sparkles } from "lucide-react";

import { Reveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT, FOUNDER } from "@/data/site-content";

export function AboutPageClient() {
  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <main>
        {/* Single-Viewport Founder & Vision Showcase */}
        <section className="about-founder-section">
          <div className="container-xl about-founder-grid">
            <Reveal variant="fade-right" className="about-founder-media">
              <div className="about-founder-frame">
                <img
                  className="about-founder-photo"
                  src="/images/click4loans-advisory.png"
                  alt={`${FOUNDER.name} — ${FOUNDER.role}`}
                  width={1200}
                  height={900}
                />
              </div>
              <blockquote className="about-founder-quote">
                <p>&ldquo;{FOUNDER.quote}&rdquo;</p>
              </blockquote>
            </Reveal>

            <Reveal variant="fade-left" delay={100} className="about-founder-copy">
              <span className="wcu-eyebrow">
                <Sparkles size={13} aria-hidden="true" /> Founder &amp; Vision
              </span>
              <h1 className="about-founder-name">{FOUNDER.name}</h1>
              <p className="about-founder-role">{FOUNDER.role}</p>

              <p className="about-founder-bio">{FOUNDER.bio}</p>
              <p className="about-founder-bio">
                Building a successful business takes more than finance—it takes honest guidance,
                structured preparation, and the right lender relationship at every stage. That is
                why clients trust us as their one-stop financial supermarket, from first home loans
                to ₹100 Crore+ corporate capital requirements.
              </p>

              <div className="about-founder-actions">
                <a className="btn-primary" href={CONTACT.phoneHref}>
                  <Phone size={15} aria-hidden="true" /> {CONTACT.phoneDisplay}
                </a>
                <a className="btn-secondary-light" href={CONTACT.emailHref}>
                  <Mail size={15} aria-hidden="true" /> {CONTACT.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
