"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { KASUS_LIST } from "@/lib/frontend-data";
import type { KasusSlug } from "@/lib/types";
import { RuteMini } from "@/components/RuteMini";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IndeksKasus() {
  const [buka, setBuka] = React.useState<KasusSlug | null>("kos-gusur");

  return (
    <section className="tema-krem py-20 sm:py-28">
      <div className="mx-auto max-w-stage px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-[18ch] font-serif text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink-primary sm:text-5xl">
            Lima masalah yang sudah kami petakan
          </h2>
          <p className="max-w-[36ch] font-sans text-base leading-relaxed text-ink-secondary">
            Buka salah satu untuk melihat rutenya. Kertas putih berarti ada
            surat yang bisa langsung kamu buat.
          </p>
        </div>

        <ul className="mt-12 overflow-hidden rounded-lg">
          {KASUS_LIST.map((kasus) => {
            const terbuka = buka === kasus.id;
            const jumlahSurat = kasus.nodes.filter((n) => n.deliverable).length;
            return (
              <li
                key={kasus.id}
                className={cn("px-5 sm:px-9", `tema-${kasus.id}`)}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={terbuka}
                    aria-controls={`rute-${kasus.id}`}
                    onClick={() => setBuka(terbuka ? null : kasus.id)}
                    className="group flex w-full items-center gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:py-6"
                  >
                    <span
                      className={cn(
                        "flex-1 font-serif text-[22px] font-medium leading-tight tracking-[-0.01em] transition-[color,transform] duration-300 ease-out sm:text-[32px]",
                        terbuka
                          ? "text-accent"
                          : "text-ink-primary group-hover:translate-x-2"
                      )}
                    >
                      {kasus.nama}
                    </span>
                    <span className="hidden font-sans text-sm tabular-nums text-ink-muted md:block">
                      {kasus.nodes.length} langkah, {jumlahSurat} surat
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 shrink-0 transition-[transform,color] duration-300 ease-out",
                        terbuka ? "rotate-45 text-accent" : "text-ink-muted"
                      )}
                      strokeWidth={1.5}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {terbuka && (
                    <motion.div
                      id={`rute-${kasus.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pt-1">
                        <p className="max-w-[60ch] font-sans text-base leading-relaxed text-ink-secondary">
                          {kasus.contohSingkat}
                        </p>

                        <RuteMini
                          nodes={kasus.nodes}
                          className="mt-9 hidden md:block"
                        />

                        <ol className="ml-2 mt-6 space-y-3 border-l border-line pl-5 md:hidden">
                          {kasus.nodes.map((n) => (
                            <li
                              key={n.id}
                              className="relative font-sans text-[15px] leading-snug text-ink-secondary"
                            >
                              <span
                                className={cn(
                                  "absolute -left-5 top-1 -translate-x-1/2",
                                  n.type === "surat"
                                    ? "h-3.5 w-2.5 rounded-[2px] bg-paper-a4"
                                    : "h-2.5 w-2.5 rounded-full border-2 border-ink-muted bg-canvas-base"
                                )}
                              />
                              {n.label}
                            </li>
                          ))}
                        </ol>

                        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                          <Link
                            href={`/kasus/${kasus.id}`}
                            className={cn(
                              buttonVariants({ variant: "light" }),
                              "group"
                            )}
                          >
                            Buka peta hak
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              strokeWidth={1.75}
                            />
                          </Link>
                          <Link
                            href={`/mulai?kasus=${kasus.id}`}
                            className="inline-flex min-h-[44px] items-center font-sans text-[15px] text-ink-secondary underline decoration-line underline-offset-4 transition-colors hover:text-ink-primary hover:decoration-accent"
                          >
                            Coba dengan contoh cerita
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
