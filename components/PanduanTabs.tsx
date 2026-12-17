"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { TOUR_STEPS } from "@/lib/tour";
import { useTour } from "@/components/TourProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type TabId = "panduan" | "tour";

const TAHAP_PANDUAN: Array<{
  nomor: string;
  judul: string;
  ringkas: string;
  rincian: string[];
  tautanHref: string;
  tautanLabel: string;
}> = [
  {
    nomor: "01",
    judul: "Ceritakan masalah dengan bahasa sehari-hari",
    ringkas:
      "Mulai dari halaman Ceritakan masalah. Tulis kronologi singkat 10 sampai 1.500 karakter, atau pinjam salah satu contoh cerita bila ingin mencoba alurnya lebih dulu.",
    rincian: [
      "Fakta penting seperti pihak lawan, waktu kejadian, dan bukti otomatis distabilo di lembar kertas",
      "Warna halaman ikut menyesuaikan dengan kategori masalah yang terbaca dari tulisanmu",
      "AI hanya mencocokkan ceritamu ke lima kasus utama dan mengajukan pertanyaan klarifikasi singkat bila perlu",
    ],
    tautanHref: "/mulai",
    tautanLabel: "Buka halaman cerita",
  },
  {
    nomor: "02",
    judul: "Telusuri Peta Hak dan cek pasal yang melindungimu",
    ringkas:
      "Sistem menyusun pohon keputusan interaktif sesuai masalahmu. Setiap bentuk simpul pada peta memiliki makna yang berbeda agar kamu cepat memahami urutan tindakannya.",
    rincian: [
      "Kotak berarti langkah tindakan, kapsul adalah persimpangan pilihan, dan bentuk kertas menandakan surat resmi",
      "Klik langkah mana pun untuk membuka alasan hukum, terjemahan pasal resmi, dan ceklis bukti",
      "Di bawah peta tersedia estimasi waktu penyelesaian dan Simulator Hasil berdasarkan kurasi arsip SIPP MA",
    ],
    tautanHref: "/kasus/kos-gusur",
    tautanLabel: "Lihat contoh Peta Hak",
  },
  {
    nomor: "03",
    judul: "Susun formulir dan unduh surat resmi PDF A4",
    ringkas:
      "Pilih template surat yang direkomendasikan dari Peta Hak (Somasi, Teguran, Pengaduan, Permohonan Mediasi, atau Surat Kuasa) lalu lengkapi kolomnya.",
    rincian: [
      "Kolom yang sedang kamu isi langsung distabilo pada pratinjau kertas A4 di sebelah kanan",
      "Klik teks mana pun di pratinjau kertas untuk melompat cepat ke kolom isiannya",
      "Tekan Unduh PDF untuk menyimpan berkas A4 standar surat hukum Indonesia (Times New Roman 12pt, margin 2,5 cm)",
    ],
    tautanHref: "/surat/kos-gusur/somasi",
    tautanLabel: "Coba pembuat surat",
  },
  {
    nomor: "04",
    judul: "Gunakan Mode Darurat 60 detik saat situasi mendesak",
    ringkas:
      "Untuk kondisi genting yang tidak bisa menunggu, tekan tombol Darurat di pojok kanan atas atau gunakan pintasan papan ketik Alt + D dari halaman mana pun.",
    rincian: [
      "Mencakup tiga skenario darurat: ditangkap polisi (KUHAP baru UU 20/2025), kecelakaan jalan raya, dan kehilangan dokumen",
      "Langkah pertolongan pertama bisa dicentang satu per satu agar tetap tenang",
      "Tersedia tombol panggil langsung ke nomor darurat resmi dan kontak LBH terverifikasi",
    ],
    tautanHref: "/darurat",
    tautanLabel: "Buka Mode Darurat",
  },
];

const PRINSIP_SISTEM = [
  {
    judul: "Tanpa akun dan privasi lokal",
    isi: "Kamu tidak perlu mendaftar atau masuk. Cerita dan isian surat hanya disimpan di perangkatmu sendiri agar cepat dan aman.",
  },
  {
    judul: "AI dilarang mengarang pasal",
    isi: "Seluruh referensi undang-undang, pasal, dan struktur surat berasal dari berkas data hukum terkurasi yang merujuk peraturan.go.id dan JDIH resmi.",
  },
  {
    judul: "Lima kasus utama + rujukan LBH",
    isi: "Rangka Hak difokuskan pada kos digusur, PHK sepihak, belanja online bermasalah, hutang pribadi, dan kerja tidak dibayar. Di luar itu, sistem mengarahkan ke LBH.",
  },
];

