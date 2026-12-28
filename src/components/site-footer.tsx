import { Mail, Phone } from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { SocialIcon } from "@/components/social-icons";
import { CONTACT, LOAN_PRODUCTS, SOCIAL_LINKS } from "@/data/site-content";

const retailItems = LOAN_PRODUCTS.filter((item) => item.category === "retail");
const corporateItems = LOAN_PRODUCTS.filter((item) => item.category === "corporate");

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-xl">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link href="/" className="brand-anchor" aria-label="Click4Loans home">
              <BrandLogo variant="light" height={34} />
            </Link>
            <p className="footer-brand-desc">
              {CONTACT.subtitle}. Retail &amp; corporate loan advisory in Chennai.
            </p>
            <div className="footer-socials" aria-label="Contact and social media links">
              <a
                href={CONTACT.phoneHref}
                className="footer-social-link"
                aria-label={`Call ${CONTACT.phoneDisplay}`}
                title={`Call ${CONTACT.phoneDisplay}`}
              >
                <Phone size={15} aria-hidden="true" />
              </a>
              <a
                href={CONTACT.emailHref}
                className="footer-social-link"
                aria-label={`Email ${CONTACT.email}`}
                title={`Email ${CONTACT.email}`}
              >
                <Mail size={15} aria-hidden="true" />
              </a>
              <span className="footer-sep" aria-hidden="true">
                |
              </span>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon label={social.label} size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Retail Loans</h4>
            <ul>
              {retailItems.map((item) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Corporate Finance</h4>
            <ul>
              {corporateItems.map((item) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/why-choose-us">Why Choose Us</Link>
              </li>
              <li>
                <Link href="/#calculator">EMI Calculator</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer-disclaimer-line">
          *Rates, amounts, tenures, and EMI figures are indicative and subject to income profile,
          asset profile, CIBIL/CMR scores, and final lender appraisal.
        </p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CLICK4LOANS. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
