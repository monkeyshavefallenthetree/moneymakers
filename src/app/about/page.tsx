"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import { CORE_PILLARS } from "@/data/atelierData";
import { useAtelier } from "@/context/AtelierContext";

const ETHICS_POINTS = [
  {
    title: { en: "No Guaranteed Approvals", ar: "من غير وعود بالموافقة" },
    body: {
      en: "The final financing decision belongs exclusively to the lending bank. Our responsibility is to help you prepare and submit your application professionally.",
      ar: "قرار الموافقة النهائي على التمويل من اختصاص البنك المموّل فقط. دورنا إننا نساعدك تجهّز وتقدّم ملفك بشكل احترافي.",
    },
  },
  {
    title: { en: "Clear Written Fee Terms", ar: "شروط أتعاب واضحة ومكتوبة" },
    body: {
      en: "Before file preparation begins, we explain our service scope and applicable success-based fee terms in writing, separately from bank interest and charges.",
      ar: "قبل ما نبدأ تجهيز ملفك، بنوضح نطاق الخدمة وشروط الأتعاب المرتبطة بنجاحها كتابةً، بشكل منفصل عن فوائد البنك ورسومه.",
    },
  },
  {
    title: {
      en: "Protecting Your Sensitive Information",
      ar: "حماية بياناتك الحساسة",
    },
    body: {
      en: "We do not request National ID numbers, banking PINs or online banking login credentials through website forms.",
      ar: "مش بنطلب رقم بطاقتك الشخصية أو الرقم السري لحسابك البنكي أو بيانات تسجيل الدخول للخدمات البنكية من خلال نماذج الموقع.",
    },
  },
  {
    title: {
      en: "Independent Bank Program Matching",
      ar: "تقييم مستقل للبرامج البنكية",
    },
    body: {
      en: "We assess relevant bank requirements against your income, cash flow, repayment capacity and documentation to help identify suitable financing options.",
      ar: "بنراجع شروط البرامج البنكية المناسبة لدخلك وتدفقاتك النقدية وقدرتك على السداد والمستندات المتاحة، عشان نساعدك تحدد خيارات التمويل المناسبة لحالتك.",
    },
  },
];

