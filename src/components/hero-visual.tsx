import { Braces, Globe2, Sparkles } from "lucide-react";

import { BrandMark } from "@/components/brand";
import { useLanguage } from "@/hooks/use-language";
import { copy } from "@/lib/content";

export function HeroVisual() {
  const { language } = useLanguage();
  const t = copy[language].hero;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[570px]" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-primary/15 blur-3xl" />
      <div className="hero-ring-slow absolute inset-[4%] rounded-full border border-dashed border-on-dark/15" />
      <div className="hero-ring-reverse absolute inset-[15%] rounded-full border border-on-dark/10" />
      <div className="absolute inset-[28%] rounded-full border border-primary/30" />

      <svg viewBox="0 0 560 560" fill="none" className="absolute inset-0 h-full w-full text-primary/65">
        <path d="M92 176 205 105 350 126 463 224 433 385 297 464 147 407 92 176Z" stroke="currentColor" strokeOpacity="0.35" />
        <path d="m92 176 188 104 183-56M205 105l75 175 17 184M350 126 280 280 147 407M463 224 280 280l153 105" stroke="currentColor" strokeOpacity="0.3" />
        <path d="m147 407 133-127 70-154M92 176l358 209" stroke="currentColor" strokeOpacity="0.16" strokeDasharray="5 8" />
        {[
          [92, 176],
          [205, 105],
          [350, 126],
          [463, 224],
          [433, 385],
          [297, 464],
          [147, 407],
          [280, 280],
        ].map(([cx, cy], index) => (
          <g key={`${cx}-${cy}`} className="network-node" style={{ animationDelay: `${index * 0.35}s` }}>
            <circle cx={cx} cy={cy} r="10" fill="currentColor" fillOpacity="0.12" />
            <circle cx={cx} cy={cy} r="4" fill="currentColor" />
          </g>
        ))}
      </svg>

      <div className="hero-float absolute left-1/2 top-1/2 flex h-[178px] w-[178px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[38px] border border-on-dark/15 bg-on-dark/10 shadow-2xl shadow-primary/20 backdrop-blur-xl sm:h-[204px] sm:w-[204px]">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-[24px] bg-linear-to-br from-primary to-violet shadow-lg shadow-primary/30">
          <BrandMark className="h-11 w-11 text-on-dark" />
        </div>
        <p className="text-sm font-bold tracking-[0.3em] text-on-dark">ARANDU</p>
        <p className="mt-2 text-[9px] font-medium tracking-[0.2em] text-on-dark-muted">{t.visualLabel}</p>
      </div>

      <div className="hero-float-delayed absolute right-0 top-[14%] rounded-2xl border border-on-dark/10 bg-nav/80 p-4 shadow-xl backdrop-blur-lg sm:right-[2%]">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Braces className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-on-dark">{t.visualTitle}</p>
            <p className="mt-1 text-[10px] text-on-dark-muted">{t.visualSubtitle}</p>
          </div>
        </div>
      </div>

      <div className="hero-float absolute bottom-[12%] left-0 rounded-2xl border border-on-dark/10 bg-nav/80 p-4 shadow-xl backdrop-blur-lg sm:left-[1%]">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet/20 text-violet-soft">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-on-dark">{t.origin}</p>
            <p className="mt-1 text-[10px] text-on-dark-muted">{t.projection}</p>
          </div>
        </div>
      </div>

      <div className="absolute left-[14%] top-[10%] flex h-11 w-11 items-center justify-center rounded-2xl border border-on-dark/10 bg-on-dark/5 text-primary">
        <Sparkles className="h-5 w-5" />
      </div>
    </div>
  );
}
