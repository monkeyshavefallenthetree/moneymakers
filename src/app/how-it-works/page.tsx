import type { Metadata } from "next";
import { FOUR_STEPS, MANDATORY_FAQS } from "@/data/howItWorksData";
import { HowItWorksView } from "@/components/pages/HowItWorksView";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "How It Works — 4-Step Financing Process, Checklist & FAQs",
  description:
    "See our 4-step Egyptian bank financing process: consultation & written scope, document checklist by profile, bank submission & follow-up until decision.",
  path: "/how-it-works",
  keywords: [
    "how bank financing works in Egypt",
    "bank loan document checklist Egypt",
    "self-employed loan documents Egypt",
    "salaried employee loan requirements Egypt",
    "SME financing document checklist Egypt",
    "خطوات التقديم على قرض بنكي مصر",
    "الأوراق المطلوبة للقرض الشخصي مصر",
    "أوراق تمويل أصحاب المهن الحرة",
  ],
});

const HOWTO_JSONLD = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Prepare and Facilitate a Bank Loan Application in Egypt with Money Makers",
  step: FOUR_STEPS.map((st, idx) => ({
    "@type": "HowToStep",
    position: idx + 1,
    name: st.title.en,
    text: st.detail.en,
  })),
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MANDATORY_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q.en,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a.en,
    },
  })),
};

const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "How It Works", path: "/how-it-works" },
]);

export default function HowItWorksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
      <HowItWorksView />
    </>
  );
}
