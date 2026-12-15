import Link from "next/link";
import { cn } from "@/lib/utils";

interface DisclaimerProps {
  className?: string;
  compact?: boolean;
}

export function Disclaimer({ className, compact = false }: DisclaimerProps) {
  return (
    <aside
      aria-label="Batas tanggung jawab literasi hukum"
      className={cn(
        "border-t border-line-subtle pt-5",
        !compact && "grid gap-3 md:grid-cols-[220px_1fr] md:gap-8",
        className
      )}
    >
      <p className="font-sans text-sm font-medium text-ink-primary">
        Batas alat ini
      </p>
      <p
        className={cn(
          "max-w-[68ch] font-sans text-sm leading-relaxed text-ink-secondary",
          compact && "mt-1.5"
        )}
      >
        Rangka Hak adalah tool literasi hukum untuk membantu Anda memahami hak
        dan langkah awal. Rangka Hak bukan pengganti nasihat hukum dari
        pengacara. Untuk kasus dengan risiko tinggi (ancaman fisik, penjara,
        kerugian &gt; Rp 10 juta), konsultasikan dengan{" "}
        <Link
          href="/tentang#rujukan-lbh"
          className="text-ink-primary underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
        >
          LBH terdekat
        </Link>{" "}
        atau pengacara berlisensi.
      </p>
    </aside>
  );
}
