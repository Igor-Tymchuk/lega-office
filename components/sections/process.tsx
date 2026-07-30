"use client"

import { useTranslations } from "next-intl"
import { PhoneCall, Search, FileCheck2, CheckCircle2 } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function Process() {
  const t = useTranslations("process")

  const steps = [
    { icon: PhoneCall, title: t("step1Title"), text: t("step1Text") },
    { icon: Search, title: t("step2Title"), text: t("step2Text") },
    { icon: FileCheck2, title: t("step3Title"), text: t("step3Text") },
    { icon: CheckCircle2, title: t("step4Title"), text: t("step4Text") },
  ]

  return (
    <section id="process" className="bg-brand-bg py-20 sm:py-28">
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

        <ol className="relative mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100}>
              <div className="relative h-full rounded-2xl border border-brand-border bg-brand-card p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold/12 text-brand-gold">
                    <step.icon className="h-6 w-6" />
                  </span>
                  <span className="text-4xl font-bold text-brand-hover">{`0${i + 1}`}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-brand-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
