"use client"

import { useTranslations } from "next-intl"
import { UserCheck, ShieldCheck, MessageSquareText, LifeBuoy } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function About() {
  const t = useTranslations("about")

  const cards = [
    { icon: UserCheck, title: t("card1Title"), text: t("card1Text") },
    { icon: ShieldCheck, title: t("card2Title"), text: t("card2Text") },
    { icon: MessageSquareText, title: t("card3Title"), text: t("card3Text") },
    { icon: LifeBuoy, title: t("card4Title"), text: t("card4Text") },
  ]

  return (
    <section id="about" className="bg-brand-bg-2 py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
              {t("title")}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-5 text-pretty text-base leading-relaxed text-brand-text-2 sm:text-lg">
              {t("lead")}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <Reveal as="article" key={card.title} delay={i * 90}>
              <div className="group h-full rounded-2xl border border-brand-border bg-brand-card p-6 transition-colors hover:bg-brand-hover">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold/12 text-brand-gold">
                  <card.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-brand-text">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{card.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
