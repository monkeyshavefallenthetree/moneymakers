"use client";

import Image from "next/image";
import { Plus, AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import {
  FIVE_COMMON_MISTAKES,
  FIVE_MYTHS_VS_REALITY,
  FIVE_THINGS_TO_KNOW,
  FOUR_STEPS,
  MANDATORY_FAQS,
} from "@/data/howItWorksData";
import { useAtelier } from "@/context/AtelierContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MotionGraphicsFlow } from "@/components/MotionGraphicsFlow";
import { DocumentChecklist } from "@/components/DocumentChecklist";

export function HowItWorksView() {
  const { lang } = useAtelier();
  const isAr = lang === "ar";

  return (
    <div className="bg-[#060605] pb-16 pt-32 sm:pt-36">
      <div className="mx-auto max-w-[90rem] space-y-6 px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          current={{
            href: "/how-it-works",
            label: { en: "How It Works", ar: "خطوات التعامل" },
          }}
        />

        <div className="relative overflow-hidden rounded-3xl border border-[#2A2518] bg-[#0B0A08] p-6 sm:p-12">
          <Image
            src="/images/mg-liquidity-ribbons.jpg"
            alt={
              isAr
                ? "مسار انسيابية تجهيز الملف البنكي"
                : "3D obsidian crystal and champagne gold orbital ribbons illustrating structured loan facilitation"
            }
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050504]/95 via-[#16130C]/82 to-[#050504]/80" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
              {isAr ? "رحلة التمويل في ٤ خطوات" : "THE 4-STEP FINANCING JOURNEY"}
            </p>
            <h1 className="font-display text-3xl font-bold leading-[1.1] text-[#F7F4EC] sm:text-5xl lg:text-6xl">
              {isAr
                ? "اعرف خطوات التقديم على التمويل من البداية للنهاية"
                : "Understand Your Financing Journey, Step by Step"}
            </h1>
            <p className="text-sm leading-relaxed text-[#E6D3A3] sm:text-base">
              {isAr
                ? "اتعرف على طريقة تجهيز وتقديم ملفك، وراجع مدى اكتمال مستنداتك من خلال ٧ فئات مختلفة، واعرف أهم النقاط اللي محتاج تراعيها قبل التقديم."
                : "Explore how we prepare and submit your application, check your document readiness across seven profiles, and learn what to consider before applying."}
            </p>
          </div>
        </div>
      </div>

      {/* Live Interactive SVG Financing Journey Engine (How It Works Variant) */}
      <MotionGraphicsFlow variant="howItWorks" />

      {/* Official 4 Steps Grid */}
      <div className="mx-auto max-w-[90rem] space-y-16 px-4 sm:px-6 lg:px-8">
        <section aria-labelledby="four-steps-heading" className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
              {isAr ? "خطوات التقديم على التمويل" : "YOUR 4-STEP FINANCING ROADMAP"}
            </p>
            <h2
              id="four-steps-heading"
              className="font-display text-3xl font-bold text-[#F7F4EC] sm:text-4xl"
            >
              {isAr
                ? "٤ خطوات واضحة من البداية للنهاية"
                : "Four Steps, Clear at Every Stage"}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FOUR_STEPS.map((st) => (
              <div
                key={st.num}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#2A2518] bg-[#12100C] p-4 sm:gap-4 sm:p-6"
              >
                <div className="space-y-2.5 sm:space-y-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8B159]/50 bg-[#16130C] text-xs font-bold text-[#D8B159] mm-tabular sm:h-10 sm:w-10">
                    {isAr ? st.arNum : st.num}
                  </span>
                  <h3 className="font-display text-base font-bold leading-snug text-[#F7F4EC] sm:text-xl">
                    {st.title[lang]}
                  </h3>
                  <p className="text-[11px] font-semibold leading-snug text-[#D8B159] sm:text-xs">
                    {st.short[lang]}
                  </p>
                  <p className="text-xs leading-relaxed text-[#B5AA92] sm:text-sm">
                    {st.detail[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7-Profile Interactive Document Readiness Checklist */}
        <DocumentChecklist />

        {/* 5 Things to Know & 5 Common Mistakes */}
        <section
          aria-labelledby="edu-guides-heading"
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          <div className="rounded-3xl border border-[#2A2518] bg-[#12100C] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D8B159]" aria-hidden="true" />
              <h2
                id="edu-guides-heading"
                className="font-display text-2xl font-bold text-[#F7F4EC]"
              >
                {isAr
                  ? "٥ حاجات مهم تعرفها قبل التقديم"
                  : "5 Things to Know Before Applying"}
              </h2>
            </div>
            <ol className="space-y-3.5">
              {FIVE_THINGS_TO_KNOW.map((item) => (
                <li
                  key={item.num}
                  className="flex gap-3.5 rounded-xl border border-[#2A2518] bg-[#0B0A08] p-4"
                >
                  <span className="font-display text-sm font-bold text-[#D8B159] mm-tabular">
                    {isAr ? item.arNum : item.num}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#F7F4EC]">
                      {item.title[lang]}
                    </p>
                    <p className="text-xs leading-relaxed text-[#B5AA92]">
                      {item.desc[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-[#2A2518] bg-[#12100C] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-5 w-5 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F7F4EC]">
                {isAr
                  ? "٥ أخطاء شائعة تجنبها قبل التقديم"
                  : "5 Common Mistakes to Avoid"}
              </h2>
            </div>
            <ol className="space-y-3.5">
              {FIVE_COMMON_MISTAKES.map((item) => (
                <li
                  key={item.num}
                  className="flex gap-3.5 rounded-xl border border-[#2A2518] bg-[#0B0A08] p-4"
                >
                  <span className="font-display text-sm font-bold text-[#FCA5A5] mm-tabular">
                    {isAr ? item.arNum : item.num}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#F7F4EC]">
                      {item.title[lang]}
                    </p>
                    <p className="text-xs leading-relaxed text-[#B5AA92]">
                      {item.desc[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5 Myths vs Reality */}
        <section aria-labelledby="myths-heading" className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
              {isAr ? "مفاهيم شائعة وحقائق" : "MYTHS VS. REALITY"}
            </p>
            <h2
              id="myths-heading"
              className="font-display text-3xl font-bold text-[#F7F4EC]"
            >
              {isAr
                ? "اعرف حقيقة التمويل البنكي"
                : "Understand the Facts About Bank Financing"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FIVE_MYTHS_VS_REALITY.map((item) => (
              <div
                key={item.myth.en}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#2A2518] bg-[#12100C] p-5"
              >
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#FCA5A5]">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isAr ? "المفهوم الشائع" : "Myth"}</span>
                  </span>
                  <p className="text-sm font-bold text-[#F7F4EC]">
                    “{item.myth[lang]}”
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-[#2A2518] pt-3">
                  <span className="text-[11px] font-bold tracking-[0.06em] text-[#D8B159]">
                    {isAr ? "الحقيقة" : "Reality"}
                  </span>
                  <p className="text-xs leading-relaxed text-[#E6D3A3]">
                    {item.reality[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6 Mandatory FAQs */}
        <section aria-labelledby="how-faq-heading" className="mx-auto max-w-4xl">
          <h2
            id="how-faq-heading"
            className="mb-6 text-center font-display text-3xl font-bold text-[#F7F4EC]"
          >
            {isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
          </h2>
          <div className="border-t border-[#2A2518]">
            {MANDATORY_FAQS.map((faq) => (
              <details key={faq.q.en} className="mm-details">
                <summary className="rounded-lg text-base transition-colors hover:text-[#D8B159] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B159] sm:text-lg">
                  <span>{faq.q[lang]}</span>
                  <span className="mm-details-plus" aria-hidden="true">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <div className="pb-5 pe-10 text-sm leading-relaxed text-[#E6D3A3]">
                  {faq.a[lang]}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
