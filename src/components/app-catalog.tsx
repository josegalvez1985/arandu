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
  Music2,
  Shapes,
  Smartphone,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/hooks/use-language";
import {
  categories,
  copy,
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
      <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/8">
        <div className={`app-visual relative h-[190px] overflow-hidden ${toneStyles[app.tone]}`}>
          <div className="absolute left-5 top-5 rounded-full border border-current/15 bg-card/45 px-3 py-1 text-[10px] font-bold tracking-[0.16em] backdrop-blur-md">
            {t.demoBadge}
          </div>
          <div className="absolute right-5 top-5 rounded-full border border-current/15 bg-card/45 px-3 py-1 text-[10px] font-semibold backdrop-blur-md">
            {category?.label[language] ?? app.category}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="app-icon-wrap flex h-[86px] w-[86px] items-center justify-center rounded-[26px] border border-current/15 bg-card/60 shadow-xl backdrop-blur-lg transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105">
              <Icon className="h-10 w-10" strokeWidth={1.6} aria-hidden="true" />
            </div>
          </div>
          <svg viewBox="0 0 400 190" className="absolute inset-0 h-full w-full opacity-25" fill="none" aria-hidden="true">
            <path d="M-20 156 92 72l94 45 106-92 132 74" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="92" cy="72" r="5" fill="currentColor" />
            <circle cx="186" cy="117" r="5" fill="currentColor" />
            <circle cx="292" cy="25" r="5" fill="currentColor" />
          </svg>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-card-foreground">{app.name[language]}</h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{app.description[language]}</p>
          <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Smartphone className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{t.platform}:</span>
            <span className="font-medium text-foreground">{app.platform[language]}</span>
          </div>
          <div className="mt-6 border-t border-border pt-5">
            {app.playStoreUrl ? (
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-violet"
              >
                {t.visitStore}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title={t.pendingHint}
                className="inline-flex cursor-not-allowed items-center gap-2 text-sm font-semibold text-muted-foreground opacity-70"
              >
                {t.pendingStore}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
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
  const search = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const [showAll, setShowAll] = useState(false);
  const activeCategory = normalizeCategory(search.categoria);
  const filteredApps = useMemo(() => filterDemoApps(activeCategory), [activeCategory]);
  const visibleApps = activeCategory === "all" && !showAll ? filteredApps.slice(0, 6) : filteredApps;

  const selectCategory = (category: string) => {
    void navigate({
      to: "/",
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
              <p className="section-eyebrow text-primary">{t.eyebrow}</p>
              <h2 className="section-title mt-5 max-w-[760px] text-foreground">{t.title}</h2>
            </div>
            <p className="max-w-[480px] text-base leading-7 text-muted-foreground lg:justify-self-end">{t.description}</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex gap-3 rounded-2xl border border-primary/15 bg-primary/5 p-4 sm:items-center">
            <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-primary sm:mt-0" aria-hidden="true" />
            <p className="text-xs leading-5 text-muted-foreground">
              <strong className="mr-1 font-semibold text-foreground">{t.demoNotice}:</strong>
              {t.demoText}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-3" role="group" aria-label={t.eyebrow}>
          {categories.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectCategory(category.id)}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all ${
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                {category.label[language]}
              </button>
            );
          })}
        </div>

        <div className="mb-7 mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>{filteredApps.length} {t.results}</span>
          <span className="h-px flex-1 bg-border ml-5" />
        </div>

        {visibleApps.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleApps.map((app, index) => (
              <AppCard key={app.id} app={app} index={index} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">{t.empty}</p>
        )}

        {activeCategory === "all" && filteredApps.length > 6 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground/20 bg-card px-6 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
            >
              {showAll ? t.showLess : t.showAll}
              {showAll ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
