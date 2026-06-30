import { setRequestLocale } from "next-intl/server"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Services } from "@/components/sections/services"
import { Process } from "@/components/sections/process"
import { Advantages } from "@/components/sections/advantages"
import { Faq } from "@/components/sections/faq"
import { CtaBanner } from "@/components/sections/cta-banner"
import { Contact } from "@/components/sections/contact"

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Advantages />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
