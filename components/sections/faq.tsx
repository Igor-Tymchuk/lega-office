"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Plus } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

const IDS = ["1", "2", "3", "4", "5"] as const

export function Faq() {
  const t = useTranslations("faq")
  const [open, setOpen] = useState<string | null>("1")

  return (
    <section id="faq" className="bg-brand-bg-2 py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
              {t("title")}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-4 text-pretty text-base leading-relaxed text-brand-text-2 sm:text-lg">
              {t("subtitle")}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {IDS.map((id, i) => {
            const isOpen = open === id
            return (
              <Reveal key={id} delay={i * 60}>
                <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-card">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-semibold text-brand-text">{t(`items.${id}.q`)}</span>
                    <Plus
                      className={cn(
                        "h-5 w-5 shrink-0 text-brand-gold transition-transform duration-300",
                        isOpen && "rotate-45",
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-brand-muted">
                        {t(`items.${id}.a`)}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
