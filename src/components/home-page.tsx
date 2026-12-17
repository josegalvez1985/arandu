import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Globe2,
  MapPin,
  Network,
  PanelTop,
  Phone,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { AppCatalog } from "@/components/app-catalog";
import { ContactForm } from "@/components/contact-form";
import { FeaturedApp } from "@/components/featured-app";
import { HeroVisual } from "@/components/hero-visual";
import { Nanduti, NandutiDivider, NandutiMedallion, NandutiTile } from "@/components/nanduti";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StackSection } from "@/components/stack-section";
import { useLanguage } from "@/hooks/use-language";
import { t as localize } from "@/lib/i18n";
import { brandValues, buildWhatsappUrl, copy, phone, services, whatsappNumber } from "@/lib/content";

const whatsappUrl = buildWhatsappUrl(whatsappNumber);


const serviceIcons: Record<(typeof services)[number]["icon"], LucideIcon> = {
  code: Code2,
  mobile: Smartphone,
  web: PanelTop,
  integration: Network,
};

function ParaguayVisual() {
  const { language } = useLanguage();
  const t = copy[language].identity;

  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-[28px] bg-hero p-7 text-on-dark sm:p-9">
            <div className="relative flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-on-dark-muted">
        <span>{t.location}</span>
        <MapPin className="h-4 w-4 text-spark" aria-hidden="true" />
      </div>

      <div className="relative mx-auto mt-5 h-[270px] w-full max-w-[330px] text-spark">
        <Nanduti
          petals={24}
          rings={5}
          size={240}
          color="#fbf6ec"
          accent="#f5b800"
          multicolor
          strokeWidth={0.5}
          className="absolute left-1/2 top-[58.6%] -translate-x-1/2 -translate-y-1/2 opacity-50"
        />
        <svg viewBox="0 0 330 290" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M152 18 194 29 203 55 233 68 222 96 241 120 221 143 227 171 205 185 202 217 177 224 165 262 137 273 124 245 102 231 109 200 89 178 105 151 92 125 112 104 107 74 132 61 152 18Z"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="m132 61 70 82-93 88M112 104l90 81-77 60M92 125l129-25-119 131M107 74l114 111-112 46M152 18l50 167-67 77" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 6" />
          {[
            [152, 18],
            [132, 61],
            [112, 104],
            [92, 125],
            [102, 231],
            [165, 262],
            [202, 185],
            [221, 120],
            [203, 55],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="8" fill="currentColor" fillOpacity="0.12" />
              <circle cx={cx} cy={cy} r="3" fill="currentColor" />
            </g>
          ))}
          <circle cx="165" cy="170" r="12" fill="currentColor" fillOpacity="0.18" />
          <circle cx="165" cy="170" r="5" fill="currentColor" />
        </svg>
        <div className="absolute bottom-2 right-0 rounded-full border border-on-dark/10 bg-on-dark/5 px-3 py-1.5 text-[10px] text-on-dark-muted backdrop-blur-md">
          {t.coordinates}
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-on-dark/10 bg-on-dark/5 p-4">
          <Sparkles className="h-4 w-4 text-spark" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold">{t.local}</p>
        </div>
        <div className="rounded-2xl border border-on-dark/10 bg-on-dark/5 p-4">
          <Globe2 className="h-4 w-4 text-spark" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold">{t.global}</p>
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <div className="overflow-clip bg-background">
      <SiteHeader />
      <main>
        <section id="inicio" className="on-dark-scope relative bg-hero pt-[142px] text-on-dark sm:pt-[158px]">
          <NandutiTile
            fadeLeft
            className="absolute inset-y-0 end-0 w-[60%] text-on-dark opacity-10"
          />
          <div className="absolute left-[-10%] top-[10%] h-[420px] w-[420px] rounded-full bg-secondary/25 blur-[110px]" aria-hidden="true" />
          <div className="absolute bottom-[5%] right-[-8%] h-[380px] w-[380px] rounded-full bg-spark/10 blur-[110px]" aria-hidden="true" />

          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
              <div className="relative z-10 pb-4 lg:pb-16">
                <p className="mb-5 text-sm font-semibold text-spark">
                  <span lang="gn">{t.hero.greeting}</span>
                  {t.hero.greetingGloss && <span className="text-on-dark-muted"> · {t.hero.greetingGloss}</span>}
                </p>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-on-dark/15 bg-on-dark/5 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-on-dark-muted backdrop-blur-md">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-spark opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-spark" />
                  </span>
                  {t.hero.eyebrow}
                </div>

                <h1 className="mt-8 max-w-[790px] text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.045em] text-on-dark sm:text-[4rem] lg:text-[4.35rem] xl:text-[4.8rem]">
                  <span className="block">{t.hero.titleA}</span>
                  <span className="block">
                    <span className="text-gradient">{t.hero.titleAccent}</span>
                  </span>
                </h1>

                <p className="mt-7 max-w-[610px] text-base leading-7 text-on-dark-muted sm:text-lg sm:leading-8">
                  {t.hero.description}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  {whatsappUrl ? (
                    <>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#b82217]"
                      >
                        {t.hero.whatsappCta}
                        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                      <a
                        href="#contacto"
                        className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-on-dark/40 bg-on-dark/5 px-6 text-sm font-semibold text-on-dark transition-all hover:-translate-y-0.5 hover:bg-on-dark/10"
                      >
                        {t.hero.primaryCta}
                        <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href="#contacto"
                        className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#b82217]"
                      >
                        {t.hero.primaryCta}
                        <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                      <a
                        href="#aplicaciones"
                        className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-on-dark/40 bg-on-dark/5 px-6 text-sm font-semibold text-on-dark transition-all hover:-translate-y-0.5 hover:bg-on-dark/10"
                      >
                        {t.hero.secondaryCta}
                        <ArrowDown className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                  {t.hero.capabilities.map((capability) => (
                    <span key={capability} className="inline-flex items-center gap-2 text-xs text-on-dark-muted">
                      <Check className="h-3.5 w-3.5 text-spark" aria-hidden="true" />
                      {capability}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-xs font-medium tracking-[0.04em] text-on-dark-muted">{t.hero.proof}</p>
              </div>

              <div className="relative lg:translate-x-4">
                <HeroVisual />
              </div>
            </div>

            <div className="mt-14 pb-10 pt-7 lg:mt-4">
              <NandutiDivider className="mb-7 text-on-dark/30" />
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <a href="#aplicaciones" className="group inline-flex min-h-11 items-center gap-3 text-xs font-medium text-on-dark-muted">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-on-dark/15 transition-colors group-hover:border-spark group-hover:text-spark">
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {t.hero.scroll}
                </a>
                <div className="flex flex-wrap gap-x-7 gap-y-3">
                  {t.hero.disciplines.map((discipline, index) => (
                    <span key={discipline} className="text-[10px] font-semibold uppercase tracking-[0.16em] text-on-dark-muted">
                      <span className="me-2 text-spark">0{index + 1}</span>{discipline}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="nanduti-edge-up absolute inset-x-0 bottom-0"
            style={{ "--edge-color": "var(--background)" } as CSSProperties}
          />
        </section>

        <FeaturedApp />

        <AppCatalog />

        <section id="soluciones" className="on-dark-scope relative bg-hero py-24 text-on-dark sm:py-28 lg:py-32">
          <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-secondary/20 blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
                <div>
                  <p className="section-eyebrow text-spark">{t.solutions.eyebrow}</p>
                  <h2 className="section-title mt-5 max-w-[790px] text-on-dark">{t.solutions.title}</h2>
                </div>
                <p className="max-w-[480px] text-base leading-7 text-on-dark-muted lg:justify-self-end">{t.solutions.description}</p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {services.map((service, index) => {
                const Icon = serviceIcons[service.icon];
                return (
                  <Reveal key={service.id} delay={(index % 2) * 100} className="h-full">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-on-dark/10 bg-on-dark/[0.035] p-7 transition-all duration-300 hover:border-spark/50 hover:bg-on-dark/[0.06] sm:p-8">
                      <Nanduti petals={12} rings={3} size={160} className="absolute -right-12 -top-12 text-spark opacity-[0.08]" />
                      <div className="relative flex items-start justify-between">
                        <NandutiMedallion size={56} className="text-spark">
                          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                        </NandutiMedallion>
                        <span className="text-xs font-semibold tracking-[0.16em] text-on-dark-muted">{service.number}</span>
                      </div>
                      <h3 className="mt-7 max-w-[390px] text-2xl font-semibold leading-tight tracking-[-0.025em]">{localize(service.title, language)}</h3>
                      <p className="mt-4 text-sm leading-6 text-on-dark-muted">{localize(service.description, language)}</p>
                      <ul className="mt-7 grid flex-1 gap-3 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <li key={feature.es} className="flex items-start gap-2 text-xs leading-5 text-on-dark-muted">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-spark" aria-hidden="true" />
                            {localize(feature, language)}
                          </li>
                        ))}
                      </ul>
                      <a href="#contacto" className="mt-8 inline-flex items-center gap-2 border-t border-on-dark/10 pt-6 text-sm font-semibold text-on-dark transition-colors hover:text-spark">
                        {t.solutions.request}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                      </a>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <StackSection />

        <section className="bg-card py-24 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="section-eyebrow text-secondary">{t.why.eyebrow}</p>
                  <h2 className="section-title mt-5 text-foreground">{t.why.title}</h2>
                  <p className="mt-6 max-w-[430px] text-base leading-7 text-muted-foreground">{t.why.description}</p>
                </div>
              </Reveal>

              <div className="grid sm:grid-cols-2">
                {brandValues.map((value, index) => (
                  <Reveal key={value.number} delay={(index % 2) * 80}>
                    <article className="border-t border-border py-8 sm:min-h-[230px] sm:px-7 sm:py-9">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-[0.16em] text-secondary">{value.number}</span>
                        <Nanduti petals={[6, 8, 10, 12][index % 4] ?? 8} rings={2} size={28} strokeWidth={2} className="text-secondary opacity-60" />
                      </div>
                      <h3 className="mt-8 text-2xl font-semibold tracking-[-0.025em] text-foreground">{localize(value.title, language)}</h3>
                      <p className="mt-4 text-sm leading-6 text-muted-foreground">{localize(value.description, language)}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="nosotros" className="bg-card pb-24 sm:pb-28 lg:pb-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Reveal>
              <div className="overflow-hidden rounded-[32px] border border-secondary/10 bg-identity p-7 sm:p-10 lg:p-14">
                <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
                  <div>
                    <p className="section-eyebrow text-secondary">{t.identity.eyebrow}</p>
                    <h2 className="section-title mt-5 max-w-[650px] text-foreground">{t.identity.title}</h2>
                    <p className="mt-7 max-w-[580px] text-base leading-7 text-muted-foreground">{t.identity.descriptionA}</p>
                    <p className="mt-4 max-w-[580px] text-base font-medium leading-7 text-foreground">{t.identity.descriptionB}</p>
                    <p className="mt-4 max-w-[580px] text-sm leading-6 text-muted-foreground">{t.identity.nandutiNote}</p>
                    <div className="mt-9 flex items-center gap-4">
                      <NandutiDivider className="w-24 text-secondary" />
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">ARANDU · PARAGUAY</span>
                    </div>
                  </div>
                  <ParaguayVisual />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-card pb-24 sm:pb-28 lg:pb-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Reveal>
              <div className="on-dark-scope relative overflow-hidden rounded-[32px] bg-hero px-7 py-14 text-on-dark sm:px-12 sm:py-16 lg:px-16 lg:py-20">
                <Nanduti petals={16} rings={4} size={320} className="absolute -right-16 -top-16 text-on-dark opacity-10" />
                <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
                  <div>
                    <p className="section-eyebrow text-spark">{t.cta.eyebrow}</p>
                    <h2 className="section-title mt-5 max-w-[790px] text-on-dark">{t.cta.title}</h2>
                    <p className="mt-6 max-w-[650px] text-base leading-7 text-on-dark-muted">{t.cta.description}</p>
                  </div>
                  <a href="#contacto" className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5 hover:bg-[#b82217]">
                    {t.cta.button}
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contacto" className="bg-background py-24 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="section-eyebrow text-secondary">{t.contact.eyebrow}</p>
                  <h2 className="section-title mt-5 text-foreground">{t.contact.title}</h2>
                  <p className="mt-6 max-w-[440px] text-base leading-7 text-muted-foreground">{t.contact.description}</p>

                  <div className="mt-10 space-y-7">
                    <div className="flex gap-4">
                      <NandutiMedallion size={40} className="text-secondary"><span className="text-xs font-semibold">01</span></NandutiMedallion>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{t.contact.pointOne}</h3>
                        <p className="mt-2 max-w-[360px] text-sm leading-6 text-muted-foreground">{t.contact.pointOneText}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <NandutiMedallion size={40} className="text-secondary"><span className="text-xs font-semibold">02</span></NandutiMedallion>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{t.contact.pointTwo}</h3>
                        <p className="mt-2 max-w-[360px] text-sm leading-6 text-muted-foreground">{t.contact.pointTwoText}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10">
                    <div className="flex flex-col gap-3 sm:flex-row">
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-secondary px-6 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
                        >
                          {t.contact.whatsappCta}
                          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={`tel:${phone.tel}`}
                        aria-label={`${t.contact.callLabel}: ${phone.display}`}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-secondary px-6 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        {t.contact.callCta} · {phone.display}
                      </a>
                    </div>
                    {whatsappUrl && <p className="mt-3 text-xs text-muted-foreground">{t.contact.whatsappNote}</p>}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
