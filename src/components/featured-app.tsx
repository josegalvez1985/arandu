import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Check, ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from "lucide-react";

import { NandutiMedallion } from "@/components/nanduti";
import { Reveal } from "@/components/reveal";
import { ScreenshotFrame } from "@/components/screenshot-frame";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/hooks/use-language";
import { t as localize } from "@/lib/i18n";
import { languageCatalog } from "@/lib/languages";
import { copy, getShowcaseSlides, type DemoApp } from "@/lib/content";
import { cn } from "@/lib/utils";

// Abanico: ancho %, left final %, top %, rotación, brillo, z, flota, retardo ms.
// La portada (0) va al frente y al centro; las demás se posicionan con left/top (no translate,
// que pisa la animación gentle-float) y rotate, y se "abren" una vez desde el centro.
const fan = [
  { i: 3, w: 26, l: 3, top: 24, r: -15, b: 0.6, z: 0, float: "hero-float-delayed", d: 120 },
  { i: 1, w: 32, l: 17, top: 12, r: -8, b: 0.8, z: 10, float: "hero-float", d: 60 },
  { i: 2, w: 33, l: 58, top: 12, r: 8, b: 0.8, z: 10, float: "hero-float-delayed", d: 60 },
  { i: 0, w: 43, l: 28.5, top: 4, r: 0, b: 1, z: 30, float: "", d: 0 },
] as const;

interface AppShowcaseProps {
  app: DemoApp;
  headingId?: string;
  headingAs?: "h2" | "h3";
  /** Texto pequeño sobre el título (decorativo para lectores de pantalla). */
  eyebrow?: string;
  /** Dentro de un Dialog: el título es el DialogTitle y el abanico aparece abierto sin Reveal. */
  modal?: boolean;
  /** Control externo (carrusel): abre/cierra el abanico. Sin definir, se abre con Reveal. */
  open?: boolean | undefined;
  /** false = no montar las imágenes (diapositivas que aún no se van a mostrar). */
  showImages?: boolean;
  className?: string;
  /** Avisa si hay una captura ampliada abierta (el carrusel se pausa). */
  onZoomChange?: (open: boolean) => void;
}

