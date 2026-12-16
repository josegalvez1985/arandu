import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Globe2,
  Layers3,
  MapPin,
  Network,
  PanelTop,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { AppCatalog } from "@/components/app-catalog";
import { ContactForm } from "@/components/contact-form";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useLanguage } from "@/hooks/use-language";
import { brandValues, copy, services } from "@/lib/content";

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
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="relative flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-on-dark-muted">
        <span>{t.location}</span>
        <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
      </div>

      <div className="relative mx-auto mt-5 h-[270px] w-full max-w-[330px] text-primary">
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
          <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold">{t.local}</p>
        </div>
        <div className="rounded-2xl border border-on-dark/10 bg-on-dark/5 p-4">
          <Globe2 className="h-4 w-4 text-violet-soft" aria-hidden="true" />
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
        <section id="inicio" className="hero-grid relative bg-hero pt-[142px] text-on-dark sm:pt-[158px]">
          <div className="absolute left-[-10%] top-[10%] h-[420px] w-[420px] rounded-full bg-primary/10 blur-[110px]" />
          <div className="absolute bottom-[5%] right-[-8%] h-[380px] w-[380px] rounded-full bg-violet/10 blur-[110px]" />

          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
              <div className="relative z-10 pb-4 lg:pb-16">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-on-dark/15 bg-on-dark/5 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-on-dark-muted backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  {t.hero.eyebrow}
                </div>

                <h1 className="mt-8 max-w-[790px] text-[2.85rem] font-semibold leading-[1.04] tracking-[-0.05em] text-on-dark sm:text-[4rem] lg:text-[4.35rem] xl:text-[4.8rem]">
                  <span className="block">{t.hero.titleA}</span>
                  <span className="block">
                    <span className="text-gradient">{t.hero.titleAccent}</span> {t.hero.titleB}
                  </span>
                </h1>

                <p className="mt-7 max-w-[610px] text-base leading-7 text-on-dark-muted sm:text-lg sm:leading-8">
                  {t.hero.description}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#aplicaciones"
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
                  >
                    {t.hero.primaryCta}
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contacto"
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-on-dark/20 bg-on-dark/5 px-6 text-sm font-semibold text-on-dark transition-all hover:-translate-y-0.5 hover:bg-on-dark/10"
                  >
                    {t.hero.secondaryCta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                  {t.hero.capabilities.map((capability) => (
                    <span key={capability} className="inline-flex items-center gap-2 text-xs text-on-dark-muted">
                      <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {capability}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative lg:translate-x-4">
                <HeroVisual />
              </div>
            </div>

            <div className="mt-14 border-t border-on-dark/10 py-7 lg:mt-4">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <a href="#aplicaciones" className="group inline-flex items-center gap-3 text-xs font-medium text-on-dark-muted">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-on-dark/15 transition-colors group-hover:border-primary group-hover:text-primary">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                  {t.hero.scroll}
                </a>
                <div className="flex flex-wrap gap-x-7 gap-y-3">
                  {t.hero.disciplines.map((discipline, index) => (
                    <span key={discipline} className="text-[10px] font-semibold uppercase tracking-[0.16em] text-on-dark-muted">
                      <span className="mr-2 text-primary">0{index + 1}</span>{discipline}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <AppCatalog />

        <section id="soluciones" className="relative bg-hero py-24 text-on-dark sm:py-28 lg:py-32">
          <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-violet/8 blur-[120px]" />
          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
                <div>
                  <p className="section-eyebrow text-primary">{t.solutions.eyebrow}</p>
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
                    <article className="group flex h-full flex-col rounded-[26px] border border-on-dark/10 bg-on-dark/[0.035] p-7 transition-all duration-300 hover:border-primary/40 hover:bg-on-dark/[0.06] sm:p-8">
                      <div className="flex items-start justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold tracking-[0.16em] text-on-dark-muted">{service.number}</span>
                      </div>
                      <h3 className="mt-7 max-w-[390px] text-2xl font-semibold leading-tight tracking-[-0.025em]">{service.title[language]}</h3>
                      <p className="mt-4 text-sm leading-6 text-on-dark-muted">{service.description[language]}</p>
                      <ul className="mt-7 grid flex-1 gap-3 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <li key={feature.es} className="flex items-start gap-2 text-xs leading-5 text-on-dark-muted">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                            {feature[language]}
                          </li>
                        ))}
                      </ul>
                      <a href="#contacto" className="mt-8 inline-flex items-center gap-2 border-t border-on-dark/10 pt-6 text-sm font-semibold text-on-dark transition-colors hover:text-primary">
                        {t.solutions.request}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </a>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-card py-24 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="section-eyebrow text-primary">{t.why.eyebrow}</p>
                  <h2 className="section-title mt-5 text-foreground">{t.why.title}</h2>
                  <p className="mt-6 max-w-[430px] text-base leading-7 text-muted-foreground">{t.why.description}</p>
                </div>
              </Reveal>

              <div className="grid sm:grid-cols-2">
                {brandValues.map((value, index) => (
                  <Reveal key={value.number} delay={(index % 2) * 80}>
                    <article className="border-t border-border py-8 sm:min-h-[230px] sm:px-7 sm:py-9">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-[0.16em] text-primary">{value.number}</span>
                        <Layers3 className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                      </div>
                      <h3 className="mt-8 text-2xl font-semibold tracking-[-0.025em] text-foreground">{value.title[language]}</h3>
                      <p className="mt-4 text-sm leading-6 text-muted-foreground">{value.description[language]}</p>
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
              <div className="overflow-hidden rounded-[32px] border border-primary/10 bg-identity p-7 sm:p-10 lg:p-14">
                <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
                  <div>
                    <p className="section-eyebrow text-primary">{t.identity.eyebrow}</p>
                    <h2 className="section-title mt-5 max-w-[650px] text-foreground">{t.identity.title}</h2>
                    <p className="mt-7 max-w-[580px] text-base leading-7 text-muted-foreground">{t.identity.descriptionA}</p>
                    <p className="mt-4 max-w-[580px] text-base font-medium leading-7 text-foreground">{t.identity.descriptionB}</p>
                    <div className="mt-9 flex items-center gap-4">
                      <span className="h-px w-12 bg-primary" />
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">ARANDU · PARAGUAY</span>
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
              <div className="cta-grid relative overflow-hidden rounded-[32px] bg-hero px-7 py-14 text-on-dark sm:px-12 sm:py-16 lg:px-16 lg:py-20">
                <div className="absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full border border-primary/20" />
                <div className="absolute -right-10 -top-10 h-[220px] w-[220px] rounded-full border border-violet/20" />
                <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
                  <div>
                    <p className="section-eyebrow text-primary">{t.cta.eyebrow}</p>
                    <h2 className="section-title mt-5 max-w-[790px] text-on-dark">{t.cta.title}</h2>
                    <p className="mt-6 max-w-[650px] text-base leading-7 text-on-dark-muted">{t.cta.description}</p>
                  </div>
                  <a href="#contacto" className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-on-dark px-6 text-sm font-semibold text-hero transition-transform hover:-translate-y-0.5">
                    {t.cta.button}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
                  <p className="section-eyebrow text-primary">{t.contact.eyebrow}</p>
                  <h2 className="section-title mt-5 text-foreground">{t.contact.title}</h2>
                  <p className="mt-6 max-w-[440px] text-base leading-7 text-muted-foreground">{t.contact.description}</p>

                  <div className="mt-10 space-y-7">
                    <div className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/5 text-xs font-semibold text-primary">01</span>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{t.contact.pointOne}</h3>
                        <p className="mt-2 max-w-[360px] text-sm leading-6 text-muted-foreground">{t.contact.pointOneText}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/5 text-xs font-semibold text-primary">02</span>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{t.contact.pointTwo}</h3>
                        <p className="mt-2 max-w-[360px] text-sm leading-6 text-muted-foreground">{t.contact.pointTwoText}</p>
                      </div>
                    </div>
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
