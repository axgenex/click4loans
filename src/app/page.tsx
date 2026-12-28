import type { Metadata } from "next";

import { HomePage } from "@/components/home-page";
import { JsonLd } from "@/components/json-ld";
import { FAQ_ITEMS, SITE_URL } from "@/data/site-content";

export const metadata: Metadata = {
  title: "CLICK4LOANS – Your Loan Strategist | Retail & Corporate Loans",
  description:
    "Think of a bank, already we have a link. Explore Home Loans (7.5%*), Loan Against Property & OD (8.5%*), Car Refinance (9.5%*), Equipment Loans (10%*), Business Loans (15%*) & Corporate Finance.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CLICK4LOANS – Your One-Stop Financial Supermarket",
    description:
      "30+ years of financial expertise and 150+ trusted lenders in Chennai. my loans...my choice.",
    type: "website",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "CLICK4LOANS – Your One-Stop Financial Supermarket",
    description:
      "30+ years of financial expertise and 150+ trusted lenders in Chennai. Home Loans, Business Loans, LAP & Corporate Finance.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Page() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <HomePage />
    </>
  );
}
