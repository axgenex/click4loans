import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/json-ld";
import { Providers } from "@/components/providers";
import { CONTACT, FOUNDER, SITE_URL, SOCIAL_LINKS } from "@/data/site-content";
import "../styles.css";

export const viewport: Viewport = {
  themeColor: "#141416",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CLICK4LOANS – Your Loan Strategist | Chennai",
    template: "%s",
  },
  description:
    "Your one-stop financial supermarket backed by 150+ trusted lenders and 30+ years of expertise. Home Loans from 7.5%*, LAP & OD from 8.5%*, Business Loans & Corporate Finance.",
  keywords: [
    "CLICK4LOANS",
    "loan strategist Chennai",
    "home loans Chennai",
    "business loans Chennai",
    "loan against property",
    "LAP",
    "personal loan",
    "car refinance",
    "working capital loan",
    "equipment loan",
    "corporate finance India",
    "balance transfer loan",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "CLICK4LOANS – Your Loan Strategist",
    description:
      "Understanding businesses. Connecting opportunities. Building growth with CLICK4LOANS.",
    type: "website",
    url: SITE_URL,
    siteName: "CLICK4LOANS",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "CLICK4LOANS – Your Loan Strategist",
    description:
      "30+ years of financial expertise and 150+ trusted lenders in Chennai. Retail, MSME & corporate loan advisory.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "512x512", type: "image/png" }],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["FinancialService", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "CLICK4LOANS",
      alternateName: "CLICK4LOANS – Your Loan Strategist",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/opengraph-image`,
      description:
        "One-stop financial supermarket backed by 150+ trusted lenders and 30+ years of expertise offering retail, MSME, and corporate loan advisory in Chennai and across India.",
      telephone: CONTACT.phoneDisplay,
      email: CONTACT.email,
      priceRange: "₹1L – ₹100Cr+",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Shop No. 37, 1st Floor, Anna Nagar Plaza, 2nd Avenue / 2nd Main Road",
        addressLocality: "Anna Nagar, Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600040",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      founder: {
        "@type": "Person",
        name: FOUNDER.name,
        jobTitle: FOUNDER.role,
      },
      sameAs: SOCIAL_LINKS.map((item) => item.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "CLICK4LOANS",
      description: CONTACT.tagline,
      inLanguage: "en-IN",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <JsonLd data={organizationSchema} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
