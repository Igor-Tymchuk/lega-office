"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Check, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function Hero() {
  const t = useTranslations("hero");
  const trust = [t("trust1"), t("trust2"), t("trust3"), t("trust4")];

  return (
    <section id="hero" className="relative overflow-hidden bg-brand-bg">
      <div className="mx-auto grid min-h-[640px] max-w-[1280px] ">
        {/* Right - text content */}
        <div className="relative flex justify-end px-4 py-14 sm:px-8 lg:py-20 lg:pl-12 lg:pr-8 w-full  bg-[url('/owner-hero.png')] ">
          {/* soft gold glow accent */}

          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-bg" />

          <div className="pointer-events-none absolute -right-20 top-1/3 -z-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl" />

          <div className="relative z-10">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-bg-2/60 px-4 py-1.5 text-sm font-medium text-brand-gold-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                {t("badge")}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 flex items-center gap-3 text-4xl font-bold tracking-tight text-brand-text sm:text-5xl relative">
                <span>
                  Lega<span className="text-brand-gold">Office</span>
                </span>{" "}
                <Image
                  src="/logo-legaoffice.png"
                  alt=""
                  width={48}
                  height={48}
                  className="h-40 w-auto absolute right-10 opacity-55"
                  priority
                />
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-4 text-balance text-2xl font-semibold text-gold-gradient sm:text-3xl">
                {t("slogan")}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-brand-text-2 sm:text-lg">
                {t("subheading")}
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contacts"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-brand-bg transition-colors hover:bg-brand-gold-2"
                >
                  <Phone className="h-4 w-4" />
                  {t("ctaPrimary")}
                </a>
                <a
                  href="https://t.me/legaoffice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-gold px-6 py-3 text-sm font-semibold text-brand-gold transition-colors hover:bg-brand-hover"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t("ctaTelegram")}
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {trust.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-brand-text-2"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
