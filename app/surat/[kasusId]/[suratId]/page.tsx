"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { KASUS_DATA, SURAT_TEMPLATES } from "@/lib/frontend-data";
import type { KasusSlug, SuratSlug } from "@/lib/types";
import { cn } from "@/lib/utils";
import { FormSurat } from "@/components/FormSurat";
import { buttonVariants } from "@/components/ui/Button";
import { Disclaimer } from "@/components/Disclaimer";

const ALL_SURAT_SLUGS: SuratSlug[] = [
  "somasi",
  "teguran",
  "pengaduan",
  "mediasi",
  "kuasa",
];

export default function GeneratorSuratPage() {
  const params = useParams<{ kasusId: string; suratId: string }>();
  const rawKasus = params?.kasusId ?? "kos-gusur";
  const rawSurat = params?.suratId ?? "somasi";

  const validKasus = rawKasus in KASUS_DATA;
  const validSurat = rawSurat in SURAT_TEMPLATES;

  if (!validKasus || !validSurat) {
    return (
      <div className="mx-auto max-w-stage px-4 py-20 sm:px-6 sm:py-28">
        <h1 className="max-w-[18ch] font-serif text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink-primary sm:text-5xl">
          Surat ini tidak tersedia
        </h1>
        <Link href="/kasus/kos-gusur" className={cn(buttonVariants(), "mt-8")}>
          Kembali ke peta hak
        </Link>
        <Disclaimer className="mt-20" />
      </div>
    );
  }

  const kasus = KASUS_DATA[rawKasus as KasusSlug];
  const template = SURAT_TEMPLATES[rawSurat as SuratSlug];

  const judul = template.nama.split(" (")[0];

  return (
    <div className={`tema-${kasus.id}`}>
      <div className="mx-auto max-w-stage px-4 pb-20 pt-6 sm:px-6">
        <div className="no-print">
          <div className="flex flex-col gap-x-8 gap-y-1 md:flex-row md:items-center md:justify-between">
            <Link
              href={`/kasus/${kasus.id}`}
              className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-sm text-ink-secondary transition-colors hover:text-ink-primary"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                strokeWidth={1.75}
              />
              {kasus.nama}
            </Link>
            <nav
              aria-label="Ganti jenis surat"
              className="-mx-4 flex gap-6 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0"
            >
              {ALL_SURAT_SLUGS.map((slug) => {
                const active = slug === template.id;
                return (
                  <Link
                    key={slug}
                    href={`/surat/${kasus.id}/${slug}`}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex min-h-[44px] shrink-0 items-center font-sans text-sm capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                      active
                        ? "text-ink-primary"
                        : "text-ink-muted hover:text-ink-primary"
                    )}
                  >
                    {slug}
                    {active && (
                      <span className="absolute inset-x-0 bottom-1.5 h-0.5 bg-accent" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <header className="grid gap-4 pb-10 pt-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-ink-primary sm:text-[54px]">
              {judul}
            </h1>
            <p className="max-w-[52ch] font-sans text-base leading-relaxed text-ink-secondary">
              {template.deskripsi}
            </p>
          </header>
        </div>

        <FormSurat
          key={`${kasus.id}-${template.id}`}
          kasus={kasus}
          template={template}
        />

        <Disclaimer className="no-print mt-20" />
      </div>
    </div>
  );
}
