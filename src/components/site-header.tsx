import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Languages, Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/brand";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/hooks/use-language";
import { copy } from "@/lib/content";
import { isLanguage, languages } from "@/locales";

const subscribe = () => () => undefined;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { language, setLanguage } = useLanguage();
  const t = copy[language];
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      // defaultPrevented: Escape ya lo usó otra capa (selector de idioma).
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const navigation = [
    { href: "#inicio", label: t.nav.home },
    { href: "#aplicaciones", label: t.nav.apps },
    { href: "#soluciones", label: t.nav.solutions },
    { href: "#stack", label: t.nav.stack },
    { href: "#nosotros", label: t.nav.about },
    { href: "#contacto", label: t.nav.contact },
  ];

  return (
    <header
      ref={headerRef}
      data-testid="site-header"
      data-hydrated={hydrated ? "true" : "false"}
      className="on-dark-scope fixed inset-x-0 top-0 z-50 border-b border-on-dark/10 bg-nav/90 text-on-dark backdrop-blur-xl"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: "linear-gradient(to bottom, #d52b1e 0 1px, #ffffff 1px 2px, #0038a8 2px 3px)" }}
      />
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#inicio" aria-label="ARANDU" onClick={() => setMenuOpen(false)}>
          <BrandLogo />
        </a>

        <nav aria-label={t.nav.home} className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link py-1.5 text-[0.82rem] font-medium text-on-dark-muted hover:text-on-dark"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t.languageSwitch}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-on-dark/15 px-3 text-xs font-semibold uppercase text-on-dark transition-colors hover:bg-on-dark/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spark"
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              <span aria-hidden="true">{language}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-h-[min(70vh,26rem)] min-w-48 overflow-y-auto">
              <DropdownMenuRadioGroup
                value={language}
                onValueChange={(value) => {
                  if (isLanguage(value)) setLanguage(value);
                }}
              >
                {languages.map((item) => (
                  <DropdownMenuRadioItem
                    key={item.code}
                    value={item.code}
                    lang={item.htmlLang}
                    dir={item.dir}
                    className="min-h-11 cursor-pointer text-sm"
                  >
                    {item.name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <a
            href="#contacto"
            className="hidden h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 xl:inline-flex"
          >
            {t.nav.cta}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-on-dark/15 text-on-dark lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="max-h-[calc(100dvh-77px)] overflow-y-auto overscroll-contain border-t border-on-dark/10 bg-nav px-5 py-6 lg:hidden">
          <nav className="mx-auto flex max-w-[1280px] flex-col" aria-label={t.nav.home}>
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-on-dark/10 py-4 text-base font-medium text-on-dark"
              >
                <span>{item.label}</span>
                <span className="text-xs text-on-dark-muted">0{index + 1}</span>
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
