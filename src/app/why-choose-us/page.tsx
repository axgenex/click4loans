import type { Metadata } from "next";

import { WhyChooseUsPageClient } from "@/components/why-choose-us-page";

export const metadata: Metadata = {
  title: "Why Choose Us | CLICK4LOANS – Your Loan Strategist",
  description:
    "Discover why individuals and businesses choose CLICK4LOANS: 150+ trusted lenders, 30+ years expertise, Switch & Save optimization, and complete end-to-end support.",
  alternates: {
    canonical: "/why-choose-us",
  },
  openGraph: {
    title: "Why Choose Us | CLICK4LOANS – Your Loan Strategist",
    description:
      "150+ trusted lenders, 30+ years expertise, Switch & Save optimization, and complete end-to-end loan advisory support.",
    url: "/why-choose-us",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Choose Us | CLICK4LOANS",
    description: "150+ trusted lenders, 30+ years expertise, and end-to-end loan advisory support.",
  },
};

export default function WhyChooseUsPage() {
  return <WhyChooseUsPageClient />;
}
