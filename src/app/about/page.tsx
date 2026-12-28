import type { Metadata } from "next";

import { AboutPageClient } from "@/components/about-page";

export const metadata: Metadata = {
  title: "About Us | CLICK4LOANS – Your Loan Strategist",
  description:
    "Meet Lion R. Panchatcharam and learn about CLICK4LOANS: 30+ years of financial expertise, 150+ trusted lenders, and our Chennai Loanspot office.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | CLICK4LOANS – Your Loan Strategist",
    description:
      "Meet Lion R. Panchatcharam and learn about CLICK4LOANS: 30+ years of financial expertise and 150+ trusted lenders.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | CLICK4LOANS",
    description:
      "30+ years of financial expertise, 150+ trusted lenders, and our Chennai Loanspot office.",
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
