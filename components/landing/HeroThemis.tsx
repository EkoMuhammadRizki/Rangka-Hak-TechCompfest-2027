"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Compass, FileText, GitBranch, Scale } from "lucide-react";
import ladyJusticeImg from "@/app/Lady_Justice.png";
import { BERKAS_CERITA } from "@/lib/berkas";
import { KASUS_DATA, SURAT_TEMPLATES } from "@/lib/frontend-data";
import type { SuratSlug } from "@/lib/types";
import { LatarPeta } from "@/components/LatarPeta";
import { EmergencyButton } from "@/components/EmergencyButton";
import { useTour } from "@/components/TourProvider";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type PinId = "timbangan" | "mata" | "pedang";

interface PinThemis {
  id: PinId;
  nomor: string;
  label: string;
  peran: string;
  /** Posisi persentase terkunci langsung pada kanvas 3:4 Lady_Justice.png */
  left: string;
  top: string;
  rataKanan?: boolean;
  sudutKompas: number;
}

const PIN_THEMIS: PinThemis[] = [
  {
    id: "timbangan",
    nomor: "01",
    label: "Timbangan pasal",
    peran: "Dasar hukum terkurasi",
    left: "53.5%",
    top: "43.5%",
    sudutKompas: 0,
  },
  {
    id: "mata",
    nomor: "02",
    label: "Akses setara",
    peran: "Peta langkah tanpa akun",
    left: "73.5%",
    top: "35.5%",
    sudutKompas: -14,
  },
  {
    id: "pedang",
    nomor: "03",
    label: "Surat resmi A4",
    peran: "Dokumen siap cetak",
    left: "92%",
    top: "75%",
    rataKanan: true,
    sudutKompas: 14,
  },
];

