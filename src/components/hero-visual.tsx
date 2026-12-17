import { Braces, Globe2 } from "lucide-react";

import { BrandMark } from "@/components/brand";
import { Nanduti, NandutiSeal } from "@/components/nanduti";
import { useLanguage } from "@/hooks/use-language";
import { copy } from "@/lib/content";

export function HeroVisual() {
  const { language } = useLanguage();
  const t = copy[language].hero;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[520px]" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-secondary/30 blur-3xl" />

      <Nanduti
        petals={16}
        rings={5}
        size="100%"
        color="#fbf6ec"
        accent="#f5b800"
        multicolor
        draw
        spin="slow"
        strokeWidth={0.6}
        className="absolute inset-0"
      />

      <div className="hero-float absolute left-1/2 top-1/2 flex h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[32px] border border-spark/60 bg-nav/80 shadow-2xl shadow-black/30 backdrop-blur-xl sm:h-[196px] sm:w-[196px] sm:rounded-[38px]">
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-[20px] bg-linear-to-br from-secondary to-hero shadow-lg sm:mb-4 sm:h-20 sm:w-20 sm:rounded-[24px]">
          <BrandMark className="h-9 w-9 text-spark sm:h-11 sm:w-11" />
        </div>
        <p className="text-sm font-bold tracking-[0.3em] text-on-dark">ARANDU</p>
      </div>

      <div className="hero-float-delayed absolute right-0 top-[10%] hidden rounded-2xl border border-on-dark/10 bg-nav/85 p-4 shadow-xl backdrop-blur-lg sm:right-[-2%] sm:flex">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-spark/15 text-spark">
            <Braces className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-on-dark">{t.visualTitle}</p>
            <p className="mt-1 text-[10px] text-on-dark-muted">{t.visualSubtitle}</p>
          </div>
        </div>
      </div>

      <div className="hero-float absolute bottom-[8%] left-0 hidden rounded-2xl border border-on-dark/10 bg-nav/85 p-4 shadow-xl backdrop-blur-lg sm:left-[-2%] sm:flex">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lapacho/20 text-lapacho">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-on-dark">{t.origin}</p>
            <p className="mt-1 text-[10px] text-on-dark-muted">{t.projection}</p>
          </div>
        </div>
      </div>

      <NandutiSeal text={t.sealText} className="absolute -top-2 left-0 sm:left-[2%] sm:top-[2%]" />
    </div>
  );
}
