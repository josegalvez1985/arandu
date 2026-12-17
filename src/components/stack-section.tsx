import { useState, type CSSProperties } from "react";
import { Cloud, Database, Server, Smartphone, Sparkles, Wrench, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/hooks/use-language";
import { copy, stackCategoryIds, stackTools, type StackCategoryId } from "@/lib/content";
import { stackIcons } from "@/lib/stack-icons";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { StackTool } from "@/lib/content";
import { stackToolDetails } from "@/lib/stack-tool-details";

const fallbackIcons: Record<StackCategoryId, LucideIcon> = {
  frontend: Wrench,
  mobile: Smartphone,
  backend: Server,
  databases: Database,
  cloud: Cloud,
  tools: Wrench,
  ai: Sparkles,
};

function contrastColor(hex: string) {
  const normalized = hex.replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(normalized)) return "#ffffff";
  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);
  return (red * 299 + green * 587 + blue * 114) / 1000 >= 150 ? "#111827" : "#ffffff";
}

export function StackSection() {
  const { language } = useLanguage();
  const t = copy[language].stack;
  const [active, setActive] = useState<StackCategoryId>("frontend");
  const [selected, setSelected] = useState<StackTool | null>(null);
  const tools = stackTools.filter((tool) => tool.category === active);
  const categoryLabel = selected ? t.categories[selected.category] : "";
  const selectedDetails = selected ? stackToolDetails[selected.name]?.[language === "en" ? "en" : "es"] : undefined;
  const concept = selected
    ? selectedDetails?.concept ??
      t.detailFallback.replace("{name}", selected.name).replace("{category}", categoryLabel)
    : "";
  const usage = selected
    ? selectedDetails?.use ??
      `${t.detailUsage.replace("{category}", categoryLabel)} ${selected.name} aporta una capacidad específica dentro de ${categoryLabel}.`
    : "";
  const selectedIcon = selected?.icon ? stackIcons[selected.icon] : undefined;
  const selectedBrandColor = selectedIcon ? `#${selectedIcon.hex}` : "var(--secondary)";
  const selectedForeground = selectedIcon ? contrastColor(`#${selectedIcon.hex}`) : "#ffffff";

  const renderIcon = (tool: StackTool) => {
    const icon = tool.icon ? stackIcons[tool.icon] : undefined;
    const Fallback = fallbackIcons[tool.category];
    const imageIcon = icon && "src" in icon ? icon : undefined;
    const brandColor = icon ? `#${icon.hex}` : "var(--secondary)";
    if (imageIcon) {
      return (
        <img src={imageIcon.src} alt="" className="relative h-7 w-7 shrink-0 object-contain" aria-hidden="true" />
      );
    }
    if (icon && "path" in icon) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="relative h-7 w-7 shrink-0" style={{ color: brandColor }} aria-hidden="true">
          <path d={icon.path} />
        </svg>
      );
    }
    return <Fallback className="relative h-7 w-7 shrink-0" style={{ color: brandColor }} strokeWidth={1.5} aria-hidden="true" />;
  };

  return (
    <section id="stack" className="relative scroll-mt-20 bg-background py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <p className="section-eyebrow text-secondary">{t.eyebrow}</p>
              <h2 className="section-title mt-5 max-w-[790px] text-foreground">{t.title}</h2>
            </div>
            <p className="max-w-[480px] text-base leading-7 text-muted-foreground lg:justify-self-end">{t.description}</p>
          </div>
        </Reveal>

        <div role="group" aria-label={t.filterLabel} className="mt-12 flex gap-2 overflow-x-auto pb-2">
          {stackCategoryIds.map((id) => {
            const selected = active === id;
            const count = stackTools.filter((tool) => tool.category === id).length;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(id)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-secondary hover:text-secondary"
                }`}
              >
                {t.categories[id]}
                <span className={selected ? "text-background/70" : "text-muted-foreground/70"}>{count}</span>
              </button>
            );
          })}
        </div>

        <ul key={active} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {tools.map((tool) => {
            const icon = tool.icon ? stackIcons[tool.icon] : undefined;
            const Fallback = fallbackIcons[tool.category];
            const imageIcon = icon && "src" in icon ? icon : undefined;
            const brandColor = icon ? `#${icon.hex}` : "var(--secondary)";
            return (
              <li key={tool.name}>
                <button
                  type="button"
                  onClick={() => setSelected(tool)}
                  title={icon ? undefined : t.noLogo}
                  style={{ "--brand": brandColor } as CSSProperties}
                  className="group relative flex min-h-[92px] w-full items-center gap-4 overflow-hidden rounded-2xl border border-border bg-card px-4 py-4 text-left text-foreground transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-[left,opacity] duration-700 group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden"
                  />
                  <span className="relative transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 motion-reduce:transform-none">
                    {renderIcon(tool)}
                  </span>
                  <span className="relative min-w-0 break-words text-sm font-semibold">{tool.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-muted">
                  {renderIcon(selected)}
                </div>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>{t.detailCategory}: {categoryLabel}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <section className="rounded-xl border border-border bg-muted/40 p-4">
                  <h3 className="text-sm font-semibold">{t.detailConcept}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{concept}</p>
                </section>
                <section className="rounded-xl border border-border bg-muted/40 p-4">
                  <h3 className="text-sm font-semibold">{t.detailUse}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{usage}</p>
                </section>
              </div>
              <DialogClose asChild>
                <button
                  type="button"
                  style={{ backgroundColor: selectedBrandColor, color: selectedForeground }}
                  className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-semibold shadow-sm transition-[filter,transform] hover:brightness-110 active:translate-y-px"
                >
                  {t.detailClose}
                </button>
              </DialogClose>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
