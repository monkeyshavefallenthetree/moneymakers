import type { Metadata } from "next";
import { Amiri, Cairo, Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AtelierProvider } from "@/context/AtelierContext";
import { MotionProvider } from "@/components/MotionProvider";
import { PageTransition } from "@/components/PageTransition";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { AtelierNavbar } from "@/components/AtelierNavbar";
import { OriginalFooter } from "@/components/OriginalFooter";
import { MobileConciergeDock } from "@/components/MobileConciergeDock";
import { AtelierCaseModal } from "@/components/AtelierCaseModal";
import { AtelierCallbackModal } from "@/components/AtelierCallbackModal";
import { GuidedJourneyModal } from "@/components/GuidedJourneyModal";
import {
  CORE_KEYWORDS,
  DEFAULT_OG_IMAGE,
  GLOBAL_GRAPH_JSONLD,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-ar-serif",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-ar-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Money Makers Egypt | Bank Financing, Made Clearer.",
    template: "%s | Money Makers Egypt",
  },
  description:
    "Independent bank financing facilitation in Greater Cairo for individuals (B2C) and businesses (B2B): eligibility review, document prep & bank follow-up.",
  applicationName: SITE_NAME,
  keywords: CORE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Finance",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Money Makers Egypt | Bank Financing, Made Clearer.",
    description:
      "Your Needs. The Right Financing Options. Independent bank financing facilitation for individuals and businesses in Greater Cairo, Egypt.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_EG",
    alternateLocale: ["ar_EG"],
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Money Makers Egypt | Bank Financing, Made Clearer.",
    description:
      "Independent bank financing facilitation for individuals (B2C) and businesses (B2B) in Greater Cairo, Egypt.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${amiri.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#060605] text-[#F5F1E6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(GLOBAL_GRAPH_JSONLD) }}
        />
        <AtelierProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <AtelierNavbar />
              <main className="relative">
                <PageTransition>{children}</PageTransition>
              </main>
              <OriginalFooter />
              <MobileConciergeDock />
              <GuidedJourneyModal />
              <AtelierCaseModal />
              <AtelierCallbackModal />
            </SmoothScrollProvider>
          </MotionProvider>
        </AtelierProvider>
      </body>
    </html>
  );
}
