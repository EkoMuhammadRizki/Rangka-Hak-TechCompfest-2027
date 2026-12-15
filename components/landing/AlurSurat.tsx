"use client";

import * as React from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

/** Warna latar ikut berganti di tiap tahap. */
const TEMA_TAHAP = ["order-online", "hutang-teman", "kos-gusur"];

const TAHAP = [
  {
    judul: "Tulis ceritanya",
    isi: "Pakai bahasa sehari-hari. Siapa, kapan, dan bukti yang kamu punya ditandai otomatis selagi kamu mengetik.",
    henti: 0.14,
  },
  {
    judul: "Ikuti rutenya",
    isi: "Setiap langkah menyebut pasalnya dalam bahasa biasa. Di persimpangan, kamu yang memilih jalur.",
    henti: 0.57,
  },
  {
    judul: "Kirim suratnya",
    isi: "Ceritamu mengisi surat resmi ukuran A4. Periksa, unduh PDF, lalu tanda tangani.",
    henti: 0.98,
  },
];

/** Rentang scroll saat tiap lembar menutup lembar sebelumnya. */
const MASUK: Array<[number, number]> = [
  [0, 0.01],
  [0.24, 0.42],
  [0.6, 0.78],
];

interface LembarProps {
  progres: MotionValue<number>;
}

function LembarCerita({ progres }: LembarProps) {
  const a = useTransform(progres, [0, 0.07], ["0% 82%", "100% 82%"]);
  const b = useTransform(progres, [0.06, 0.13], ["0% 82%", "100% 82%"]);
  const c = useTransform(progres, [0.12, 0.2], ["0% 82%", "100% 82%"]);
  return (
    <div className="kertas h-full rounded-sm border border-paper-line p-6 sm:p-12">
      <p className="font-sans text-sm text-paper-soft">Ceritamu</p>
      <p className="mt-5 font-legal text-[21px] leading-[1.6] sm:text-[29px]">
        Saya mahasiswa rantau.{" "}
        <motion.span
          className="stabilo !transition-none"
          style={{ backgroundSize: a }}
        >
          Pemilik kos
        </motion.span>{" "}
        meminta saya mengosongkan kamar{" "}
        <motion.span
          className="stabilo !transition-none"
          style={{ backgroundSize: b }}
        >
          besok sore
        </motion.span>
        , padahal{" "}
        <motion.span
          className="stabilo !transition-none"
          style={{ backgroundSize: c }}
        >
          bukti transfer
        </motion.span>{" "}
        sewa saya masih berlaku sampai akhir bulan depan.
      </p>
    </div>
  );
}

const TITIK_PETA = [
  { x: 40, y: 50, label: "Kumpulkan bukti bayar", surat: false },
  { x: 40, y: 155, label: "Kirim surat somasi", surat: true },
  { x: 40, y: 260, label: "Tunggu 3 sampai 7 hari", surat: false },
  { x: 40, y: 375, label: "Mediasi di RT", surat: true },
  { x: 270, y: 375, label: "Gugatan sederhana", surat: false },
];
const CABANG = "M40 260C40 330 270 305 270 375";

