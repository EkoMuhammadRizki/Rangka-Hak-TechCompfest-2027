"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Check,
  FileSignature,
  FileText,
  GitBranch,
} from "lucide-react";
import { LatarPeta } from "@/components/LatarPeta";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FiturId = "diagnosa" | "peta" | "surat" | "simulator" | "darurat";

interface FiturItem {
  id: FiturId;
  nomor: string;
  judul: string;
  ringkas: string;
  tema: string;
  href: string;
  cta: string;
}

const DAFTAR_FITUR: FiturItem[] = [
  {
    id: "diagnosa",
    nomor: "01",
    judul: "Diagnosis cerita berstabilo",
    ringkas:
      "Tulis kronologi dengan bahasa biasa. Fakta siapa, kapan, dan bukti ditandai otomatis sementara AI mengklasifikasikan masalahmu tanpa mengarang pasal.",
    tema: "tema-kos-gusur",
    href: "/mulai",
    cta: "Coba tulis cerita",
  },
  {
    id: "peta",
    nomor: "02",
    judul: "Peta Hak visual & terjemahan pasal",
    ringkas:
      "Pohon keputusan interaktif yang membedakan tindakan, persimpangan pilihan, dan dokumen resmi — lengkap dengan arti pasal dan ceklis bukti.",
    tema: "tema-order-online",
    href: "/kasus/kos-gusur",
    cta: "Jelajahi Peta Hak",
  },
  {
    id: "surat",
    nomor: "03",
    judul: "Generator 5 surat hukum resmi PDF A4",
    ringkas:
      "Susun Somasi, Teguran, Pengaduan, Permohonan Mediasi, atau Surat Kuasa dengan pratinjau kertas A4 real-time dan unduhan PDF siap tanda tangan.",
    tema: "tema-phk-sepihak",
    href: "/surat/kos-gusur/somasi",
    cta: "Buka pembuat surat",
  },
  {
    id: "simulator",
    nomor: "04",
    judul: "Simulator hasil putusan SIPP MA",
    ringkas:
      "Lihat proporsi hasil dan estimasi durasi penyelesaian perkara serupa berdasarkan sampel kurasi putusan asli Mahkamah Agung secara jujur dan transparan.",
    tema: "tema-hutang-teman",
    href: "/kasus/hutang-teman",
    cta: "Lihat simulator nyata",
  },
  {
    id: "darurat",
    nomor: "05",
    judul: "Mode Darurat 60 detik",
    ringkas:
      "Panduan aksi cepat satu layar untuk situasi ditangkap polisi (KUHAP baru UU 20/2025), kecelakaan jalan raya, dan kehilangan dokumen penting.",
    tema: "tema-darurat",
    href: "/darurat",
    cta: "Lihat Mode Darurat",
  },
];

const CONTOH_KOLOM_SURAT = [
  {
    id: "penerima",
    label: "Penerima somasi",
    isi: "Bapak Hendra Wijaya (Pemilik Kos)",
  },
  {
    id: "batas",
    label: "Batas waktu tanggapan",
    isi: "7 (tujuh) hari kalender",
  },
];

const LANGKAH_DARURAT_MINI = [
  "Tanyakan dan baca surat perintah penangkapan resmi",
  "Sampaikan bahwa kamu meminta pendampingan pengacara atau LBH",
  "Hubungi keluarga atau kontak LBH terdekat sebelum menandatangani BAP",
];

