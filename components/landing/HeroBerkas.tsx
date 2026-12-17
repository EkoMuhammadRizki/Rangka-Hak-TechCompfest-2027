"use client";

import * as React from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BERKAS_CERITA, type BerkasCerita } from "@/lib/berkas";
import { KASUS_DATA } from "@/lib/frontend-data";
import { LatarPeta } from "@/components/LatarPeta";
import { Garis } from "@/components/Garis";
import { EmergencyButton } from "@/components/EmergencyButton";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const JARAK_LEMPAR = 110;

/** Posisi tiap lembar di tumpukan, dari yang paling atas. */
const TUMPUKAN = [
  { rotate: -1.2, x: 0, y: 0 },
  { rotate: 2.6, x: 12, y: 8 },
  { rotate: -3.8, x: -8, y: 14 },
];

const VARIAN_LEMBAR = {
  keluar: (arah: number) => ({
    x: arah * 620,
    y: 40,
    rotate: arah * 16,
    opacity: 0,
    transition: { duration: 0.38, ease: [0.4, 0, 1, 1] },
  }),
};

interface LembarProps {
  berkas: BerkasCerita;
  urutan: number;
  arah: number;
  onLempar: (arah: number) => void;
}

function Lembar({ berkas, urutan, arah, onLempar }: LembarProps) {
  const kasus = KASUS_DATA[berkas.kasusId];
  const palingAtas = urutan === 0;
  const gerakMinimal = useReducedMotion();
  const tanda = berkas.cerita.filter((p) => p.pasal !== undefined);
  const jumlahTanda = tanda.length;

  const [tersapu, setTersapu] = React.useState(0);
  const [pilih, setPilih] = React.useState(0);
  const [garis, setGaris] = React.useState<{ dari: number; ke: number } | null>(
    null
  );
  const wadah = React.useRef<HTMLElement>(null);
  const tandaRef = React.useRef<Array<HTMLElement | null>>([]);
  const catatanRef = React.useRef<HTMLDivElement>(null);

  const geser = useMotionValue(0);
  const putar = useTransform(geser, [-300, 300], [-9, 7]);

  React.useEffect(() => {
    if (!palingAtas) return;
    // Tunggu splash selesai supaya sapuan stabilonya terlihat.
    const jeda = document.documentElement.dataset.splash === "main" ? 1500 : 0;
    const jam = Array.from({ length: jumlahTanda }, (_, i) =>
      window.setTimeout(
        () => setTersapu(i + 1),
        gerakMinimal ? 0 : jeda + 650 + i * 600
      )
    );
    return () => jam.forEach((j) => window.clearTimeout(j));
  }, [palingAtas, gerakMinimal, jumlahTanda]);

  React.useEffect(() => {
    if (!palingAtas) return;
    const ukur = () => {
      const m = tandaRef.current[pilih];
      const c = catatanRef.current;
      if (m && c) setGaris({ dari: m.offsetTop + 14, ke: c.offsetTop + 12 });
    };
    ukur();
    const pengamat = new ResizeObserver(ukur);
    if (wadah.current) pengamat.observe(wadah.current);
    return () => pengamat.disconnect();
  }, [palingAtas, pilih]);

  const pasalAktif = kasus.dasarHukumUtama[tanda[pilih]?.pasal ?? 0];
  const gaya = TUMPUKAN[urutan] ?? TUMPUKAN[2];

  return (
    <motion.div
      className="absolute inset-0"
      style={{ zIndex: 10 - urutan }}
      custom={arah}
      variants={VARIAN_LEMBAR}
      initial={{ opacity: 0, y: -36, rotate: gaya.rotate * 3 }}
      animate={{ opacity: 1, ...gaya }}
      exit="keluar"
      transition={{ duration: 0.55, ease: EASE, delay: (2 - urutan) * 0.07 }}
    >
      <motion.article
        ref={wadah}
        aria-hidden={!palingAtas}
        drag={palingAtas ? "x" : false}
        dragSnapToOrigin
        dragElastic={0.7}
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={(_, info: PanInfo) => {
          if (
            Math.abs(info.offset.x) > JARAK_LEMPAR ||
            Math.abs(info.velocity.x) > 550
          ) {
            onLempar(info.offset.x >= 0 ? 1 : -1);
          }
        }}
        style={{ x: geser, rotate: putar }}
        className={cn(
          "kertas relative flex h-full flex-col rounded-sm border border-paper-line py-6 pl-14 pr-5 sm:py-9 sm:pl-[72px] sm:pr-10",
          palingAtas &&
            "cursor-grab touch-pan-y select-none active:cursor-grabbing"
        )}
      >
        <p className="font-sans text-sm text-paper-soft">{berkas.pencerita}</p>

        <p className="mt-4 font-legal text-[20px] leading-[1.55] sm:mt-6 sm:text-[25px] sm:leading-[1.5]">
          {berkas.cerita.map((potongan) => {
            if (potongan.pasal === undefined) {
              return <span key={potongan.teks}>{potongan.teks}</span>;
            }
            const nomor = tanda.indexOf(potongan);
            return (
              <span
                key={potongan.teks}
                ref={(el) => {
                  tandaRef.current[nomor] = el;
                }}
                role="button"
                tabIndex={palingAtas ? 0 : -1}
                aria-pressed={pilih === nomor}
                data-on={palingAtas && tersapu > nomor}
                onMouseEnter={() => setPilih(nomor)}
                onFocus={() => setPilih(nomor)}
                onClick={() => setPilih(nomor)}
                className={cn(
                  "stabilo cursor-pointer rounded-[2px] underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-paper-ink",
                  pilih === nomor &&
                    "underline decoration-paper-ink decoration-1"
                )}
              >
                {potongan.teks}
              </span>
            );
          })}
        </p>

        {palingAtas && garis && tersapu > 0 && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-full w-14 overflow-visible sm:left-4"
          >
            <Garis
              key={`${pilih}-${garis.dari}-${garis.ke}`}
              d={`M46 ${garis.dari}H30Q22 ${garis.dari} 22 ${garis.dari + 8}V${garis.ke - 8}Q22 ${garis.ke} 30 ${garis.ke}H46`}
              stroke="#B45309"
              duration={0.6}
            />
          </svg>
        )}

        <div
          ref={catatanRef}
          className="mt-auto min-h-[164px] sm:min-h-[128px]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pilih}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              <p className="font-sans text-[15px] font-semibold text-paper-accent">
                {pasalAktif?.pasal}
                <span className="font-normal text-paper-soft">
                  , {pasalAktif?.uu.split(" (")[0].split(" tentang")[0]}
                </span>
              </p>
              <p className="mt-1.5 max-w-[46ch] font-sans text-[15px] leading-relaxed text-paper-ink">
                {pasalAktif?.inti}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function HeroBerkas() {
  const [indeks, setIndeks] = React.useState(0);
  const [arah, setArah] = React.useState(1);
  const jumlah = BERKAS_CERITA.length;
  const aktif = BERKAS_CERITA[indeks];

  const ganti = (tujuan: number, arahBaru: number) => {
    setArah(arahBaru);
    setIndeks(tujuan % jumlah);
  };

  const terlihat = [0, 1, 2].map((u) => BERKAS_CERITA[(indeks + u) % jumlah]);

  return (
    <section
      className={cn(
        "tema-alih relative overflow-hidden",
        `tema-${aktif.kasusId}`
      )}
    >
      <LatarPeta />
      <div className="relative mx-auto grid max-w-stage grid-cols-1 items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:min-h-[calc(100svh-64px)] lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:py-14">
        <div>
          <h1 className="font-serif text-[clamp(38px,10.4vw,56px)] font-medium leading-[1.04] tracking-[-0.025em] text-ink-primary lg:text-[clamp(52px,5vw,70px)]">
            <span className="relative block overflow-hidden pb-[0.14em]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={aktif.pertanyaan}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-110%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="block whitespace-nowrap text-accent"
                >
                  {aktif.pertanyaan}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="block">Ini hakmu,</span>
            <span className="block">ini suratnya.</span>
          </h1>

          <p className="mt-6 max-w-[44ch] font-sans text-lg leading-relaxed text-ink-secondary">
            Ceritakan masalahnya seperti ke teman. Rangka Hak menunjukkan pasal
            yang melindungimu, langkah yang bisa diambil, dan surat resmi yang
            siap dikirim.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/mulai"
              data-tour="hero-mulai"
              className="group inline-flex h-12 items-center gap-2.5 rounded-md bg-accent px-6 font-sans text-base font-medium text-accent-on transition-[background-color,transform] duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-base active:scale-[0.98]"
            >
              Ceritakan masalahku
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
            <EmergencyButton variant="hero" />
          </div>
        </div>

        <div>
          <div className="relative mx-auto h-[500px] w-full max-w-[540px]">
            <AnimatePresence custom={arah}>
              {terlihat.map((berkas, urutan) => (
                <Lembar
                  key={berkas.kasusId}
                  berkas={berkas}
                  urutan={urutan}
                  arah={arah}
                  onLempar={(a) => ganti(indeks + 1, a)}
                />
              ))}
            </AnimatePresence>
          </div>

          <div
            role="group"
            aria-label="Pilih contoh kasus"
            className="mx-auto mt-9 flex max-w-[540px] flex-wrap gap-x-5 gap-y-1"
          >
            {BERKAS_CERITA.map((berkas, i) => (
              <button
                key={berkas.kasusId}
                type="button"
                aria-pressed={i === indeks}
                onClick={() => i !== indeks && ganti(i, i > indeks ? -1 : 1)}
                className={cn(
                  "relative min-h-[44px] font-sans text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  i === indeks
                    ? "text-ink-primary"
                    : "text-ink-muted hover:text-ink-primary"
                )}
              >
                {berkas.label}
                {i === indeks && (
                  <motion.span
                    layoutId="berkas-aktif"
                    transition={{ duration: 0.32, ease: EASE }}
                    className="absolute inset-x-0 bottom-2 h-0.5 bg-accent"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
