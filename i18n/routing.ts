import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["uk", "pl"],
  defaultLocale: "uk",
  localePrefix: "as-needed",
})