export function HeroThemis() {
  const [indeksKasus, setIndeksKasus] = React.useState(0);
  const [pinAktif, setPinAktif] = React.useState<PinId>("timbangan");
  const [dijedaUser, setDijedaUser] = React.useState(false);

  const gerakMinimal = useReducedMotion();
  const { startTour } = useTour();

  // Parallax pointer halus untuk kedalaman berlapis pada panggung Themis
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const halusX = useSpring(pointerX, { stiffness: 110, damping: 24, mass: 0.6 });
  const halusY = useSpring(pointerY, { stiffness: 110, damping: 24, mass: 0.6 });

  const patungX = useTransform(halusX, [-0.5, 0.5], [-7, 7]);
  const patungY = useTransform(halusY, [-0.5, 0.5], [-5, 5]);
  const kartuX = useTransform(halusX, [-0.5, 0.5], [10, -10]);
  const kartuY = useTransform(halusY, [-0.5, 0.5], [7, -7]);
  const kompasX = useTransform(halusX, [-0.5, 0.5], [-4, 4]);

  // Pergantian tenang otomatis antar-kasus sampai pengguna berinteraksi sendiri
  React.useEffect(() => {
    if (gerakMinimal || dijedaUser) return;
    const interval = window.setInterval(() => {
      setIndeksKasus((lama) => (lama + 1) % BERKAS_CERITA.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [gerakMinimal, dijedaUser]);

  const berkas = BERKAS_CERITA[indeksKasus];
  const kasus = KASUS_DATA[berkas.kasusId];
  const pasalUtama = kasus.dasarHukumUtama[0];
  const suratIds = Array.from(
    new Set(
      kasus.nodes
        .map((n) => n.deliverable?.suratId)
        .filter((s): s is SuratSlug => Boolean(s))
    )
  );
  const suratUtama = SURAT_TEMPLATES[suratIds[0] ?? "somasi"];
  const buktiUtama =
    kasus.nodes.flatMap((n) => n.dokumenDibutuhkan ?? []).slice(0, 2);
  const infoPin =
    PIN_THEMIS.find((p) => p.id === pinAktif) ?? PIN_THEMIS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gerakMinimal) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const sudutBusur = indeksKasus * 9 + infoPin.sudutKompas;

  return (
    <section
      className={cn(
        "tema-alih relative overflow-hidden",
        `tema-${berkas.kasusId}`
      )}
    >
      <LatarPeta />

      <div className="relative mx-auto grid max-w-stage grid-cols-1 items-center gap-10 px-4 pb-0 pt-10 sm:px-6 lg:min-h-[calc(100svh-64px)] lg:grid-cols-[1.06fr_1fr] lg:gap-12 lg:pt-12">
        {/* Kolom kiri: Identitas sistem Rangka Hak & kontrol kasus */}
        <div className="pb-6 lg:pb-16">
          <p className="font-sans text-sm font-medium text-accent">
            Sistem navigasi literasi hukum harian · SDG 16.3
          </p>

          <h1 className="mt-3 font-serif text-[clamp(36px,9.2vw,54px)] font-medium leading-[1.05] tracking-[-0.025em] text-ink-primary lg:text-[clamp(48px,4.6vw,66px)]">
            <span className="relative block overflow-hidden pb-[0.12em]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={berkas.pertanyaan}
                  initial={{ y: "108%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-108%" }}
                  transition={{ duration: 0.48, ease: EASE }}
                  className="block text-accent"
                >
                  {berkas.pertanyaan}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="block">Pahami hakmu,</span>
            <span className="block">pegang surat resminya.</span>
          </h1>

          <p className="mt-5 max-w-[50ch] font-sans text-base leading-relaxed text-ink-secondary sm:text-lg">
            <strong className="font-medium text-ink-primary">Rangka Hak</strong>{" "}
            adalah pertolongan pertama literasi hukum untuk warga Indonesia.
            Ceritakan masalahmu dengan bahasa biasa, lalu telusuri peta langkah
            keputusan, terjemahan pasal resmi, hingga surat hukum PDF A4 siap
            kirim — gratis dan tanpa akun.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3.5">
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

            <button
              type="button"
              onClick={() => startTour(0)}
              className="inline-flex h-12 items-center gap-2 rounded-md border border-line px-5 font-sans text-[15px] font-medium text-ink-primary transition-colors duration-150 hover:border-ink-muted hover:bg-canvas-overlay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Compass className="h-4 w-4 text-accent" strokeWidth={1.75} />
              Mulai tour
            </button>

            <EmergencyButton variant="hero" />
          </div>

          {/* Pemilih 5 kasus harian: mengganti warna hero & isi berkas di panggung Themis */}
          <div className="mt-10 border-t border-line-subtle pt-5">
            <p className="font-sans text-xs text-ink-muted">
              Uji simulasi kasus pada panggung Themis
            </p>
            <div
              role="group"
              aria-label="Pilih simulasi kasus hukum"
              className="mt-2 flex flex-wrap gap-x-5 gap-y-1"
            >
              {BERKAS_CERITA.map((item, i) => {
                const aktif = i === indeksKasus;
                return (
                  <button
                    key={item.kasusId}
                    type="button"
                    aria-pressed={aktif}
                    onClick={() => {
                      setDijedaUser(true);
                      setIndeksKasus(i);
                    }}
                    className={cn(
                      "relative min-h-[40px] font-sans text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      aktif
                        ? "font-medium text-ink-primary"
                        : "text-ink-muted hover:text-ink-primary"
                    )}
                  >
                    {item.label}
                    {aktif && (
                      <motion.span
                        layoutId="themis-kasus-garis"
                        transition={{ duration: 0.32, ease: EASE }}
                        className="absolute inset-x-0 bottom-1.5 h-0.5 bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kolom kanan: Panggung interaktif Lady Justice (Themis) + Kartu Berkas Hidup */}
        <div
          onPointerEnter={() => setDijedaUser(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative mx-auto h-[490px] w-full max-w-[560px] select-none self-end sm:h-[570px] lg:h-[min(660px,calc(100svh-84px))] lg:max-w-none"
        >
          {/* Busur kompas navigasi hukum di belakang Themis */}
          <motion.svg
            viewBox="0 0 420 420"
            aria-hidden="true"
            style={gerakMinimal ? undefined : { x: kompasX }}
            animate={{ rotate: sudutBusur }}
            transition={{ duration: 0.65, ease: EASE }}
            className="pointer-events-none absolute right-2 top-8 h-[320px] w-[320px] text-line opacity-65 sm:right-6 sm:top-10 sm:h-[400px] sm:w-[400px]"
          >
            <circle
              cx="210"
              cy="210"
              r="188"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 7"
            />
            <circle
              cx="210"
              cy="210"
              r="142"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="22"
              y1="210"
              x2="72"
              y2="210"
              stroke="rgb(var(--accent))"
              strokeWidth="1.5"
            />
            <line
              x1="210"
              y1="22"
              x2="210"
              y2="56"
              stroke="currentColor"
              strokeWidth="1"
            />
          </motion.svg>

          {/* Kanvas 3:4 yang mengunci posisi patung Themis dan 3 titik pin interaktifnya */}
          <motion.div
            style={
              gerakMinimal ? undefined : { x: patungX, y: patungY }
            }
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className=" absolute bottom-0 -right-4 aspect-[3/4] h-[128%] w-auto sm:-right-2"
          >
            <Image
              src={ladyJusticeImg}
              alt="Patung Lady Justice Themis memegang timbangan keadilan dan pedang hukum"
              priority
              sizes="(max-width: 768px) 92vw, 48vw"
              className="pointer-events-none h-full w-full object-contain object-bottom"
            />

            {/* 3 titik pin interaktif pada Timbangan, Penutup Mata, dan Pedang */}
            {PIN_THEMIS.map((pin) => {
              const aktif = pin.id === pinAktif;
              return (
                <button
                  key={pin.id}
                  type="button"
                  style={{ left: pin.left, top: pin.top }}
                  onClick={() => {
                    setDijedaUser(true);
                    setPinAktif(pin.id);
                  }}
                  onFocus={() => setPinAktif(pin.id)}
                  onPointerEnter={() => {
                    setDijedaUser(true);
                    setPinAktif(pin.id);
                  }}
                  aria-pressed={aktif}
                  aria-label={`${pin.label}: ${pin.peran}`}
                  className={cn(
                    "group absolute w-max -translate-y-1/2 whitespace-nowrap rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    pin.rataKanan ? "-translate-x-[88%]" : "-translate-x-1/2",
                    aktif ? "z-20" : "z-10"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-8 w-max items-center gap-1.5 whitespace-nowrap rounded-full border px-3 font-sans text-xs font-medium leading-none tabular-nums transition-[background-color,color,border-color,transform] duration-200",
                      aktif
                        ? "scale-105 border-accent bg-accent text-accent-on"
                        : "border-line bg-canvas-raised/95 text-ink-primary hover:border-accent"
                    )}
                  >
                    <span>{pin.nomor}</span>
                    <span className="hidden sm:inline">{pin.label}</span>
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* Kartu Berkas Kertas Hidup di bawah timbangan Themis */}
          <motion.div
            style={gerakMinimal ? undefined : { x: kartuX, y: kartuY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
            className="kertas absolute bottom-5 left-0 z-20 w-[86%] max-w-[330px] rounded-sm border border-paper-line p-4 sm:bottom-8 sm:p-5"
          >
            {/* Bar tab mini 3 pilar Themis di atas lembar kertas */}
            <div className="flex items-center justify-between gap-2 border-b border-paper-line pb-2.5">
              <div className="flex items-center gap-1.5 font-sans text-xs font-medium text-paper-ink">
                {pinAktif === "timbangan" && (
                  <Scale className="h-3.5 w-3.5 text-paper-accent" strokeWidth={1.75} />
                )}
                {pinAktif === "mata" && (
                  <GitBranch className="h-3.5 w-3.5 text-paper-accent" strokeWidth={1.75} />
                )}
                {pinAktif === "pedang" && (
                  <FileText className="h-3.5 w-3.5 text-paper-accent" strokeWidth={1.75} />
                )}
                <span>{infoPin.label}</span>
              </div>
              <span className="font-sans text-[11px] tabular-nums text-paper-soft">
                {kasus.kategoriLabel}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${berkas.kasusId}-${pinAktif}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="mt-3"
              >
                {pinAktif === "timbangan" && (
                  <div>
                    <p className="font-legal text-[14px] leading-[1.55] text-paper-ink">
                      &ldquo;
                      {berkas.cerita.slice(0, 3).map((potong, idx) =>
                        potong.pasal !== undefined ? (
                          <span
                            key={idx}
                            className="stabilo-masuk stabilo rounded-[2px]"
                            data-on="true"
                          >
                            {potong.teks}
                          </span>
                        ) : (
                          <span key={idx}>{potong.teks}</span>
                        )
                      )}
                      …&rdquo;
                    </p>
                    <p className="mt-2.5 font-sans text-xs font-medium text-paper-accent">
                      {pasalUtama?.pasal} · {pasalUtama?.uu.split(" (")[0]}
                    </p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-paper-soft">
                      {pasalUtama?.inti}
                    </p>
                  </div>
                )}

                {pinAktif === "mata" && (
                  <div>
                    <p className="font-sans text-xs font-semibold text-paper-ink">
                      {kasus.nodes.length} langkah terpetakan · Estimasi{" "}
                      {kasus.simulatorHasil.estimasiWaktu}
                    </p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-paper-soft">
                      Setiap warga dapat menelusuri rute langkah dan menyiapkan
                      bukti awal secara mandiri di perangkat sendiri.
                    </p>
                    {buktiUtama.length > 0 && (
                      <ul className="mt-2.5 space-y-1 border-t border-paper-line pt-2">
                        {buktiUtama.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 font-sans text-xs text-paper-ink"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-paper-accent"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {pinAktif === "pedang" && (
                  <div>
                    <p className="font-legal text-sm font-bold text-paper-ink">
                      {suratUtama.nama.split(" (")[0]}
                    </p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-paper-soft">
                      {suratUtama.deskripsi}
                    </p>
                    <Link
                      href={`/surat/${kasus.id}/${suratUtama.id}`}
                      className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-xs font-medium text-paper-accent underline decoration-paper-accent underline-offset-4"
                    >
                      Buka draf surat A4 ini
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-3 flex items-center justify-between border-t border-paper-line pt-2.5">
              <span className="font-sans text-[11px] text-paper-soft">
                Klik titik 01–03 pada patung
              </span>
              <Link
                href={`/kasus/${kasus.id}`}
                className="inline-flex items-center gap-1 font-sans text-xs font-medium text-paper-ink underline decoration-paper-accent underline-offset-4 hover:text-paper-accent"
              >
                Peta hak
                <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
