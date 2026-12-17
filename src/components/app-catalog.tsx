import { useMemo, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Building2,
  CarFront,
  CheckSquare2,
  ExternalLink,
  FlaskConical,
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
  type AppTone,
  type DemoApp,
} from "@/lib/content";

const appIcons: Record<AppIcon, LucideIcon> = {
  music: Music2,
  finance: WalletCards,
  business: Building2,
  automotive: CarFront,
  productivity: CheckSquare2,
  other: Shapes,
};

const toneStyles: Record<AppTone, string> = {
  blue: "bg-demo-blue text-demo-blue-foreground",
  violet: "bg-demo-violet text-demo-violet-foreground",
  cyan: "bg-demo-cyan text-demo-cyan-foreground",
  amber: "bg-demo-amber text-demo-amber-foreground",
  green: "bg-demo-green text-demo-green-foreground",
  rose: "bg-demo-rose text-demo-rose-foreground",
};

function AppCard({ app, index }: { app: DemoApp; index: number }) {
  const { language } = useLanguage();
  const t = copy[language].apps;
  const Icon = appIcons[app.icon];
  const category = categories.find((item) => item.id === app.category);

  return (
    <Reveal delay={(index % 3) * 80} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-xl hover:shadow-secondary/10">
        <div className={`relative h-[190px] overflow-hidden ${toneStyles[app.tone]}`}>
          {app.isDemo && (
            <div className="absolute left-5 top-5 rounded-full border border-current/15 bg-card/45 px-3 py-1 text-[10px] font-bold tracking-[0.16em] backdrop-blur-md">
              {t.demoBadge}
            </div>
          )}
          <div className="absolute right-5 top-5 rounded-full border border-current/15 bg-card/45 px-3 py-1 text-[10px] font-semibold backdrop-blur-md">
            {category ? localize(category.label, language) : app.category}
          </div>
          <Nanduti
            petals={12}
            rings={3}
            size={200}
            className="absolute -bottom-14 -right-10 opacity-30 transition-transform duration-700 motion-safe:group-hover:rotate-[15deg]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <NandutiMedallion size={96} petals={12}>
              <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-card/60 shadow-lg backdrop-blur-lg">
                {app.image ? (
                  <img
                    src={app.image}
                    alt=""
                    width={68}
                    height={68}
                    loading="lazy"
                    className="h-[68px] w-[68px] rounded-full object-cover"
                  />
                ) : (
                  <Icon className="h-9 w-9" strokeWidth={1.6} aria-hidden="true" />
                )}
              </span>
            </NandutiMedallion>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-card-foreground">{localize(app.name, language)}</h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{localize(app.description, language)}</p>
          <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Smartphone className="h-4 w-4 text-secondary" aria-hidden="true" />
            <span>{t.platform}:</span>
            <span className="font-medium text-foreground">{localize(app.platform, language)}</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5">
            {app.playStoreUrl ? (
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline"
              >
                {t.visitStore}
                <ExternalLink className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            ) : app.websiteUrl ? null : app.screenshotShape !== "landscape" ? (
              <button
                type="button"
                disabled
                title={t.pendingHint}
                className="inline-flex cursor-not-allowed items-center gap-2 text-sm font-semibold text-muted-foreground opacity-70"
              >
                {t.pendingStore}
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            ) : null}
            {app.screenshots && (
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline"
                  >
                    {t.viewShowcase}
                    <Presentation className="h-4 w-4" aria-hidden="true" />
                  </button>
                </DialogTrigger>
                <DialogContent
                  closeLabel={t.closeScreenshots}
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
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline"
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
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline"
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
    <section id="aplicaciones" className="bg-background py-24 sm:py-28 lg:py-32">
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

        {demoApps.some((app) => app.isDemo) && (
          <Reveal delay={100}>
            <div className="mt-10 flex gap-3 rounded-2xl border border-spark/40 bg-accent p-4 sm:items-center">
              <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-tierra sm:mt-0" aria-hidden="true" />
              <p className="text-xs leading-5 text-muted-foreground">
                <strong className="me-1 font-semibold text-foreground">{t.demoNotice}:</strong>
                {t.demoText}
              </p>
            </div>
          </Reveal>
        )}

        <div className="filters-fade mt-10 flex items-center gap-2 overflow-x-auto pb-3 pe-8 sm:pe-0" role="group" aria-label={t.filtersLabel}>
          {categories.map((category) => {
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

        <div className="mb-7 mt-3 flex items-center gap-5 text-xs text-muted-foreground">
          <span className="shrink-0">{plural(t.results, filteredApps.length, language)}</span>
          <NandutiDivider className="text-secondary" />
        </div>

        {visibleApps.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleApps.map((app, index) => (
              <AppCard key={app.id} app={app} index={index} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            <Nanduti petals={8} rings={2} size={48} strokeWidth={1.6} className="text-secondary opacity-60" />
            <p>{t.empty}</p>
          </div>
        )}

        {activeCategory === "all" && filteredApps.length > 6 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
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
