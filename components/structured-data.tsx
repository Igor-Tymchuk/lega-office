import { getLocale, getTranslations } from "next-intl/server"

export async function StructuredData() {
  const locale = await getLocale()
  const t = await getTranslations("meta")

  const data = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "LegaOffice",
    description: t("description"),
    url: locale === "uk" ? "https://legaoffice.pl" : `https://legaoffice.pl/${locale}`,
    image: "https://legaoffice.pl/owner-hero.png",
    logo: "https://legaoffice.pl/logo-legaoffice.png",
    priceRange: "$$",
    telephone: "+48000000000",
    email: "kontakt@legaoffice.pl",
    areaServed: "PL",
    availableLanguage: ["uk", "pl"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Warszawa",
      addressCountry: "PL",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  }

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
