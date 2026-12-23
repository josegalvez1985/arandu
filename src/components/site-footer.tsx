import { ArrowUpRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/brand";
import { NandutiDivider } from "@/components/nanduti";
import { useLanguage } from "@/hooks/use-language";
import { copy, phone, socialLinks } from "@/lib/content";
import { languageCatalog } from "@/lib/languages";
import { loadVisits } from "@/lib/visits";

export function SiteFooter() {
  const { language } = useLanguage();
  const t = copy[language];
  const year = new Date().getFullYear();
  // Arranca en null para que el HTML prerenderizado coincida con la hidratación.
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    void loadVisits().then(setVisits);
  }, []);

  const navigation = [
    { href: "#inicio", label: t.nav.home },
    { href: "#aplicaciones", label: t.nav.apps },
    { href: "#soluciones", label: t.nav.solutions },
    { href: "#nosotros", label: t.nav.about },
  ];

  const serviceLinks = [
    t.footer.software,
    t.footer.mobile,
    t.footer.web,
    t.footer.integration,
  ];

  return (
    <footer className="on-dark-scope bg-hero text-on-dark">
      <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.9fr_0.8fr]">
          <div>
            <a href="#inicio" aria-label="ARANDU"><BrandLogo /></a>
            <p className="mt-6 max-w-[340px] text-sm leading-6 text-on-dark-muted">{t.footer.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-on-dark transition-colors hover:text-spark"
                >
                  {social.label}<ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-on-dark">{t.footer.navigate}</h3>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-on-dark-muted transition-colors hover:text-spark">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-on-dark">{t.footer.services}</h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <a href="#soluciones" className="text-sm text-on-dark-muted transition-colors hover:text-spark">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-on-dark">{t.footer.products}</h3>
            <ul className="mt-5 space-y-3">
              <li><a href="#aplicaciones" className="text-sm text-on-dark-muted transition-colors hover:text-spark">{t.footer.allApps}</a></li>
              <li><a href="#contacto" className="text-sm text-on-dark-muted transition-colors hover:text-spark">{t.footer.startProject}</a></li>
              <li><a href="#contacto" className="text-sm text-on-dark-muted transition-colors hover:text-spark">{t.footer.contact}</a></li>
              <li>
                <a
                  href={`tel:${phone.tel}`}
                  aria-label={`${t.contact.callLabel}: ${phone.display}`}
                  className="inline-flex items-center gap-2 text-sm text-on-dark-muted transition-colors hover:text-spark"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {phone.display}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <NandutiDivider className="text-spark" />

        <div className="flex flex-col gap-4 pt-7 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-on-dark">{t.footer.institutional}</p>
            <p className="mt-1">
              <span lang="gn">{t.footer.farewell}</span>
              {t.footer.farewellGloss && ` · ${t.footer.farewellGloss}`}
            </p>
          </div>
          <div className="shrink-0 sm:text-end">
            <p>
              © {year} ARANDU. {t.footer.rights}
            </p>
            {visits !== null && (
              <p className="mt-1">
                {t.footer.visits}:{" "}
                <bdi>
                  {new Intl.NumberFormat(languageCatalog[language].htmlLang).format(visits)}
                </bdi>
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
