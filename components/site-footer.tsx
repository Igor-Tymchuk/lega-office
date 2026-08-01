"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { ContactEmail, CONTACT_EMAIL_HREF } from "@/components/contact-email";

const NAV = [
  { key: "home", href: "#hero" },
  { key: "services", href: "#services" },
  { key: "about", href: "#about" },
  { key: "faq", href: "#faq" },
  { key: "contacts", href: "#contacts" },
] as const;

const SERVICE_KEYS = [
  "residence",
  "work",
  "vehicle",
  "license",
  "jdg",
  "zus",
] as const;

export function SiteFooter() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const ts = useTranslations("services");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-brand-bg-2">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo-legaoffice.png"
                alt="LegaOffice"
                width={40}
                height={40}
                className="h-9 w-auto"
              />
              <span className="text-lg font-semibold text-brand-text">
                Lega<span className="text-brand-gold">Office</span>
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-brand-gold-2">
              {t("slogan")}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-muted">
              {t("description")}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://t.me/legaoffice"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-gold transition-colors hover:bg-brand-hover"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={CONTACT_EMAIL_HREF}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-gold transition-colors hover:bg-brand-hover"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="tel:+48730797285"
                aria-label="Phone"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-gold transition-colors hover:bg-brand-hover"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-text">
              {t("quickLinks")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-gold"
                  >
                    {tn(item.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-text">
              {t("servicesTitle")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_KEYS.map((key) => (
                <li key={key}>
                  <a
                    href="#services"
                    className="text-sm text-brand-muted transition-colors hover:text-brand-gold"
                  >
                    {ts(`items.${key}.title`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-text">
              {t("contactsTitle")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-muted">
              <li>
                <a
                  href="tel:+48730797285"
                  className="transition-colors hover:text-brand-gold"
                >
                  +48 730 797 285
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_EMAIL_HREF}
                  className="inline-block max-w-full leading-snug transition-colors hover:text-brand-gold"
                >
                  <ContactEmail />
                </a>
              </li>
              <li>Lubin, Polska</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-border pt-6 text-center text-sm text-brand-muted">
          © {year} LegaOffice. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
