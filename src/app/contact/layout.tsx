import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  CONTACT_JSONLD,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Request a Bank Financing Consultation in Cairo",
  description:
    "Request a bank financing consultation with Money Makers Egypt in Greater Cairo for B2C or B2B applications. Official desks only — no ID requested online.",
  path: "/contact",
  keywords: [
    "contact Money Makers Egypt",
    "book bank financing consultation Cairo",
    "corporate financing inquiry Egypt",
    "loan facilitation consultation Cairo",
    "تواصل مع Money Makers Egypt",
    "احجز استشارة تمويل بنكي القاهرة",
    "استشارة تمويل شركات وأفراد مصر",
  ],
});

const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact" },
]);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
      {children}
    </>
  );
}
