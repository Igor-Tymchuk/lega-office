"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { key: "home", href: "#hero" },
  { key: "services", href: "#services" },
  { key: "about", href: "#about" },
  { key: "faq", href: "#faq" },
  { key: "contacts", href: "#contacts" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-brand-border bg-brand-bg/90 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
          : "border-b border-transparent bg-brand-bg/50",
      )}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex items-center gap-2.5"
          aria-label="LegaOffice"
        >
          <Image
            src="/logo-legaoffice.png"
            alt="LegaOffice"
            width={40}
            height={40}
            className="h-9 w-auto"
            priority
          />
          <span className="text-lg font-semibold tracking-tight text-brand-text">
            Lega<span className="text-brand-gold">Office</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm font-medium text-brand-text-2 transition-colors hover:text-brand-gold"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <a
            href="#contacts"
            className="hidden rounded-full bg-brand-gold px-5 py-2 text-sm font-semibold text-brand-bg transition-colors hover:bg-brand-gold-2 md:inline-flex"
          >
            {t("consultation")}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-gold lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-brand-border bg-brand-bg/98 backdrop-blur-md transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[28rem] border-b" : "max-h-0",
        )}
      >
        <nav
          className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4 sm:px-6"
          aria-label="Mobile"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-brand-text-2 transition-colors hover:bg-brand-hover hover:text-brand-gold"
            >
              {t(item.key)}
            </a>
          ))}
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-brand-border pt-4">
            <LanguageSwitcher />
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand-gold px-5 py-2 text-sm font-semibold text-brand-bg"
            >
              {t("consultation")}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