export function FiturUtama() {
  const [aktifId, setAktifId] = React.useState<FiturId>("diagnosa");
  const [kolomSuratAktif, setKolomSuratAktif] = React.useState("penerima");
  const [ceklisDarurat, setCeklisDarurat] = React.useState<number[]>([0]);

  const fiturAktif =
    DAFTAR_FITUR.find((f) => f.id === aktifId) ?? DAFTAR_FITUR[0];

  const toggleDarurat = (idx: number) => {
    setCeklisDarurat((lama) =>
      lama.includes(idx) ? lama.filter((i) => i !== idx) : [...lama, idx]
    );
  };

  return (
    <section
      id="fitur-utama"
      aria-label="Fitur-fitur utama Rangka Hak"
      className="tema-krem py-20 sm:py-28"
    >
      <div className="mx-auto max-w-stage px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-sm font-medium text-accent">
              Fitur yang kami tawarkan
            </p>
            <h2 className="mt-2 max-w-[18ch] font-serif text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink-primary sm:text-5xl">
              Lima perangkat dalam satu alur navigasi
            </h2>
          </div>
          <p className="max-w-[40ch] font-sans text-base leading-relaxed text-ink-secondary">
            Pilih setiap fitur di bawah untuk melihat dan mencoba langsung cara
            kerjanya sebelum masuk ke halaman penuh.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:items-stretch lg:gap-14">
          {/* Daftar pemilih 5 fitur */}
          <div
            role="tablist"
            aria-label="Daftar fitur Rangka Hak"
            className="border-b border-line-subtle"
          >
            {DAFTAR_FITUR.map((item) => {
              const aktif = item.id === aktifId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={aktif}
                  aria-controls={`panel-fitur-${item.id}`}
                  id={`tab-fitur-${item.id}`}
                  onClick={() => setAktifId(item.id)}
                  className="group relative flex w-full items-start gap-4 border-t border-line-subtle py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {aktif && (
                    <motion.span
                      layoutId="fitur-garis-samping"
                      transition={{ duration: 0.28, ease: EASE }}
                      className="absolute inset-y-3 left-0 w-0.5 bg-accent"
                    />
                  )}
                  <span
                    className={cn(
                      "pl-3 font-serif text-xl font-medium tabular-nums transition-colors",
                      aktif ? "text-accent" : "text-ink-muted"
                    )}
                  >
                    {item.nomor}
                  </span>
                  <span className="flex-1 pr-2">
                    <span
                      className={cn(
                        "block font-serif text-2xl font-medium leading-snug transition-colors",
                        aktif
                          ? "text-ink-primary"
                          : "text-ink-secondary group-hover:text-ink-primary"
                      )}
                    >
                      {item.judul}
                    </span>
                    <span
                      className={cn(
                        "mt-1.5 block font-sans text-sm leading-relaxed transition-colors",
                        aktif ? "text-ink-secondary" : "text-ink-muted"
                      )}
                    >
                      {item.ringkas}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panggung pratinjau interaktif sesuai fitur yang aktif */}
          <div
            id={`panel-fitur-${fiturAktif.id}`}
            role="tabpanel"
            aria-labelledby={`tab-fitur-${fiturAktif.id}`}
            className={cn(
              "tema-alih relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-lg p-6 sm:p-9",
              fiturAktif.tema
            )}
          >
            <LatarPeta />

            <div className="relative flex items-center justify-between gap-4 border-b border-line-subtle pb-4">
              <div className="flex items-center gap-2.5 font-sans text-sm font-medium text-ink-primary">
                {fiturAktif.id === "diagnosa" && (
                  <FileText className="h-4 w-4 text-accent" strokeWidth={1.75} />
                )}
                {fiturAktif.id === "peta" && (
                  <GitBranch className="h-4 w-4 text-accent" strokeWidth={1.75} />
                )}
                {fiturAktif.id === "surat" && (
                  <FileSignature className="h-4 w-4 text-accent" strokeWidth={1.75} />
                )}
                {fiturAktif.id === "simulator" && (
                  <BarChart3 className="h-4 w-4 text-accent" strokeWidth={1.75} />
                )}
                {fiturAktif.id === "darurat" && (
                  <AlertTriangle className="h-4 w-4 text-accent" strokeWidth={1.75} />
                )}
                <span>Pratinjau · {fiturAktif.judul}</span>
              </div>
              <span className="font-sans text-xs tabular-nums text-ink-muted">
                Fitur {fiturAktif.nomor} / 05
              </span>
            </div>

            <div className="relative my-6 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={fiturAktif.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: EASE }}
                  className="h-full"
                >
                  {fiturAktif.id === "diagnosa" && (
                    <div className="space-y-4">
                      <div className="kertas rounded-sm border border-paper-line p-5">
                        <p className="font-sans text-xs text-paper-soft">
                          Lembar cerita warga
                        </p>
                        <p className="mt-2.5 font-legal text-lg leading-[1.6] text-paper-ink sm:text-xl">
                          &ldquo;Semalam{" "}
                          <span
                            className="stabilo-masuk stabilo rounded-[2px]"
                            data-on="true"
                          >
                            pemilik kos
                          </span>{" "}
                          meminta kamar dikosongkan{" "}
                          <span
                            className="stabilo-masuk stabilo rounded-[2px]"
                            data-on="true"
                          >
                            besok sore
                          </span>
                          , padahal saya masih menyimpan{" "}
                          <span
                            className="stabilo-masuk stabilo rounded-[2px]"
                            data-on="true"
                          >
                            bukti transfer lunas
                          </span>{" "}
                          sampai bulan depan.&rdquo;
                        </p>
                      </div>
                      <dl className="grid grid-cols-3 gap-3 pt-1 font-sans text-xs">
                        <div className="border-t border-line-subtle pt-2.5">
                          <dt className="text-ink-muted">Siapa</dt>
                          <dd className="mt-0.5 font-medium text-accent">
                            Pemilik kos
                          </dd>
                        </div>
                        <div className="border-t border-line-subtle pt-2.5">
                          <dt className="text-ink-muted">Kapan</dt>
                          <dd className="mt-0.5 font-medium text-accent">
                            Besok sore
                          </dd>
                        </div>
                        <div className="border-t border-line-subtle pt-2.5">
                          <dt className="text-ink-muted">Bukti</dt>
                          <dd className="mt-0.5 font-medium text-accent">
                            Bukti transfer
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}

                  {fiturAktif.id === "peta" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <div className="rounded-sm border border-line bg-canvas-raised px-3.5 py-2.5 font-sans text-xs font-medium text-ink-primary">
                          01 · Amankan bukti sewa
                        </div>
                        <span className="h-px w-5 bg-accent" aria-hidden="true" />
                        <div className="kertas rounded-sm border border-paper-line px-3.5 py-2.5 font-sans text-xs font-semibold text-paper-ink">
                          02 · Kirim Surat Somasi
                        </div>
                        <span className="h-px w-5 bg-accent" aria-hidden="true" />
                        <div className="rounded-full border border-accent bg-canvas-raised px-4 py-2.5 font-sans text-xs font-medium text-accent">
                          03 · Ada tanggapan?
                        </div>
                      </div>

                      <div className="border-t border-line-subtle pt-4">
                        <p className="font-sans text-xs text-accent">
                          Terjemahan pasal pada langkah aktif
                        </p>
                        <p className="mt-1 font-serif text-xl font-medium text-ink-primary">
                          Pasal 1338 &amp; Pasal 1550 KUHPerdata
                        </p>
                        <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary">
                          Kesepakatan sewa yang sudah dibayar mengikat kedua
                          pihak seperti undang-undang dan tidak boleh diputus
                          sepihak tanpa dasar wanprestasi.
                        </p>
                      </div>
                    </div>
                  )}

                  {fiturAktif.id === "surat" && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {CONTOH_KOLOM_SURAT.map((kol) => {
                          const dipilih = kolomSuratAktif === kol.id;
                          return (
                            <button
                              key={kol.id}
                              type="button"
                              onClick={() => setKolomSuratAktif(kol.id)}
                              className={cn(
                                "rounded-md border px-3 py-1.5 font-sans text-xs transition-colors",
                                dipilih
                                  ? "border-accent bg-accent text-accent-on font-medium"
                                  : "border-line text-ink-secondary hover:text-ink-primary"
                              )}
                            >
                              Sorot: {kol.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="kertas rounded-sm border border-paper-line p-5 font-legal text-sm leading-[1.6] text-paper-ink">
                        <p className="border-b border-paper-ink pb-2 text-center font-bold uppercase">
                          SURAT SOMASI (TEGURAN HUKUM)
                        </p>
                        <p className="mt-3">
                          Kepada Yth.{" "}
                          <span
                            onClick={() => setKolomSuratAktif("penerima")}
                            data-on={kolomSuratAktif === "penerima"}
                            className="stabilo cursor-pointer rounded-[2px] font-bold"
                          >
                            Bapak Hendra Wijaya (Pemilik Kos)
                          </span>
                        </p>
                        <p className="mt-2.5">
                          Melalui surat ini saya meminta pemenuhan hak sewa
                          kamar paling lambat dalam waktu{" "}
                          <span
                            onClick={() => setKolomSuratAktif("batas")}
                            data-on={kolomSuratAktif === "batas"}
                            className="stabilo cursor-pointer rounded-[2px] font-bold"
                          >
                            7 (tujuh) hari kalender
                          </span>{" "}
                          sejak surat resmi A4 ini diterima.
                        </p>
                      </div>
                    </div>
                  )}

                  {fiturAktif.id === "simulator" && (
                    <div className="space-y-4">
                      <div>
                        <p className="font-sans text-xs text-accent">
                          Sampel kurasi nyata · Kasus Utang Teman (10 putusan MA)
                        </p>
                        <p className="mt-1 font-serif text-2xl font-medium text-ink-primary">
                          9 dari 10 perkara serupa berakhir baik bagi warga
                        </p>
                        <p className="mt-1.5 font-sans text-sm text-ink-secondary">
                          8 gugatan dikabulkan, 1 selesai perdamaian, 1 ditolak ·
                          Rentang putusan 5–6 minggu di 6 Pengadilan Negeri.
                        </p>
                      </div>

                      <div
                        aria-label="10 titik perkara kurasi SIPP MA"
                        className="flex flex-wrap gap-2.5 pt-2"
                      >
                        {Array.from({ length: 10 }, (_, idx) => (
                          <span
                            key={idx}
                            className={cn(
                              "flex h-9 w-9 items-center justify-center rounded-full font-sans text-xs font-medium tabular-nums",
                              idx < 8
                                ? "bg-success text-canvas-base"
                                : idx === 8
                                  ? "bg-accent text-accent-on"
                                  : "border border-line text-ink-muted"
                            )}
                          >
                            {idx + 1}
                          </span>
                        ))}
                      </div>

                      <p className="font-sans text-xs leading-relaxed text-ink-muted">
                        Data preseden adalah sampel kurasi tim dari arsip SIPP
                        MA, bukan penarikan data real-time.
                      </p>
                    </div>
                  )}

                  {fiturAktif.id === "darurat" && (
                    <div className="space-y-3.5">
                      <p className="font-sans text-xs text-accent">
                        Skenario 60 detik · Ditangkap polisi (KUHAP baru UU
                        20/2025)
                      </p>
                      <ol className="space-y-2.5">
                        {LANGKAH_DARURAT_MINI.map((langkah, idx) => {
                          const dicentang = ceklisDarurat.includes(idx);
                          return (
                            <li key={langkah}>
                              <button
                                type="button"
                                onClick={() => toggleDarurat(idx)}
                                className="flex w-full items-start gap-3 rounded-md border border-line-subtle bg-canvas-raised/80 px-3.5 py-3 text-left font-sans text-sm text-ink-primary transition-colors hover:border-accent"
                              >
                                <span
                                  className={cn(
                                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors",
                                    dicentang
                                      ? "border-accent bg-accent text-accent-on"
                                      : "border-line"
                                  )}
                                >
                                  {dicentang && (
                                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                                  )}
                                </span>
                                <span
                                  className={cn(
                                    dicentang && "text-ink-secondary line-through"
                                  )}
                                >
                                  {langkah}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-line-subtle pt-4">
              <span className="font-sans text-xs text-ink-muted">
                Interaktif · klik elemen di atas untuk mencoba
              </span>
              <Link
                href={fiturAktif.href}
                className="group inline-flex min-h-[40px] items-center gap-2 font-sans text-sm font-medium text-accent underline decoration-accent underline-offset-4 transition-colors hover:text-ink-primary"
              >
                {fiturAktif.cta}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
