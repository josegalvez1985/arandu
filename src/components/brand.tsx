import { Nanduti } from "@/components/nanduti";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M20 5 34 33H27.4L20 17.7 12.6 33H6L20 5Z" fill="currentColor" />
      <path d="M14.2 27.2h11.6" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="20" cy="5" r="3" fill="currentColor" />
      <circle cx="6" cy="33" r="2.5" fill="currentColor" />
      <circle cx="34" cy="33" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function BrandLogo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="relative inline-flex h-10 w-10 items-center justify-center">
        <Nanduti petals={8} rings={2} size="100%" strokeWidth={1.4} className="absolute inset-0 text-spark opacity-40" />
        <BrandMark className={cn("relative h-7 w-7 text-spark", markClassName)} />
      </span>
      <span className="text-[1.05rem] font-bold tracking-[0.28em]">ARANDU</span>
    </span>
  );
}