export function PanduanTabs() {
  const [tab, setTab] = React.useState<TabId>("panduan");
  const { startTour } = useTour();

  return (
    <div>
      {/* Navigasi tab bergaris bawah aksen (tanpa pil) */}
      <div
        role="tablist"
        aria-label="Pilih bagian panduan atau tur interaktif"
        className="flex gap-8 border-b border-line-subtle"
      >
        {(
          [
            ["panduan", "Panduan penggunaan"],
            ["tour", `Tour interaktif (${TOUR_STEPS.length} langkah)`],
          ] as const
        ).map(([id, label]) => {
          const aktif = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={aktif}
              aria-controls={`panel-${id}`}
              id={`tab-${id}`}
              onClick={() => setTab(id)}
              className={cn(
                "relative min-h-[48px] pb-3.5 font-sans text-base font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                aktif
                  ? "text-ink-primary"
                  : "text-ink-muted hover:text-ink-primary"
              )}
            >
              {label}
              {aktif && (
                <motion.span
                  layoutId="tab-panduan-garis"
                  transition={{ duration: 0.28, ease: EASE }}
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {tab === "panduan" ? (
        <div
          id="panel-panduan"
          role="tabpanel"
          aria-labelledby="tab-panduan"
          className="pt-12"
        >
          <section>
            <div className="max-w-[58ch]">
              <h2 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-4xl">
                Empat tahap dari masalah hingga surat resmi
              </h2>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink-secondary">
                Rangka Hak dirancang seperti peta jalan: kamu cukup masuk membawa
                cerita singkat, lalu mengikuti rute yang paling relevan dengan
                situasimu.
              </p>
            </div>

            <ol className="mt-10 border-b border-line-subtle">
              {TAHAP_PANDUAN.map((tahap) => (
                <li
                  key={tahap.nomor}
                  className="grid gap-6 border-t border-line-subtle py-9 md:grid-cols-[72px_minmax(0,1fr)_auto] md:items-start md:gap-10"
                >
                  <span className="font-serif text-3xl font-medium tabular-nums leading-none text-accent">
                    {tahap.nomor}
                  </span>

                  <div className="max-w-[60ch]">
                    <h3 className="font-serif text-2xl font-medium leading-snug text-ink-primary">
                      {tahap.judul}
                    </h3>
                    <p className="mt-3 font-sans text-[15px] leading-relaxed text-ink-secondary">
                      {tahap.ringkas}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {tahap.rincian.map((poin) => (
                        <li
                          key={poin}
                          className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{poin}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:pt-1">
                    <Link
                      href={tahap.tautanHref}
                      className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-[15px] font-medium text-ink-primary underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                    >
                      {tahap.tautanLabel}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16">
            <h2 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary">
              Hal yang perlu diketahui sebelum memulai
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {PRINSIP_SISTEM.map((item) => (
                <div
                  key={item.judul}
                  className="border-t border-line pt-5"
                >
                  <h3 className="font-sans text-base font-semibold text-ink-primary">
                    {item.judul}
                  </h3>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-ink-secondary">
                    {item.isi}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div
          id="panel-tour"
          role="tabpanel"
          aria-labelledby="tab-tour"
          className="pt-12"
        >
          <div className="flex flex-col justify-between gap-6 pb-9 sm:flex-row sm:items-end">
            <div className="max-w-[56ch]">
              <h2 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-4xl">
                Enam pemberhentian tur lintas halaman
              </h2>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink-secondary">
                Tur akan memindahkanmu otomatis ke tiap halaman sambil menyorot
                bagian penting yang perlu kamu kenali. Kamu juga bisa menekan
                tombol panah kiri/kanan pada papan ketik atau Esc untuk berhenti.
              </p>
            </div>
            <Button size="lg" onClick={() => startTour(0)} className="shrink-0">
              <Compass className="h-4 w-4" strokeWidth={1.75} />
              Mulai dari langkah 01
            </Button>
          </div>

          <ol className="border-b border-line-subtle">
            {TOUR_STEPS.map((step, index) => (
              <li
                key={step.id}
                className="grid gap-5 border-t border-line-subtle py-7 md:grid-cols-[72px_minmax(0,1fr)_auto] md:items-center md:gap-10"
              >
                <div className="flex items-center gap-3">
                  <span className="font-serif text-2xl font-medium tabular-nums text-accent">
                    {step.nomor}
                  </span>
                </div>

                <div className="max-w-[58ch]">
                  <p className="font-sans text-xs text-ink-muted">
                    {step.halamanLabel} · {step.route}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium leading-snug text-ink-primary">
                    {step.judul}
                  </h3>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-ink-secondary">
                    {step.deskripsi}
                  </p>
                </div>

                <div>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => startTour(index)}
                  >
                    Mulai dari sini
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Button>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