function LembarPeta({ progres }: LembarProps) {
  const utama = useTransform(progres, [0.4, 0.56], [0, 1]);
  return (
    <div className="h-full rounded-sm border border-line bg-canvas-raised p-6 sm:p-12">
      <p className="font-sans text-sm text-ink-muted">Rutemu</p>
      <svg
        viewBox="20 20 470 390"
        preserveAspectRatio="xMinYMid meet"
        className="mt-3 h-[calc(100%-32px)] w-full"
        role="img"
        aria-label="Rute kasus kos: kumpulkan bukti, kirim somasi, tunggu tanggapan, lalu mediasi atau gugatan sederhana"
      >
        <path
          d={`M40 50V375${CABANG}`}
          fill="none"
          stroke="rgb(var(--line))"
          strokeWidth="2"
        />
        <motion.path
          d="M40 50V375"
          fill="none"
          stroke="rgb(var(--accent))"
          strokeWidth="3.5"
          style={{ pathLength: utama }}
        />
        {TITIK_PETA.map((t) => (
          <g key={t.label}>
            {t.surat ? (
              <rect
                x={t.x - 10}
                y={t.y - 14}
                width="20"
                height="28"
                rx="2"
                fill="#FAF9F5"
              />
            ) : (
              <circle
                cx={t.x}
                cy={t.y}
                r="9"
                fill="rgb(var(--raised))"
                stroke="rgb(var(--ink))"
                strokeWidth="2.5"
              />
            )}
            <text
              x={t.x + 26}
              y={t.y + 7}
              fill="rgb(var(--ink))"
              fontSize="20"
              className="font-sans"
            >
              {t.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function LembarSurat({ progres }: LembarProps) {
  const tandaTangan = useTransform(progres, [0.8, 0.96], [0, 1]);
  return (
    <div className="kertas flex h-full flex-col overflow-hidden rounded-sm border border-paper-line p-6 font-legal text-[14px] leading-[1.5] sm:p-12 sm:text-[17px]">
      <p className="border-b border-paper-ink pb-3 text-center text-[16px] font-bold sm:text-[20px]">
        Surat Somasi
      </p>
      <p className="mt-4 text-right">Semarang, 15 Desember 2026</p>
      <p className="mt-2">
        Kepada Yth.
        <br />
        <strong>Bapak Hendra Wijaya</strong>
      </p>
      <p className="mt-3">
        Dengan hormat, melalui surat ini saya menyampaikan peringatan hukum
        resmi. Sewa kamar telah saya bayar lunas, dan kesepakatan itu mengikat
        kedua belah pihak menurut Pasal 1338 KUHPerdata.
      </p>
      <p className="mt-3 hidden sm:block">
        Saya memberikan waktu paling lambat 7 (tujuh) hari kalender sejak surat
        ini diterima untuk penyelesaian secara kekeluargaan.
      </p>
      <div className="ml-auto mt-auto w-44 text-center">
        <p>Hormat saya,</p>
        <svg
          viewBox="0 0 170 66"
          className="mx-auto h-11 w-40 sm:h-14"
          aria-hidden="true"
        >
          <motion.path
            d="M14 44C22 10 36 6 34 24 32 42 18 46 24 34 32 20 48 22 46 36 44 48 56 40 62 28 60 44 70 46 78 28 74 52 62 60 66 50 72 38 92 34 98 26 92 46 106 44 112 28 110 42 122 44 156 18"
            fill="none"
            stroke="#141416"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: tandaTangan }}
          />
        </svg>
        <p className="border-t border-paper-ink pt-1 font-bold">Bayu Pratama</p>
      </div>
    </div>
  );
}

function Lapisan({
  indeks,
  progres,
  children,
}: LembarProps & { indeks: number; children: React.ReactNode }) {
  const rotate = useTransform(progres, MASUK[indeks], [22, 0]);
  const y = useTransform(progres, MASUK[indeks], ["130%", "0%"]);
  return (
    <motion.div
      className="absolute inset-0"
      style={
        indeks === 0 ? undefined : { rotate, y, transformOrigin: "bottom left" }
      }
    >
      {children}
    </motion.div>
  );
}

/**
 * Tiga lembar yang menutup satu sama lain mengikuti scroll. Struktur "lembar
 * berputar masuk" diadaptasi dari Story Scroll (21st.dev/@boudjadjasamira).
 */
export function AlurSurat() {
  const ref = React.useRef<HTMLElement>(null);
  const gerakMinimal = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [tahap, setTahap] = React.useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setTahap(v < 0.33 ? 0 : v < 0.69 ? 1 : 2);
  });

  const keTahap = (henti: number) => {
    const el = ref.current;
    if (!el) return;
    const atas = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: atas + (el.offsetHeight - window.innerHeight) * henti,
      behavior: gerakMinimal ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={ref}
      aria-label="Cara kerja Rangka Hak"
      className={cn(
        "tema-alih relative h-[340vh]",
        `tema-${TEMA_TAHAP[tahap]}`
      )}
    >
      <div className="sticky top-16 flex h-[calc(100svh-64px)] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-stage gap-7 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
          <div>
            <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink-primary sm:text-5xl">
              Dari cerita jadi surat
            </h2>
            <ol className="mt-4 lg:mt-10">
              {TAHAP.map((t, i) => {
                const aktif = i === tahap;
                return (
                  <li
                    key={t.judul}
                    className={cn("lg:block", !aktif && "hidden")}
                  >
                    <button
                      type="button"
                      onClick={() => keTahap(t.henti)}
                      aria-current={aktif ? "step" : undefined}
                      className="group block w-full py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:py-4"
                    >
                      <span
                        className={cn(
                          "block font-sans text-xl font-medium transition-colors duration-300 lg:text-2xl",
                          aktif
                            ? "text-accent"
                            : "text-ink-muted group-hover:text-ink-primary"
                        )}
                      >
                        {t.judul}
                      </span>
                      <span
                        className={cn(
                          "mt-1.5 block min-h-[72px] max-w-[42ch] font-sans text-base leading-relaxed transition-colors duration-300 lg:min-h-0",
                          aktif ? "text-ink-primary" : "text-ink-muted"
                        )}
                      >
                        {t.isi}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="relative h-[min(430px,54svh)] lg:h-[min(600px,74svh)]">
            <Lapisan indeks={0} progres={scrollYProgress}>
              <LembarCerita progres={scrollYProgress} />
            </Lapisan>
            <Lapisan indeks={1} progres={scrollYProgress}>
              <LembarPeta progres={scrollYProgress} />
            </Lapisan>
            <Lapisan indeks={2} progres={scrollYProgress}>
              <LembarSurat progres={scrollYProgress} />
            </Lapisan>
          </div>
        </div>
      </div>
    </section>
  );
}
