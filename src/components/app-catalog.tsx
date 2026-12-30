import { useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Building2,
  CarFront,
  CheckSquare2,
  ExternalLink,
  GraduationCap,
  Images,
  Presentation,
  Music2,
  Shapes,
  Smartphone,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

import { Nanduti, NandutiDivider, NandutiMedallion } from "@/components/nanduti";
import { Reveal } from "@/components/reveal";
import { ScreenshotFrame } from "@/components/screenshot-frame";
import { AppShowcase } from "@/components/featured-app";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/hooks/use-language";
import { plural, t as localize } from "@/lib/i18n";
import {
  categories,
  copy,
  demoApps,
  filterDemoApps,
  normalizeCategory,
  type AppIcon,
  type DemoApp,
} from "@/lib/content";
import { cn } from "@/lib/utils";

const appIcons: Record<AppIcon, LucideIcon> = {
  music: Music2,
  finance: WalletCards,
  business: Building2,
  automotive: CarFront,
  education: GraduationCap,
  productivity: CheckSquare2,
  other: Shapes,
};

function AppCard({ app, index, className }: { app: DemoApp; index: number; className?: string }) {
  const { language } = useLanguage();
  const t = copy[language].apps;
  const Icon = appIcons[app.icon];
  const category = categories.find((item) => item.id === app.category);
  const pendingLabel = app.storesPending
    ? t.pendingStores
    : app.websiteUrl || app.internal || app.screenshotShape === "landscape"
      ? null
      : t.pendingStore;

  return (
    <Reveal delay={(index % 3) * 80} className={cn("h-full", className)}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-xl hover:shadow-secondary/10 max-md:grid max-md:grid-cols-[auto_minmax(0,1fr)] max-md:content-start max-md:gap-x-3 max-md:p-3">
        <div
          className="relative h-[190px] overflow-hidden text-on-dark max-md:col-start-1 max-md:row-span-2 max-md:row-start-1 max-md:h-[72px] max-md:w-[72px] max-md:self-center max-md:rounded-2xl"
          style={{ backgroundImage: `radial-gradient(120% 120% at 100% 100% in oklab, ${app.accentEnd}, ${app.accent} 75%)` }}
        >
          <div className="absolute right-5 top-5 rounded-full border border-current/15 bg-black/35 px-3 py-1 text-[10px] font-semibold backdrop-blur-md max-md:hidden">
            {category ? localize(category.label, language) : app.category}
          </div>
          <Nanduti
            petals={12}
            rings={3}
            size={200}
            className="absolute -bottom-14 -right-10 opacity-30 transition-transform duration-700 motion-safe:group-hover:rotate-[15deg] max-md:hidden"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <NandutiMedallion size={96} petals={12} className="max-md:h-16! max-md:w-16! max-md:[&>svg]:hidden">
              <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-card shadow-lg max-md:h-16 max-md:w-16">
                {app.image ? (
                  <img
                    src={app.image}
                    alt=""
                    width={68}
                    height={68}
                    loading="lazy"
                    className="h-[68px] w-[68px] rounded-full object-cover max-md:h-16 max-md:w-16"
                  />
                ) : (
                  <Icon className="h-9 w-9" strokeWidth={1.6} aria-hidden="true" />
                )}
              </span>
            </NandutiMedallion>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 max-md:contents">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-card-foreground max-md:col-start-2 max-md:row-start-1 max-md:self-end max-md:text-lg max-md:leading-6">{localize(app.name, language)}</h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground max-md:col-span-2 max-md:mt-2 max-md:line-clamp-2">{localize(app.description, language)}</p>
          <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground max-md:col-start-2 max-md:row-start-2 max-md:mt-1 max-md:flex-wrap max-md:gap-x-1 max-md:gap-y-0 max-md:self-start">
            <Smartphone className="h-4 w-4 text-secondary max-md:hidden" aria-hidden="true" />
            <span className="max-md:hidden">{t.platform}:</span>
            <span className="md:hidden">{category ? localize(category.label, language) : app.category} ·</span>
            <span className="font-medium text-foreground">{localize(app.platform, language)}</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5 max-md:col-span-2 max-md:mt-2 max-md:grid max-md:grid-cols-2 max-md:gap-x-2 max-md:gap-y-1 max-md:pt-2">
            {app.playStoreUrl ? (
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline max-md:order-last max-md:col-span-2 max-md:min-h-11 max-md:justify-center max-md:text-center"
              >
                {t.visitStore}
                <ExternalLink className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            ) : pendingLabel ? (
              <span
                title={app.storesPending ? undefined : t.pendingHint}
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground opacity-70 max-md:col-span-2 max-md:justify-center max-md:text-center max-md:text-xs"
              >
                {pendingLabel}
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 max-md:hidden" aria-hidden="true" />
              </span>
            ) : null}
            {app.screenshots && (
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline max-md:min-w-0 max-md:justify-center max-md:gap-1.5 max-md:rounded-xl max-md:border max-md:border-secondary max-md:px-2 max-md:py-1.5 max-md:text-center max-md:text-[13px] max-md:leading-4 max-md:break-words"
                  >
                    {t.viewShowcase}
                    <Presentation className="h-4 w-4" aria-hidden="true" />
                  </button>
                </DialogTrigger>
                <DialogContent
                  closeLabel={t.closeScreenshots}
                  // Sin esto el foco inicial cae en una captura y el modal abre desplazado.
                  onOpenAutoFocus={(event) => {
                    event.preventDefault();
                    (event.currentTarget as HTMLElement).focus();
                  }}
                  className="on-dark-scope max-h-[90vh] max-w-[calc(100%-1.5rem)] gap-0 overflow-y-auto rounded-[24px] border-on-dark/10 bg-hero p-0 text-on-dark sm:max-w-[1100px] sm:rounded-[28px]"
                >
                  <AppShowcase app={app} modal className="px-5 pb-10 pt-14 sm:px-10 sm:pb-12 lg:px-12" />
                </DialogContent>
              </Dialog>
            )}
            {app.screenshots && (
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline max-md:min-w-0 max-md:justify-center max-md:gap-1.5 max-md:rounded-xl max-md:border max-md:border-secondary max-md:px-2 max-md:py-1.5 max-md:text-center max-md:text-[13px] max-md:leading-4 max-md:break-words"
                  >
                    {t.viewScreenshots}
                    <Images className="h-4 w-4" aria-hidden="true" />
                  </button>
                </DialogTrigger>
                <DialogContent
                  closeLabel={t.closeScreenshots}
                  aria-describedby={undefined}
                  className="on-dark-scope max-h-[90vh] max-w-[calc(100%-1.5rem)] overflow-y-auto border-on-dark/10 bg-hero p-5 text-on-dark sm:max-w-4xl sm:p-8"
                >
                  <DialogTitle className="pe-8 text-on-dark">
                    {t.screenshotsTitle.replace("{name}", localize(app.name, language))}
                  </DialogTitle>
                  <DialogDescription className="sr-only">{localize(app.description, language)}</DialogDescription>
                  <div
                    className={
                      app.screenshotShape === "landscape"
                        ? "grid grid-cols-2 gap-4"
                        : "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
                    }
                  >
                    {app.screenshots.map((shot) => (
                      <ScreenshotFrame
                        key={shot.src}
                        shot={shot}
                        alt={localize(shot.alt, language)}
                        shape={app.screenshotShape ?? "portrait"}
                      />
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            )}
            {app.websiteUrl && (
              <a
                href={app.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline max-md:order-last max-md:col-span-2 max-md:min-h-11 max-md:justify-center max-md:text-center"
              >
                {t.visitWebsite}
                <ExternalLink className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function AppCatalog() {
  const { language } = useLanguage();
  const t = copy[language].apps;
  const search = useSearch({ from: "/{-$lang}" });
  const navigate = useNavigate({ from: "/{-$lang}" });
  const [showAll, setShowAll] = useState(false);
  const activeCategory = normalizeCategory(search.categoria);
  const filteredApps = useMemo(() => filterDemoApps(activeCategory), [activeCategory]);
  const visibleApps = activeCategory === "all" && !showAll ? filteredApps.slice(0, 6) : filteredApps;

  const sectionRef = useRef<HTMLElement>(null);

  const toggleShowAll = () => {
    flushSync(() => setShowAll((current) => !current));
    // Al contraer, el botón queda muy abajo: volver al inicio del catálogo.
    if (showAll) sectionRef.current?.scrollIntoView?.({ block: "start" });
  };

  const selectCategory = (category: string) => {
    void navigate({
      to: "/{-$lang}",
      params: (previous) => previous,
      search: category === "all" ? {} : { categoria: category },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <section ref={sectionRef} id="aplicaciones" className="bg-background py-16 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <p className="section-eyebrow text-secondary">{t.eyebrow}</p>
              <h2 className="section-title mt-5 max-w-[760px] text-foreground">{t.title}</h2>
            </div>
            <p className="max-w-[480px] text-base leading-7 text-muted-foreground lg:justify-self-end">{t.description}</p>
          </div>
        </Reveal>

        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-3 max-md:mt-6 max-md:flex-wrap max-md:overflow-visible max-md:pb-1" role="group" aria-label={t.filtersLabel}>
          {categories.filter((category) => category.id === "all" || demoApps.some((app) => app.category === category.id)).map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectCategory(category.id)}
                className={`min-h-11 shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all ${
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-secondary hover:text-secondary"
                }`}
              >
                {localize(category.label, language)}
              </button>
            );
          })}
        </div>

        <div className="mb-7 mt-3 max-md:mb-4 flex items-center gap-5 text-xs text-muted-foreground">
          <span className="shrink-0">{plural(t.results, filteredApps.length, language)}</span>
          <NandutiDivider className="text-secondary" />
        </div>

        {visibleApps.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {visibleApps.map((app, index) => (
              <AppCard
                key={app.id}
                app={app}
                index={index}
                // En móvil "Todas" arranca con 4; por CSS para no depender del ancho en SSR.
                className={activeCategory === "all" && !showAll && index >= 4 ? "max-md:hidden" : ""}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            <Nanduti petals={8} rings={2} size={48} strokeWidth={1.6} className="text-secondary opacity-60" />
            <p>{t.empty}</p>
          </div>
        )}

        {activeCategory === "all" && filteredApps.length > 6 && (
          <div className="mt-12 text-center max-md:mt-6">
            <button
              type="button"
              onClick={toggleShowAll}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground/30 bg-card px-6 text-sm font-semibold text-foreground transition-all hover:border-secondary hover:text-secondary"
            >
              {showAll ? t.showLess : t.showAll}
              {showAll ? <ArrowUp className="h-4 w-4" aria-hidden="true" /> : <ArrowDown className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
