"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Phone,
  Send,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ContactEmail, CONTACT_EMAIL_HREF } from "@/components/contact-email";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

const SERVICE_KEYS = [
  "residence",
  "work",
  "pesel",
  "vehicle",
  "license",
  "office",
  "translation",
  "letters",
  "jdg",
  "family",
  "bank",
  "zus",
] as const;

export function Contact() {
  const t = useTranslations("contact");
  const ts = useTranslations("services");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  type ServiceKey = (typeof SERVICE_KEYS)[number];

  const [service, setService] = useState<ServiceKey | "">("");

  const contacts = [
    {
      icon: Phone,
      label: t("phoneLabel"),
      value: "+48 730 797 285",
      href: "tel:+48730797285",
    },
    {
      icon: MessageCircle,
      label: t("telegramLabel"),
      value: "@legaoffice",
      href: "https://t.me/legaoffice",
    },
    {
      icon: MessageCircle,
      label: t("whatsappLabel"),
      value: "+48 730 797 285",
      href: "https://wa.me/48730797285",
    },
    {
      icon: Mail,
      label: t("emailLabel"),
      value: <ContactEmail />,
      href: CONTACT_EMAIL_HREF,
    },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setLoading(true);

      const form = e.currentTarget;

      const formData = {
        name: (form.elements.namedItem("name") as HTMLInputElement).value,
        phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
        service: service ? ts(`items.${service}.title`) : "",
        message: (form.elements.namedItem("message") as HTMLTextAreaElement)
          .value,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSent(true);
      form.reset();
      setService("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contacts" className="bg-brand-bg-2 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="text-3xl font-bold text-brand-text sm:text-4xl">
              {t("title")}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-4 text-base text-brand-text-2 sm:text-lg">
              {t("subtitle")}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* LEFT */}
          <Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    c.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex h-full items-center gap-4 rounded-2xl border border-brand-border bg-brand-card p-5 hover:bg-brand-hover"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
                    <c.icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1 flex flex-col justify-center">
                    <span className="block text-xs uppercase text-brand-muted">
                      {c.label}
                    </span>

                    <span className="mt-0.5 block text-sm leading-snug text-brand-text">
                      {c.value}
                    </span>
                  </div>
                </a>
              ))}

              <div className="sm:col-span-2 rounded-2xl border border-brand-border bg-brand-card p-5">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
                    <MapPin className="h-5 w-5" />
                  </span>

                  <div>
                    <span className="block text-xs uppercase text-brand-muted">
                      {t("officeLabel")}
                    </span>
                    <span className="block text-sm text-brand-text">
                      {t("officeValue")}
                    </span>

                    <span className="mt-2 flex items-center gap-2 text-sm text-brand-muted">
                      <Clock className="h-4 w-4" />
                      {t("officeHours")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT FORM */}
          <Reveal>
            <div className="rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-brand-text">
                {t("formTitle")}
              </h3>

              {sent ? (
                <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-brand-border bg-brand-bg-2 py-12 text-center">
                  <CheckCircle2 className="h-12 w-12 text-brand-gold" />
                  <p className="text-brand-text-2">{t("success")}</p>
                </div>
              ) : (
                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                  <Field label={t("nameLabel")} htmlFor="name">
                    <input
                      id="name"
                      name="name"
                      required
                      className="w-full rounded-xl border border-brand-border bg-brand-bg-2 px-4 py-3 text-sm text-brand-text"
                    />
                  </Field>

                  <Field label={t("phoneLabel")} htmlFor="phone">
                    <input
                      id="phone"
                      name="phone"
                      required
                      className="w-full rounded-xl border border-brand-border bg-brand-bg-2 px-4 py-3 text-sm text-brand-text"
                    />
                  </Field>

                  {/* ✅ SHADCN SELECT */}
                  <Field label={t("serviceLabel")} htmlFor="service">
                    <Select
                      value={service}
                      onValueChange={(value) => setService(value as ServiceKey)}
                    >
                      <SelectTrigger
                        id="service"
                        className="w-full rounded-xl border border-brand-border bg-brand-bg-2 px-4 py-3 text-sm text-brand-text"
                      >
                        <span className="flex flex-1 text-left">
                          {service
                            ? ts(`items.${service}.title`)
                            : t("servicePlaceholder")}
                        </span>
                      </SelectTrigger>

                      <SelectContent>
                        {SERVICE_KEYS.map((key) => (
                          <SelectItem key={key} value={key}>
                            {ts(`items.${key}.title`)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <input type="hidden" name="service" value={service} />
                  </Field>

                  <Field label={t("messageLabel")} htmlFor="message">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full rounded-xl border border-brand-border bg-brand-bg-2 px-4 py-3 text-sm text-brand-text"
                    />
                  </Field>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gold px-6 py-3 text-sm font-semibold text-brand-bg hover:bg-brand-gold-2"
                  >
                    <Send className="h-4 w-4" />
                    {t("submit")}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm text-brand-text-2">{label}</span>
      {children}
    </label>
  );
}
