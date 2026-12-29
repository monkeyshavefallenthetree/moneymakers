import type { Metadata } from "next";
import { SPECIALTIES } from "@/data/atelierData";
import { ADVISORY_SERVICES } from "@/data/servicesData";

export const SITE_URL = "https://moneymakerseg.com";
export const SITE_NAME = "Money Makers Egypt";

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-money-makers.png",
  width: 1200,
  height: 630,
  alt: "Money Makers Egypt — Bank Financing, Made Clearer. Individuals (B2C) & Businesses (B2B).",
};

export const CORE_KEYWORDS = [
  "Money Makers Egypt",
  "bank financing facilitation Egypt",
  "loan facilitation Cairo",
  "personal loan Egypt",
  "car financing Egypt",
  "property financing Egypt",
  "loan buyout Egypt",
  "SME financing Egypt",
  "working capital financing Cairo",
  "machinery financing Egypt",
  "business debt restructuring Egypt",
  "bank application preparation Cairo",
  "تسهيل إجراءات التمويل البنكي في مصر",
  "شركة تسهيل قروض بنكية القاهرة",
  "قرض شخصي مصر",
  "شراء مديونية قرض مصر",
  "تمويل السيارات في مصر",
  "التمويل العقاري مصر",
  "تمويل الشركات الصغيرة والمتوسطة مصر",
  "تمويل رأس المال العامل",
  "تمويل معدات المصانع",
  "إعادة هيكلة مديونيات الشركات",
];

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const fullUrl = canonicalPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`;

  return {
    title,
    description,
    keywords: [...keywords, ...CORE_KEYWORDS.slice(0, 10)],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_EG",
      alternateLocale: ["ar_EG"],
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export const GLOBAL_GRAPH_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["FinancialService", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: [
        "Money Makers — Finance Consultant",
        "موني ميكرز مصر لتسهيل إجراءات التمويل البنكي",
      ],
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/money-makers-logo.png`,
        width: 1024,
        height: 535,
      },
      image: `${SITE_URL}/images/og-money-makers.png`,
      description:
        "Money Makers Egypt is an independent bank financing facilitation company in Greater Cairo, Egypt. We help individuals (B2C) and businesses (B2B) understand relevant bank financing programs, prepare application documents, and follow up with banks. Not a bank or direct lender.",
      email: "info@moneymakerseg.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Greater Cairo",
        addressRegion: "Cairo",
        addressCountry: "EG",
      },
      areaServed: [
        { "@type": "City", name: "Cairo" },
        { "@type": "Country", name: "Egypt" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          name: "Client Advisory & Application Support",
          email: "info@moneymakerseg.com",
          areaServed: "EG",
          availableLanguage: ["English", "Arabic"],
        },
        {
          "@type": "ContactPoint",
          contactType: "sales",
          name: "Executive & Corporate Financing — Mahmoud Mansour",
          email: "m.mansour@moneymakerseg.com",
          areaServed: "EG",
          availableLanguage: ["English", "Arabic"],
        },
        {
          "@type": "ContactPoint",
          contactType: "careers",
          name: "Careers & Recruitment",
          email: "hr@moneymakerseg.com",
          areaServed: "EG",
          availableLanguage: ["English", "Arabic"],
        },
      ],
      knowsAbout: [
        "Bank financing facilitation in Egypt",
        "Personal financing and loan buyout in Egypt",
        "Car financing application preparation",
        "Property and residential financing documentation",
        "SME working capital and business expansion financing",
        "Medical equipment and industrial machinery financing",
        "Corporate debt restructuring proposal preparation",
        "تسهيل إجراءات التمويل البنكي في مصر",
        "شراء المديونية وتوحيد الأقساط البنكية",
        "تمويل الشركات الصغيرة والمتوسطة في مصر",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description:
        "Independent bank financing facilitation for individuals and businesses in Greater Cairo, Egypt.",
      inLanguage: ["en-EG", "ar-EG"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export const SOLUTIONS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Financing Solutions — Individuals & Businesses | Money Makers Egypt",
  url: `${SITE_URL}/financing-solutions`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    name: "Bank Financing Tracks in Egypt",
    numberOfItems: SPECIALTIES.length,
    itemListElement: SPECIALTIES.map((track, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "FinancialProduct",
        name: track.title.en,
        description: track.summary.en,
        category:
          track.segment === "B2C"
            ? "Individual Bank Financing Facilitation (B2C)"
            : "Business Bank Financing Facilitation (B2B)",
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  },
};

export const SERVICES_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Bank Financing Facilitation & Application Preparation",
  name: "Bank Financing Facilitation Services in Egypt",
  url: `${SITE_URL}/services`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "Egypt" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "5 Bank Financing Facilitation Services",
    itemListElement: ADVISORY_SERVICES.map((svc, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      itemOffered: {
        "@type": "Service",
        name: svc.title.en,
        description: svc.summary.en,
      },
    })),
  },
};

export const ABOUT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Money Makers Egypt",
  url: `${SITE_URL}/about`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

export const CONTACT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Money Makers Egypt",
  url: `${SITE_URL}/contact`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};