export default function AboutPage() {
  const { lang, openCallbackModal } = useAtelier();

  return (
    <div className="bg-[#060605] text-[#F5F1E6]">
      {/* Cairo Story Hero */}
      <section className="atelier-obsidian-sheen border-b border-[#D8B159]/20 pb-16 pt-32 sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
                {lang === "ar"
                  ? "عن Money Makers Egypt | القاهرة"
                  : "ABOUT MONEY MAKERS EGYPT · CAIRO"}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F5F1E6] sm:text-6xl">
                {lang === "ar" ? (
                  <>
                    <span>بنخلي خطوات التمويل البنكي</span>{" "}
                    <span className="block text-[#D8B159]">أوضح وأسهل</span>
                  </>
                ) : (
                  <>
                    <span>Making Bank Financing</span>{" "}
                    <span className="font-serif italic block font-semibold text-[#D8B159]">
                      Easier to Navigate
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-[#F5F1E6]/82 sm:text-base">
                {lang === "ar"
                  ? "بدأت Money Makers في القاهرة بهدف تسهيل إجراءات التمويل البنكي وتوضيحها للعملاء. بنجمع بين الخبرة في تجهيز ملفات التمويل والتواصل المباشر مع كل عميل، عشان نساعد الأفراد والشركات يفهموا خياراتهم ويجهزوا مستنداتهم ويتعاملوا مع متطلبات البنوك بشكل أوضح."
                  : "Founded in Cairo, Money Makers was established to make the bank financing process clearer and more accessible. We combine professional application preparation with personalized guidance, helping individuals and businesses understand their options, organize their documents and navigate bank requirements."}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold">
                {[
                  { en: "Trustworthy", ar: "الثقة" },
                  { en: "Professional", ar: "الاحترافية" },
                  { en: "Transparent", ar: "الشفافية" },
                  { en: "Approachable", ar: "سهولة التواصل" },
                  { en: "Reliable", ar: "الاعتمادية" },
                ].map((attr, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-[#D8B159]/35 bg-[#0D0C09] px-3.5 py-1.5 text-[#E6D3A3]"
                  >
                    {attr[lang]}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 lg:col-span-6">
              <div className="relative col-span-6 h-80 overflow-hidden rounded-b-3xl rounded-t-[110px] border border-[#D8B159]/40 sm:h-96">
                <Image
                  src="/images/atelier-arch-hero.jpg"
                  alt={
                    lang === "ar"
                      ? "قوس معماري يطل على أفق القاهرة"
                      : "Architectural Cairo archway overlooking the skyline"
                  }
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-6 flex flex-col gap-4">
                <div className="relative h-44 overflow-hidden rounded-3xl border border-[#D8B159]/30 sm:h-48">
                  <Image
                    src="/images/atelier-travertine-courtyard.jpg"
                    alt={
                      lang === "ar"
                        ? "فناء الترافرتين المعماري في القاهرة"
                        : "Sunlit Cairo travertine architectural courtyard"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 overflow-hidden rounded-3xl border border-[#D8B159]/30 sm:h-44">
                  <Image
                    src="/images/flux-cairo-hq.jpg"
                    alt={
                      lang === "ar"
                        ? "مقر الشركات في القاهرة"
                        : "Modern Cairo corporate skyline"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sunlit Warm Cairo Travertine: 5 Core Values */}
      <section className="atelier-travertine-surface py-20 text-[#0B0A08] sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#544117]">
              {lang === "ar" ? "قيمنا الخمس" : "OUR FIVE CORE VALUES"}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#0B0A08] sm:text-5xl">
              {lang === "ar"
                ? "المبادئ اللي بنعتمد عليها في شغلنا"
                : "The Principles That Guide Our Work"}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-2xl border border-[#544117]/20 bg-[#F4EFE6] p-4 shadow-[0_12px_30px_rgba(6,6,5,0.05)] last:col-span-2 sm:p-6 lg:last:col-span-1"
              >
                <span className="font-serif italic text-2xl font-semibold text-[#544117] sm:text-3xl">
                  {lang === "ar" ? pillar.arIndex : pillar.index}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#0B0A08] sm:mt-4 sm:text-lg">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#403314] sm:mt-2.5">
                  {pillar.body[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Executive Leadership: Mahmoud Mansour */}
          <div className="mt-14 overflow-hidden rounded-[28px] border border-[#544117]/25 bg-[#0D0C09] text-[#F5F1E6] shadow-[0_24px_65px_rgba(6,6,5,0.18)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[340px]">
                <Image
                  src="/images/mg-advisory-handshake.jpg"
                  alt={
                    lang === "ar"
                      ? "مكتب القيادة التنفيذية لماني ميكرز مصر في القاهرة"
                      : "Money Makers Egypt executive advisory leadership desk in Cairo"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
                    {lang === "ar" ? "الإدارة التنفيذية" : "EXECUTIVE LEADERSHIP"}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-[#F5F1E6] sm:text-4xl">
                    {lang === "ar" ? "محمود منصور" : "Mahmoud Mansour"}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#E6D3A3]">
                    {lang === "ar"
                      ? "الإدارة التنفيذية وهيكلة التمويل للشركات | القاهرة"
                      : "Executive Leadership & Corporate Structuring · Cairo"}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F5F1E6]/80">
                    {lang === "ar"
                      ? "يشرف على تجهيز ملفات التمويل للشركات وإدارة العلاقات مع البنوك ومراجعة معايير جودة المستندات، سواء لطلبات الشركات أو طلبات التمويل الفردية ذات القيمة الكبيرة."
                      : "Oversees corporate financing application preparation, banking relationships and documentation quality standards for businesses and high-value individual financing applications."}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#F5F1E6]/12 pt-5">
                  <a
                    href="mailto:m.mansour@moneymakerseg.com"
                    dir="ltr"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8B159]/45 bg-[#15130E] px-5 py-2.5 text-xs font-semibold text-[#E6D3A3] transition-colors hover:border-[#D8B159] hover:text-[#F5F1E6] sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-[#D8B159]" aria-hidden="true" />
                    <span>m.mansour@moneymakerseg.com</span>
                  </a>

                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F5F1E6]/65">
                    <MapPin className="h-3.5 w-3.5 text-[#D8B159]" aria-hidden="true" />
                    <span>{lang === "ar" ? "القاهرة الكبرى، مصر" : "Greater Cairo, Egypt"}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imperial Obsidian-Bronze Velvet: Our Professional Standards */}
      <section className="atelier-velvet-surface py-20 sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#D8B159]">
                {lang === "ar" ? "معاييرنا المهنية" : "OUR PROFESSIONAL STANDARDS"}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#F5F1E6] sm:text-5xl">
                {lang === "ar"
                  ? "مبادئ ثابتة في كل تعاملاتنا"
                  : "The Standards We Stand By"}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => openCallbackModal()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D8B159] px-6 py-3 text-sm font-bold text-[#060605] transition-colors hover:bg-[#E6D3A3]"
            >
              <span>{lang === "ar" ? "تواصل مع فريقنا" : "Contact Our Team"}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ETHICS_POINTS.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-2xl border border-[#D8B159]/25 bg-[#060605]/55 p-6"
              >
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#D8B159]" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-[#F5F1E6]">{item.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F1E6]/80">
                    {item.body[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
