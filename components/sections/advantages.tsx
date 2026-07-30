"use client"

import { useTranslations } from "next-intl"
import { Award, Eye, ShieldCheck, Headphones, Zap, Globe } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function Advantages() {
  const t = useTranslations("advantages")

  const items = [
    { icon: Award, title: t("item1Title"), text: t("item1Text") },
    { icon: Eye, title: t("item2Title"), text: t("item2Text") },
    { icon: ShieldCheck, title: t("item3Title"), text: t("item3Text") },
    { icon: Headphones, title: t("item4Title"), text: t("item4Text") },
    { icon: Zap, title: t("item5Title"), text: t("item5Text") },
    { icon: Globe, title: t("item6Title"), text: t("item6Text") },
  ]

  return (
    <section id="advantages" className="bg-brand-bg-2 py-20 sm:py-28">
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

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="article" key={item.title} delay={(i % 3) * 90}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-brand-border bg-brand-card p-6 transition-colors hover:bg-brand-hover">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/12 text-brand-gold">
                  <item.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-brand-text">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
