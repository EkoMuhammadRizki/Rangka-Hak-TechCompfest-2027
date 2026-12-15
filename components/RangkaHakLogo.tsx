import { cn } from "@/lib/utils";

interface RangkaHakLogoProps {
  className?: string;
}

/** Huruf R yang kakinya menjadi cabang rute, berujung satu titik amber. */
export function RangkaHakLogo({ className }: RangkaHakLogoProps) {
  return (
    <span className={cn("inline-flex select-none items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 22 24"
        fill="none"
        aria-hidden="true"
        className="h-6 w-auto shrink-0"
      >
        <path
          d="M3 22V3h8.5a5.5 5.5 0 0 1 0 11H3"
          stroke="rgb(var(--ink))"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m10.5 14 6 6"
          stroke="rgb(var(--accent))"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="21" r="2.6" fill="rgb(var(--accent))" />
      </svg>
      <span className="font-serif text-[20px] font-semibold leading-none tracking-[-0.015em] text-ink-primary">
        Rangka Hak
      </span>
    </span>
  );
}
