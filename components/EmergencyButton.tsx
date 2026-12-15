"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Phone, X } from "lucide-react";
import { DARURAT_DATA } from "@/lib/frontend-data";
import type { SituasiDarurat } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Disclaimer } from "@/components/Disclaimer";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function PanduanSituasi({ situasi }: { situasi: SituasiDarurat }) {
  const [selesai, setSelesai] = React.useState<number[]>([]);
  const berikutnya = situasi.langkahCepat.findIndex(
    (_, i) => !selesai.includes(i)
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-14">
      <div>
        <p className="max-w-[62ch] pb-2 font-sans text-base leading-relaxed text-ink-secondary">
          {situasi.subjudul}.{" "}
          <span className="font-medium text-ink-primary">
            {situasi.batasWaktuBaca}.
          </span>
        </p>
        <ol>
          {situasi.langkahCepat.map((langkah, i) => {
            const sudah = selesai.includes(i);
            const sekarang = i === berikutnya;
            return (
              <motion.li
                key={langkah.judul}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: i * 0.05, ease: EASE }}
                className="border-t border-line-subtle first:border-t-0"
              >
                <button
                  type="button"
                  aria-pressed={sudah}
                  onClick={() =>
                    setSelesai((lama) =>
                      sudah ? lama.filter((n) => n !== i) : [...lama, i]
                    )
                  }
                  className="grid w-full grid-cols-[36px_1fr] gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full font-sans text-base font-medium tabular-nums transition-colors duration-200",
                      sudah
                        ? "bg-success text-paper-ink"
                        : sekarang
                          ? "bg-ink-primary text-canvas-base"
                          : "border border-line text-ink-secondary"
                    )}
                  >
                    {sudah ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      i + 1
                    )}
                  </span>
                  <span>
                    <span
                      className={cn(
                        "block font-sans text-lg font-medium leading-snug transition-colors duration-200 sm:text-xl",
                        sudah ? "text-ink-muted" : "text-ink-primary"
                      )}
                    >
                      {langkah.judul}
                    </span>
                    <span
                      className={cn(
                        "mt-1.5 block max-w-[62ch] font-sans text-base leading-relaxed transition-colors duration-200",
                        sudah ? "text-ink-muted" : "text-ink-secondary"
                      )}
                    >
                      {langkah.detail}
                    </span>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ol>
        <p className="mt-4 max-w-[62ch] border-t border-line-subtle pt-5 font-sans text-base leading-relaxed text-ink-secondary">
          <span className="font-medium text-ink-primary">
            Pegangan hukummu:{" "}
          </span>
          {situasi.hakHukumSingkat}
        </p>
      </div>

      <div className="order-first lg:order-none">
        <p className="font-sans text-sm text-ink-muted">Telepon sekarang</p>
        <ul className="mt-2">
          {situasi.kontakDarurat.map((kontak) => (
            <li
              key={kontak.nama}
              className="border-t border-line-subtle first:border-t-0"
            >
              <a
                href={`tel:${kontak.nomor}`}
                className="group block py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
              >
                <span className="flex items-center gap-2.5 font-sans text-xl font-medium tabular-nums text-ink-primary transition-colors group-hover:text-danger-teks">
                  <Phone
                    className="h-4 w-4 shrink-0 text-danger-teks"
                    strokeWidth={1.75}
                  />
                  {kontak.nomor}
                </span>
                <span className="mt-1 block font-sans text-sm leading-relaxed text-ink-secondary">
                  {kontak.nama}, {kontak.keterangan}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function EmergencyGuideView({
  onCloseModal,
}: {
  onCloseModal?: () => void;
}) {
  const [dipilih, setDipilih] =
    React.useState<SituasiDarurat["id"]>("ditangkap-polisi");
  const idGaris = React.useId();
  const situasi =
    DARURAT_DATA.find((item) => item.id === dipilih) ?? DARURAT_DATA[0];

  return (
    <div>
      <div
        role="group"
        aria-label="Pilih situasi"
        className="flex flex-col border-b border-line sm:flex-row sm:gap-8"
      >
        {DARURAT_DATA.map((item) => {
          const aktif = item.id === situasi.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={aktif}
              onClick={() => setDipilih(item.id)}
              className={cn(
                "relative py-3 text-left font-serif text-xl font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger sm:pb-4 sm:text-2xl",
                aktif
                  ? "text-ink-primary"
                  : "text-ink-muted hover:text-ink-primary"
              )}
            >
              {item.judul}
              {aktif && (
                <motion.span
                  layoutId={idGaris}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="absolute inset-x-0 -bottom-px h-[3px] bg-danger"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <PanduanSituasi key={situasi.id} situasi={situasi} />
      </div>

      {onCloseModal && (
        <Link
          href="/darurat"
          onClick={onCloseModal}
          className="mt-6 inline-flex min-h-[44px] items-center font-sans text-sm text-ink-secondary underline decoration-line underline-offset-4 hover:text-ink-primary"
        >
          Buka sebagai halaman penuh
        </Link>
      )}
      <Disclaimer className="mt-10" />
    </div>
  );
}

export function EmergencyButton({
  variant = "navbar",
}: {
  variant?: "navbar" | "hero";
}) {
  const [open, setOpen] = React.useState(false);
  const tutupRef = React.useRef<HTMLButtonElement>(null);
  const pemicuRef = React.useRef<HTMLButtonElement>(null);

  // Pintasan hanya didaftarkan navbar, supaya tidak membuka dua modal sekaligus.
  React.useEffect(() => {
    if (variant !== "navbar") return;
    const onShortcut = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, [variant]);

  React.useEffect(() => {
    if (!open) return;
    const pemicu = pemicuRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    tutupRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      pemicu?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={pemicuRef}
        type="button"
        onClick={() => setOpen(true)}
        title="Alt + D"
        className={cn(
          "inline-flex items-center justify-center font-sans font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger",
          variant === "navbar"
            ? "h-11 rounded-md bg-danger px-4 text-[15px] text-danger-on hover:bg-danger-hover md:h-9"
            : "min-h-[44px] text-base text-ink-primary underline decoration-danger decoration-2 underline-offset-[6px] hover:text-danger-teks"
        )}
      >
        {variant === "navbar" ? "Darurat" : "Ini darurat"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="judul-darurat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 overflow-y-auto overscroll-contain tema-darurat"
          >
            <motion.div
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mx-auto max-w-stage px-4 pb-16 pt-6 sm:px-6 sm:pt-10"
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <h2
                  id="judul-darurat"
                  className="font-serif text-4xl font-medium tracking-[-0.02em] text-ink-primary sm:text-5xl"
                >
                  Apa yang terjadi?
                </h2>
                <button
                  ref={tutupRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 items-center gap-2 rounded-md px-3 font-sans text-[15px] text-ink-secondary transition-colors hover:bg-canvas-overlay hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                  Tutup
                </button>
              </div>
              <EmergencyGuideView onCloseModal={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
