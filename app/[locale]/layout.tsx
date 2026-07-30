import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { routing } from "@/i18n/routing";
import { LocaleProvider } from "@/components/locale-provider";
import { StructuredData } from "@/components/structured-data";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

const SITE_URL = "https://legaoffice.pl";

export const viewport: Viewport = {
  themeColor: "#00154a",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    generator: "v0.app",
    applicationName: "LegaOffice",
    keywords: [
      "LegaOffice",
      "karta pobytu",
      "карта побиту",
      "legalizacja pobytu",
      "легалізація в Польщі",
      "ZUS",
      "PESEL",
      "rejestracja pojazdu",
      "wymiana prawa jazdy",
    ],
    alternates: {
      canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
      languages: {
        uk: "/",
        pl: "/pl",
      },
    },
    openGraph: {
      type: "website",
      siteName: "LegaOffice",
      title: t("ogTitle"),
      description: t("ogDescription"),
      locale: locale === "uk" ? "uk_UA" : "pl_PL",
      url:
        locale === routing.defaultLocale ? SITE_URL : `${SITE_URL}/${locale}`,
      images: [
        { url: "/owner-hero.png", width: 1200, height: 630, alt: "LegaOffice" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
      images: ["/owner-hero.png"],
    },
    icons: {
      icon: "/favicon.svg",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} dark`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <LocaleProvider initialLocale={locale} initialMessages={messages}>
          {children}
          <StructuredData />
        </LocaleProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
