import type { Metadata } from "next";
import {
  ABOUT_JSONLD,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Independent Bank Financing Facilitation in Cairo",
  description:
    "Founded in Cairo, Money Makers Egypt helps individuals and businesses navigate bank financing with clarity, transparency & follow-through. Not a lender.",
  path: "/about",
  keywords: [
    "about Money Makers Egypt",
    "independent financing facilitation company Cairo",
    "Cairo bank financing consultant",
    "transparent loan facilitation Egypt",
    "عن شركة Money Makers Egypt",
    "شركة مستقلة لتسهيل التمويل البنكي القاهرة",
    "استشارات التمويل البنكي في مصر",
  ],
});

const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
]);

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
      {children}
    </>
  );
}
