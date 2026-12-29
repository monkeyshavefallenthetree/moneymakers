import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  SOLUTIONS_JSONLD,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Financing Solutions — Individuals (B2C) & Businesses (B2B)",
  description:
    "Explore 8 Egyptian bank financing tracks & 12 borrower profiles: car, property, personal buyouts, SME working capital, machinery & debt restructuring.",
  path: "/financing-solutions",
  keywords: [
    "financing solutions Egypt",
    "car financing Egypt",
    "property financing Egypt",
    "personal financing and loan buyout Egypt",
    "business expansion financing Egypt",
    "commercial fleet financing Egypt",
    "medical equipment financing Egypt",
    "trade and working capital Egypt",
    "machinery financing and debt restructuring Egypt",
    "حلول التمويل البنكي مصر",
    "تمويل السيارات مصر",
    "التمويل العقاري مصر",
    "تمويل شخصي وشراء مديونية",
    "تمويل الشركات ورأس المال العامل",
  ],
});

const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Financing Solutions", path: "/financing-solutions" },
]);

export default function FinancingSolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOLUTIONS_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
      {children}
    </>
  );
}
