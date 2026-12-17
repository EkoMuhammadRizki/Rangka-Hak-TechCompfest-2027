import * as React from "react";
import { Cpu } from "lucide-react";
import { keteranganMesin } from "@/lib/mesin";
import type { MesinDiagnosa } from "@/lib/types";
import { cn } from "@/lib/utils";

interface LabelMesinProps {
  mesin: MesinDiagnosa;
  /** "ringkas" untuk satu baris di samping teks lain, "penuh" untuk blok tersendiri. */
  varian?: "ringkas" | "penuh";
  className?: string;
}

/**
 * Menyebut apa yang membaca cerita pengguna. Dipasang di setiap tempat hasil
 * diagnosa ditampilkan supaya pengguna tahu kapan AI dipakai dan kapan tidak.
 */
export function LabelMesin({
  mesin,
  varian = "ringkas",
  className,
}: LabelMesinProps) {
  const { label, penjelasan } = keteranganMesin(mesin);

  if (varian === "ringkas") {
    return (
      <p
        className={cn(
          "flex items-center gap-2 font-sans text-sm text-ink-muted",
          className
        )}
      >
        <Cpu className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.75} />
        <span>
          Dibaca oleh{" "}
          <span className="text-ink-secondary" title={penjelasan}>
            {label}
          </span>
        </span>
      </p>
    );
  }

  return (
    <div
      className={cn(
        "border-l-2 border-accent pl-4 font-sans text-sm leading-relaxed",
        className
      )}
    >
      <p className="flex items-center gap-2 font-medium text-ink-primary">
        <Cpu className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
        Dibaca oleh {label}
      </p>
      <p className="mt-1 max-w-[56ch] text-ink-muted">{penjelasan}</p>
    </div>
  );
}
