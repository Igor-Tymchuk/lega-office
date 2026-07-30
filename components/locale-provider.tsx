"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import type { AbstractIntlMessages } from "next-intl"
import { NextIntlClientProvider } from "next-intl"
import { routing } from "@/i18n/routing"

type Locale = (typeof routing.locales)[number]

// Explicit loaders so the bundler can create a separate chunk per language.
const LOADERS: Record<string, () => Promise<{ default: AbstractIntlMessages }>> = {
  uk: () => import("@/messages/uk.json"),
  pl: () => import("@/messages/pl.json"),
}

type LocaleContextValue = {
  locale: string
  isPending: boolean
  setLocale: (next: string) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function useLocaleSwitcher() {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    throw new Error("useLocaleSwitcher must be used inside <LocaleProvider>")
  }
  return ctx
}

function pathForLocale(locale: string) {
  return locale === routing.defaultLocale ? "/" : `/${locale}`
}

export function LocaleProvider({
  initialLocale,
  initialMessages,
  children,
}: {
  initialLocale: string
  initialMessages: AbstractIntlMessages
  children: React.ReactNode
}) {
  const [locale, setLocaleState] = useState(initialLocale)
  const [messages, setMessages] = useState(initialMessages)
  const [cache, setCache] = useState<Record<string, AbstractIntlMessages>>({
    [initialLocale]: initialMessages,
  })
  const [isPending, setIsPending] = useState(false)

  const setLocale = useCallback(
    async (next: string) => {
      if (next === locale || !LOADERS[next]) return

      const cached = cache[next]
      if (cached) {
        setMessages(cached)
        setLocaleState(next)
        return
      }

      setIsPending(true)
      try {
        const mod = await LOADERS[next]()
        setCache((prev) => ({ ...prev, [next]: mod.default }))
        setMessages(mod.default)
        setLocaleState(next)
      } finally {
        setIsPending(false)
      }
    },
    [locale, cache],
  )

  // Keep <html lang> and the URL in sync without triggering a navigation.
  useEffect(() => {
    document.documentElement.lang = locale
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`

    const target = pathForLocale(locale)
    if (window.location.pathname !== target) {
      window.history.replaceState(null, "", `${target}${window.location.hash}`)
    }
  }, [locale])

  return (
    <LocaleContext.Provider value={{ locale, isPending, setLocale: (next) => void setLocale(next) }}>
      <NextIntlClientProvider locale={locale as Locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  )
}