// Presentación de una app (texto, puntos, CTA y escenario de capturas). La usan la sección
// #destacada y el modal "Ver presentación" de las fichas del catálogo.
export function AppShowcase({
  app,
  headingId,
  headingAs: Heading = "h2",
  eyebrow,
  modal = false,
  open,
  showImages = true,
  className,
  onZoomChange,
}: AppShowcaseProps) {
  const { language } = useLanguage();
  const t = copy[language].featured;
  const shots = app.screenshots;
  if (!shots) return null;

  const shape = app.screenshotShape ?? "portrait";
  const name = localize(app.name, language);
  const title = app.showcase ? localize(app.showcase.title, language) : name;
  const description = localize(app.showcase?.description ?? app.description, language);
  const points = app.showcase?.points ?? [];
  const alt = (index: number) => (shots[index] ? localize(shots[index].alt, language) : "");

  const stage = (
    <div role="group" aria-label={t.screenshotsLabel.replace("{name}", name)}>
      {shape === "portrait" ? (
        <div className="relative mx-auto aspect-[10/9] w-full max-w-[720px]">
          {fan.map((phone) => {
            const shot = shots[phone.i];
            if (!shot || !showImages) return null;
            return (
              <ScreenshotFrame
                key={phone.i}
                shot={shot}
                alt={alt(phone.i)}
                shape="portrait"
                eager={phone.i === 0}
                {...(onZoomChange ? { onZoomChange } : {})}
                className={`fan-phone absolute origin-bottom ${phone.float}`}
                style={
                  {
                    width: `${phone.w}%`,
                    top: `${phone.top}%`,
                    zIndex: phone.z,
                    filter: `brightness(${phone.b})`,
                    "--l0": `${(100 - phone.w) / 2}%`,
                    "--l": `${phone.l}%`,
                    "--r": `${phone.r}deg`,
                    "--d": `${phone.d}ms`,
                  } as CSSProperties
                }
              />
            );
          })}
        </div>
      ) : (
        <div className="mx-auto grid w-full max-w-[720px] gap-3 sm:gap-4">
          {showImages && shots[0] ? (
            <ScreenshotFrame shot={shots[0]} alt={alt(0)} shape="landscape" eager {...(onZoomChange ? { onZoomChange } : {})} />
          ) : (
            // Reserva el alto antes de montar las imágenes para que la sección no salte.
            <div className="aspect-[210/100]" />
          )}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[1, 2, 3].map((index) => {
              const shot = shots[index];
              if (!shot) return null;
              return showImages ? (
                <ScreenshotFrame
                  key={index}
                  shot={shot}
                  alt={alt(index)}
                  shape="landscape"
                  {...(onZoomChange ? { onZoomChange } : {})}
                />
              ) : (
                <div key={index} className="aspect-[210/100]" />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className="absolute -left-24 top-[5%] h-[420px] w-[420px] rounded-full bg-secondary/25 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-20 bottom-[0%] h-[360px] w-[360px] rounded-full bg-spark/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <div className="mx-auto w-full max-w-[560px] lg:mx-0">
          <div className="flex items-center gap-4">
            <NandutiMedallion size={64} className="text-spark">
              {app.image ? (
                <img src={app.image} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
              ) : null}
            </NandutiMedallion>
            {eyebrow && (
              <p className="section-eyebrow text-spark" aria-hidden="true">
                {eyebrow}
              </p>
            )}
          </div>
          {modal ? (
            <DialogTitle className="mt-6 text-3xl font-semibold leading-[1.1] tracking-[-0.04em] text-on-dark sm:text-4xl">
              {title}
            </DialogTitle>
          ) : (
            <Heading id={headingId} className="section-title mt-6 text-on-dark">
              {title}
            </Heading>
          )}
          {modal ? (
            <DialogDescription className="mt-5 text-base leading-7 text-on-dark-muted">{description}</DialogDescription>
          ) : (
            <p className="mt-5 text-base leading-7 text-on-dark-muted">{description}</p>
          )}

          {points.length > 0 && (
            <ul className="mt-7 grid gap-4">
              {points.map((point) => (
                <li key={point.title.es} className="flex items-start gap-3 text-sm leading-6">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-spark" aria-hidden="true" />
                  <span className="text-on-dark-muted">
                    <strong className="font-semibold text-on-dark">{localize(point.title, language)}</strong>{" "}
                    {/* En el carrusel móvil queda solo el título: menos alto y menos diferencia entre apps. */}
                    <span className={modal ? undefined : "max-md:sr-only"}>{localize(point.text, language)}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}

          {app.playStoreUrl && (
            <div className="mt-9 flex flex-col items-start gap-3">
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#b82217]"
              >
                {t.cta}
                <ExternalLink className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                <span className="sr-only">{t.newTab}</span>
              </a>
              <p className="text-xs text-on-dark-muted">{t.ctaNote}</p>
            </div>
          )}
        </div>

        {open === undefined && !modal ? (
          <Reveal className="-mx-1 sm:mx-0">{stage}</Reveal>
        ) : (
          <div className={cn("-mx-1 sm:mx-0", (modal || open) && "fan-open")}>{stage}</div>
        )}
      </div>
    </div>
  );
}

const AUTOPLAY_MS = 7000;
const slides = getShowcaseSlides();

export function FeaturedApp() {
  const { language } = useLanguage();
  const t = copy[language].featured;
  const total = slides.length;
  const multiple = total > 1;

  const sectionRef = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState<ReadonlySet<number>>(() => new Set([0, 1]));
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  // Sin autoplay en móvil (el alto cambia con cada app) ni con prefers-reduced-motion.
  const autoplay = multiple && !reduced && !mobile;
  const playing = autoplay && !userPaused && !hovered && !focused && !hidden && !zoomed && inView;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    const onVisibility = () => setHidden(document.visibilityState === "hidden");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      query.removeEventListener("change", onChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Debajo de md. Se lee en un efecto para que el SSR y la hidratación coincidan.
  useEffect(() => {
    const query = window.matchMedia("(width < 48rem)");
    setMobile(query.matches);
    const onChange = () => setMobile(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) setSeen(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((target: number) => {
    const next = (target + total) % total;
    setIndex(next);
    // Se montan las capturas de la actual y de la siguiente; las demás esperan su turno.
    setVisited((current) => new Set([...current, next, (next + 1) % total]));
  }, [total]);

  if (total === 0) return null;

  // En RTL las flechas y el gesto se invierten: derecha = anterior.
  const direction = languageCatalog[language].dir === "rtl" ? -1 : 1;

  const onControlsKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - direction);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + direction);
    }
  };

  // Los eventos de React atraviesan los portales: se ignoran los gestos sobre la captura ampliada.
  const onPointerDown = (event: PointerEvent) => {
    if (!event.currentTarget.contains(event.target as Node)) return;
    touchStart.current = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!event.currentTarget.contains(event.target as Node)) return;
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(index + (dx < 0 ? direction : -direction));
  };

  const format = (template: string, values: Record<string, string | number>) =>
    template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

  const viewport = (
    <div
      key="slides"
      className="touch-pan-y"
      aria-live={autoplay && !userPaused ? "off" : "polite"}
      onPointerDown={multiple ? onPointerDown : undefined}
      onPointerUp={multiple ? onPointerUp : undefined}
    >
      <div className="relative grid">
        {slides.map((app, slideIndex) => {
          const active = slideIndex === index;
          const name = localize(app.name, language);
          return (
            <div
              key={app.id}
              role={multiple ? "group" : undefined}
              aria-roledescription={multiple ? t.slideRole : undefined}
              aria-label={
                multiple ? format(t.slideLabel, { current: slideIndex + 1, total, name }) : undefined
              }
              aria-hidden={active ? undefined : true}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 transition-[opacity,visibility] duration-500",
                active ? "visible opacity-100" : "invisible opacity-0 max-md:absolute max-md:inset-x-0 max-md:top-0",
              )}
            >
              <AppShowcase
                app={app}
                headingAs="h3"
                eyebrow={t.eyebrow}
                open={multiple ? active && seen : undefined}
                showImages={visited.has(slideIndex)}
                onZoomChange={setZoomed}
                className={cn(
                  "px-5 pt-12 max-md:pt-6 sm:px-12 sm:pt-16 lg:px-16 lg:pt-20",
                  multiple ? "pb-6 sm:pb-8" : "pb-12 sm:pb-16 lg:pb-20",
                )}
              />
            </div>
          );
        })}
      </div>
    </div>
  );

  const controls = multiple && (
    <div
      key="controls"
      role="group"
      aria-label={t.controlsLabel}
      onKeyDown={onControlsKeyDown}
      className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-5 pb-8 max-md:pb-0 max-md:pt-6 sm:px-12 lg:px-16"
    >
      {autoplay && (
        <button
          type="button"
          onClick={() => setUserPaused((current) => !current)}
          aria-label={userPaused ? t.play : t.pause}
          className={cn(controlButton, "max-md:hidden")}
        >
          {userPaused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      )}
      <button type="button" onClick={() => goTo(index - 1)} aria-label={t.previous} className={controlButton}>
        <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
      </button>
      <div className="hidden items-center md:flex">
        {slides.map((app, slideIndex) => {
          const active = slideIndex === index;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => goTo(slideIndex)}
              aria-label={format(t.goTo, { name: localize(app.name, language) })}
              aria-current={active ? "true" : undefined}
              className="flex h-8 items-center rounded-full px-1.5"
            >
              <span
                className={cn(
                  "relative block h-2 overflow-hidden rounded-full transition-all duration-300",
                  active ? "w-12 bg-on-dark/25" : "w-2.5 bg-on-dark/30",
                  active && !autoplay && "bg-spark",
                )}
              >
                {active && autoplay && (
                  <span
                    key={index}
                    className="featured-progress absolute inset-0 rounded-full bg-spark"
                    style={{ animationDuration: `${AUTOPLAY_MS}ms`, animationPlayState: playing ? "running" : "paused" }}
                    onAnimationEnd={() => goTo(index + 1)}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
      <button type="button" onClick={() => goTo(index + 1)} aria-label={t.next} className={controlButton}>
        <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
      </button>
      <span dir="ltr" className="min-w-12 text-center text-xs font-semibold tabular-nums text-on-dark-muted">
        {format(t.counter, { current: index + 1, total })}
      </span>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="destacada"
      aria-labelledby="featured-title"
      aria-roledescription={multiple ? t.carouselRole : undefined}
      className="bg-background pt-16 sm:pt-20"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <h2 id="featured-title" className="sr-only">
        {t.eyebrow}
      </h2>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="on-dark-scope overflow-hidden rounded-[32px] bg-hero text-on-dark">
          {mobile ? [controls, viewport] : [viewport, controls]}
        </div>
      </div>
    </section>
  );
}

const controlButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-on-dark/25 bg-on-dark/5 text-on-dark transition-colors hover:bg-on-dark/15";
