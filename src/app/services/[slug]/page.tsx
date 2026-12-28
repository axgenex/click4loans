import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { ServiceDetailClient } from "@/components/service-detail-client";
import { LOAN_PRODUCTS, SITE_URL } from "@/data/site-content";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return LOAN_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = LOAN_PRODUCTS.find((item) => item.slug === slug);
  if (!product) {
    return { title: "Service Not Found | CLICK4LOANS" };
  }
  const pageUrl = `${SITE_URL}/services/${product.slug}`;
  const description = `${product.description} Amount: ${product.amountRange}, Tenure: ${product.tenureRange}, Rates: ${product.rateFrom}.`;

  return {
    title: `${product.label} | CLICK4LOANS – Your Loan Strategist`,
    description,
    alternates: {
      canonical: `/services/${product.slug}`,
    },
    openGraph: {
      title: `${product.label} | CLICK4LOANS`,
      description: product.tagline,
      type: "website",
      url: pageUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.label} | CLICK4LOANS`,
      description: product.tagline,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const product = LOAN_PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const related = LOAN_PRODUCTS.filter(
    (item) => item.category === product.category && item.slug !== product.slug,
  ).slice(0, 3);

  const serviceUrl = `${SITE_URL}/services/${product.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: product.label,
      serviceType: product.label,
      description: product.description,
      url: serviceUrl,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      audience: {
        "@type": "Audience",
        audienceType: product.idealFor,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: product.label,
          item: serviceUrl,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <ServiceDetailClient product={product} related={related} />
    </>
  );
}
