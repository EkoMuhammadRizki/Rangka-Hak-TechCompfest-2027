import { cn } from "@/lib/utils";

const JALAN_UTAMA = [
  "M-40 610C180 560 250 420 430 400S760 470 900 330 1180 120 1480 150",
  "M300-40C330 130 250 260 430 400S640 720 610 860",
  "M900 330C960 470 1090 560 1060 860",
];

const JALAN_KECIL = [
  "M-40 250 290 190 480 40 520-40",
  "M290 190 250 300",
  "M60-40 130 230 90 590",
  "M-40 420 210 480",
  "M430 400 700 190 660-40",
  "M560 298 760 440",
  "M700 190 960 100 940-40",
  "M960 100 1000 258",
  "M610 620 830 590 900 330",
  "M830 590 860 860",
  "M250 860 340 690 545 640",
  "M340 690 160 570",
  "M1010 480 1250 420 1480 470",
  "M1250 420 1210 180 1280-40",
  "M1250 420 1300 660 1480 700",
  "M1075 680 1300 660 1270 860",
];

/** Denah jalan sebagai latar blok warna. Induknya harus `relative`. */
export function LatarPeta({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={cn(
        "no-print pointer-events-none absolute inset-0 h-full w-full",
        className
      )}
    >
      <g
        stroke="rgb(var(--overlay))"
        strokeWidth="12"
        strokeLinejoin="round"
        opacity="0.55"
      >
        {JALAN_KECIL.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g stroke="rgb(var(--raised))" strokeWidth="34">
        {JALAN_UTAMA.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
