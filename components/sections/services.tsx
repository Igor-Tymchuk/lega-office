"use client"

import { useTranslations } from "next-intl"
import {
  IdCard,
  Briefcase,
  FileKey,
  Car,
  CreditCard as LicenseIcon,
  Building2,
  Languages,
  FileText,
  Store,
  Users,
  Landmark,
  HeartHandshake,
  ArrowRight,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

const SERVICES = [
  { key: "residence", icon: IdCard },
  { key: "work", icon: Briefcase },
  { key: "pesel", icon: FileKey },
  { key: "vehicle", icon: Car },
  { key: "license", icon: LicenseIcon },
  { key: "office", icon: Building2 },
  { key: "translation", icon: Languages },
  { key: "letters", icon: FileText },
  { key: "jdg", icon: Store },
  { key: "family", icon: Users },
  { key: "bank", icon: Landmark },
  { key: "zus", icon: HeartHandshake },
] as const

export function Services() {
  const t = useTranslations("services")

  return (
    <section id="services" className="bg-brand-bg-2 py-20 sm:py-28">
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
          {SERVICES.map((service, i) => (
            <Reveal as="article" key={service.key} delay={(i % 3) * 90}>
              <div className="group flex h-full flex-col rounded-2xl border border-brand-border bg-brand-card p-6 transition-all hover:-translate-y-1 hover:bg-brand-hover">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold/12 text-brand-gold transition-colors group-hover:bg-brand-gold group-hover:text-brand-bg">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-brand-text">
                  {t(`items.${service.key}.title`)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">
                  {t(`items.${service.key}.text`)}
                </p>
                <a
                  href="#contacts"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold transition-colors hover:text-brand-gold-2"
                >
                  {t("cta")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
