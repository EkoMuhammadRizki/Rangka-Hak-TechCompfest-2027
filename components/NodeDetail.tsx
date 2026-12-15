"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import type { DasarHukumItem, KasusSlug, PetaHakNodeData } from "@/lib/types";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface NodeDetailProps {
  kasusId: KasusSlug;
  node: PetaHakNodeData;
  nomor: number;
  fallbackDasarHukum: DasarHukumItem[];
  /** Langkah sesudah node ini. Lebih dari satu berarti pengguna memilih jalur. */
  berikutnya: PetaHakNodeData[];
  bisaMundur: boolean;
  bukti: Record<string, boolean>;
  onBukti: (nama: string) => void;
  onMaju: (id: string) => void;
  onMundur: () => void;
}

/** Isi rincian satu langkah: alasan, pasal, bukti, surat, lalu langkah berikutnya. */
export function NodeDetail({
  kasusId,
  node,
  nomor,
  fallbackDasarHukum,
  berikutnya,
  bisaMundur,
  bukti,
  onBukti,
  onMaju,
  onMundur,
}: NodeDetailProps) {
  const gulir = React.useRef<HTMLDivElement>(null);
  const daftarPasal = node.dasarHukum?.length
    ? node.dasarHukum
    : fallbackDasarHukum;

  React.useEffect(() => {
    gulir.current?.scrollTo({ top: 0 });
  }, [node.id]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div
        ref={gulir}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={node.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <p className="font-sans text-sm tabular-nums text-ink-muted">
              Langkah {nomor}
              {node.estimasiTahap ? `, ${node.estimasiTahap}` : ""}
            </p>
            <h2 className="mt-1.5 font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.01em] text-ink-primary">
              {node.label}
            </h2>

            {node.alasan && (
              <p className="mt-4 font-sans text-base leading-relaxed text-ink-secondary">
                {node.alasan}
              </p>
            )}

            {node.deliverable?.type === "surat" && (
              <Link
                href={`/surat/${kasusId}/${node.deliverable.suratId}`}
                className={cn(buttonVariants(), "group mt-5 w-full")}
              >
                {node.deliverable.labelTombol ?? "Buat surat ini"}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            )}

            {node.dokumenDibutuhkan && node.dokumenDibutuhkan.length > 0 && (
              <section className="mt-8">
                <h3 className="font-sans text-base font-medium text-ink-primary">
                  Siapkan dulu
                </h3>
                <ul className="mt-2">
                  {node.dokumenDibutuhkan.map((nama) => {
                    const ada = Boolean(bukti[nama]);
                    return (
                      <li key={nama}>
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={ada}
                          onClick={() => onBukti(nama)}
                          className="group grid min-h-[44px] w-full grid-cols-[20px_1fr] items-start gap-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-5 w-5 items-center justify-center rounded-sm border transition-colors duration-150",
                              ada
                                ? "border-accent bg-accent text-accent-on"
                                : "border-ink-muted group-hover:border-ink-primary"
                            )}
                          >
                            {ada && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          </span>
                          <span
                            className={cn(
                              "font-sans text-[15px] leading-snug transition-colors duration-150",
                              ada
                                ? "text-ink-muted line-through"
                                : "text-ink-primary"
                            )}
                          >
                            {nama}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <section className="mt-8">
              <h3 className="font-sans text-base font-medium text-ink-primary">
                Dasar hukumnya
              </h3>
              <dl className="mt-3 space-y-5">
                {daftarPasal.map((p) => (
                  <div key={`${p.uu}-${p.pasal}`}>
                    <dt className="font-sans text-[15px] font-medium leading-snug text-accent">
                      {p.pasal}
                    </dt>
                    <dd className="mt-1 font-sans text-[15px] leading-relaxed text-ink-primary">
                      {p.inti}
                    </dd>
                    <dd className="mt-1 font-sans text-[13px] leading-relaxed text-ink-muted">
                      {p.uu}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="border-t border-line-subtle px-5 py-4 sm:px-7">
        {berikutnya.length > 1 && (
          <p className="mb-2.5 font-sans text-sm text-ink-secondary">
            Pilih jalurmu
          </p>
        )}
        <div className="flex items-stretch gap-2.5">
          <button
            type="button"
            onClick={onMundur}
            disabled={!bisaMundur}
            aria-label="Langkah sebelumnya"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "h-auto min-h-[48px] w-12 shrink-0 px-0"
            )}
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
          {berikutnya.length === 0 ? (
            <p className="flex flex-1 items-center font-sans text-[15px] text-ink-secondary">
              Ini langkah terakhir
            </p>
          ) : (
            <div className="flex flex-1 flex-col gap-2">
              {berikutnya.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onMaju(n.id)}
                  className={cn(
                    buttonVariants({ variant: "secondary" }),
                    "group h-auto min-h-[48px] w-full justify-between py-2.5 pl-4 pr-3.5 text-left leading-snug"
                  )}
                >
                  <span>{n.label}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface LembarBawahProps {
  buka: boolean;
  onTutup: () => void;
  children: React.ReactNode;
  className?: string;
}

/** Wadah rincian untuk layar kecil. Di desktop rincian menempel di samping peta. */
export function LembarBawah({
  buka,
  onTutup,
  children,
  className,
}: LembarBawahProps) {
  const tutupRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!buka) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onTutup();
    };
    window.addEventListener("keydown", onKey);
    tutupRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [buka, onTutup]);

  return (
    <AnimatePresence>
      {buka && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rincian langkah"
          className="fixed inset-0 z-50 flex items-end lg:hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onTutup}
            className="absolute inset-0 bg-black/60"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.34, ease: EASE }}
            className={cn(
              "relative flex h-[82svh] w-full flex-col rounded-t-xl border-t border-line bg-canvas-raised",
              className
            )}
          >
            <button
              ref={tutupRef}
              type="button"
              onClick={onTutup}
              className="flex h-12 shrink-0 items-center justify-end gap-2 border-b border-line-subtle px-5 font-sans text-[15px] text-ink-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
              Tutup
            </button>
            <div className="min-h-0 flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
