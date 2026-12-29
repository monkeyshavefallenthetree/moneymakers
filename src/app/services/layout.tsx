import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  SERVICES_JSONLD,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Bank Financing Facilitation Services & Fee Transparency",
  description:
    "Five bank financing facilitation services in Egypt: eligibility review, bank program matching, application prep, submission, follow-up & written fees.",
  path: "/services",
  keywords: [
    "bank financing facilitation services Egypt",
    "eligibility and credit profile review Cairo",
    "bank program matching Egypt",
    "loan application document preparation Egypt",
    "debt restructuring support Egypt",
    "facilitation fee vs bank fees Egypt",
    "خدمات تسهيل التمويل البنكي مصر",
    "تقييم الأهلية الائتمانية مصر",
    "تجهيز ملف التمويل البنكي",
    "شفافية أتعاب تسهيل التمويل",
  ],
});

const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
      {children}
    </>
  );
}
