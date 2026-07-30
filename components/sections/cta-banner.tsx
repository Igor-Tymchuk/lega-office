"use client";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function CtaBanner() {
  const t = useTranslations("ctaBanner");

  return (
    <section className="relative overflow-hidden bg-brand-card py-16 sm:py-20">
      {/* glow 1 */}
      <div className="animate-float-glow pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-brand-gold/20 blur-[140px]" />

      {/* glow 2 */}
      <div className="animate-float-glow pointer-events-none absolute -bottom-40 -left-20 h-[450px] w-[450px] rounded-full bg-brand-gold/15 blur-[120px] [animation-delay:-5s]" />

      {/* glow 3 */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_70%)]" />

      <div className="mx-auto max-w-[1280px] px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
            {t("title")}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-brand-text-2">
            {t("text")}
          </p>

          <a
            href="#contacts"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gold px-7 py-3 text-sm font-semibold text-brand-bg transition-colors hover:bg-brand-gold-2"
          >
            {t("button")}
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
