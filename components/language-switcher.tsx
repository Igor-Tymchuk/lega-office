"use client"

import { useLocaleSwitcher } from "@/components/locale-provider"
import { routing } from "@/i18n/routing"
import { cn } from "@/lib/utils"

const LABELS: Record<string, string> = {
  uk: "UA",
  pl: "PL",
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, isPending, setLocale } = useLocaleSwitcher()

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-brand-border bg-brand-bg-2/60 p-0.5",
        className,
      )}
      role="group"
      aria-label="Language switcher"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => setLocale(loc)}
          disabled={isPending}
          aria-pressed={loc === locale}
          className={cn(
            "rounded-full px-3 py-1 text-sm font-medium transition-colors",
            loc === locale
              ? "bg-brand-gold text-brand-bg"
              : "text-brand-muted hover:text-brand-gold-2",
          )}
        >
          {LABELS[loc]}
        </button>
      ))}
    </div>
  )
}
