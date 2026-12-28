import { ArrowUpRight, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import type { Metadata } from "next";

import { ConsultationForm } from "@/components/consultation-form";
import { Reveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SocialIcon } from "@/components/social-icons";
import { CONTACT, OFFICE_LOCATIONS, SOCIAL_LINKS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contact Us | CLICK4LOANS – Chennai Loanspot",
  description:
    "Reach CLICK4LOANS by phone (+91 98400 12399), email (sales@click4loans.in), or visit our Chennai Loanspot office.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | CLICK4LOANS – Chennai Loanspot",
    description:
      "Call +91 98400 12399, email sales@click4loans.in, or visit our Anna Nagar Loanspot office in Chennai.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | CLICK4LOANS",
    description: "Reach CLICK4LOANS in Anna Nagar, Chennai for retail & corporate loan advisory.",
  },
};

const DIRECT_CHANNELS = [
  {
    label: "Primary Advisory Desk",
    value: CONTACT.phoneDisplay,
    href: CONTACT.phoneHref,
    icon: "phone" as const,
  },
  {
    label: "General & Sales Email",
    value: CONTACT.email,
    href: CONTACT.emailHref,
    icon: "mail" as const,
  },
];

export default function ContactPage() {
  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <main>
        <section className="contact-exec-section">
          <div className="container-xl contact-exec-grid">
            {/* Left: Heading + Direct Contact Grid + Office Cards */}
            <Reveal variant="fade-right" className="contact-exec-info">
              <span className="wcu-eyebrow">
                <Sparkles size={13} aria-hidden="true" /> Contact CLICK4LOANS
              </span>
              <h1 className="contact-exec-title">
                Reach us—we&apos;re
                <span className="contact-exec-title-accent">ready when you are.</span>
              </h1>
              <p className="contact-exec-desc">
                Call our advisory desk, email your requirement, or visit our office in Anna Nagar,
                Chennai.
              </p>

              <div className="contact-exec-channels">
                {DIRECT_CHANNELS.map((item) => (
                  <a key={item.label} href={item.href} className="contact-exec-channel">
                    <span className="contact-exec-icon">
                      {item.icon === "phone" ? (
                        <Phone size={16} aria-hidden="true" />
                      ) : (
                        <Mail size={16} aria-hidden="true" />
                      )}
                    </span>
                    <div className="contact-exec-channel-text">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </div>
                    <ArrowUpRight size={15} className="contact-exec-arrow" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="contact-exec-offices">
                {OFFICE_LOCATIONS.map((office) => (
                  <a
                    key={office.id}
                    href={office.mapQuery}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-exec-office"
                  >
                    <div className="contact-exec-office-head">
                      <span className="contact-exec-office-label">
                        <MapPin size={14} aria-hidden="true" /> {office.label}
                      </span>
                      <ArrowUpRight size={14} className="contact-exec-arrow" aria-hidden="true" />
                    </div>
                    <p>{office.addressLines.join(" ")}</p>
                    {(office.landmark || office.note) && (
                      <small>{office.landmark ?? office.note}</small>
                    )}
                  </a>
                ))}
              </div>

              {SOCIAL_LINKS.length > 0 && (
                <div className="contact-exec-socials" aria-label="Social media links">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-exec-social-pill"
                      aria-label={social.label}
                      title={social.label}
                    >
                      <SocialIcon label={social.label} size={17} />
                    </a>
                  ))}
                </div>
              )}
            </Reveal>

            {/* Right: Elevated Enquiry Form Card */}
            <Reveal variant="fade-left" delay={100} className="contact-exec-form-wrap">
              <div className="contact-exec-form-card">
                <div className="contact-exec-form-head">
                  <h2>Send a Quick Enquiry</h2>
                  <p>Select your loan requirement and our team will respond promptly.</p>
                </div>
                <ConsultationForm selectedProductId="home-loans" compact />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
