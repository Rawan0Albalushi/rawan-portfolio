import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Cormorant_Garamond, Outfit, IBM_Plex_Sans_Arabic } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { LOCALE_COOKIE, localeBootScript, localeDir, parseLocale } from "@/lib/i18n/locale";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffdf9",
};

export const metadata: Metadata = {
  title: {
    default: "Rawan Albalushi | Software Quality Assurance Engineer",
    template: "%s | Rawan Albalushi",
  },
  description:
    "Rawan Albalushi is a Software Quality Assurance Engineer and developer in Oman, working on requirements analysis, functional and API testing, and Laravel backend development for web and mobile products.",
  keywords: [
    "Rawan Albalushi",
    "روان البلوشية",
    "Software Quality Assurance Engineer",
    "Software Engineer",
    "Software QA",
    "Quality Assurance",
    "Software Development",
    "Oman",
  ],
  authors: [{ name: "Rawan Albalushi" }],
  openGraph: {
    title: "Rawan Albalushi | Software Quality Assurance Engineer",
    description:
      "Software QA engineer and developer in Oman. I build and test web and mobile applications, from requirements to release.",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_OM",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const dir = localeDir(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${cormorant.variable} ${outfit.variable} ${ibmPlexArabic.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-soft-white text-charcoal font-body">
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:start-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-burgundy focus:text-soft-white focus:rounded-sm"
        >
          Skip to main content
        </a>
        <Providers initialLocale={locale}>{children}</Providers>
      </body>
    </html>
  );
}
