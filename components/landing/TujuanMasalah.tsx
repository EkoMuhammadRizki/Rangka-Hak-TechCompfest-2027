"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Teks di antara tanda * adalah angka riset yang ditonjolkan. */
const KALIMAT =
  "Sekitar *80%* warga Indonesia belum pernah mengakses bantuan hukum. Satu sesi pertama dengan advokat bisa *Rp 500 ribu sampai Rp 2 juta*. Dalam survei kami, *68%* yang pernah tersandung masalah hukum sehari-hari tidak yakin harus mengadu ke mana.";

const KATA = KALIMAT.split(" ").reduce<
  Array<{ kata: string; ekor: string; angka: boolean; buka: boolean }>
>((daftar, mentah) => {
  const masihBuka = daftar[daftar.length - 1]?.buka ?? false;
  const jumlahTanda = mentah.split("*").length - 1;
  const bersih = mentah.replaceAll("*", "");
  const ekor = bersih.match(/[.,]$/)?.[0] ?? "";
  daftar.push({
    kata: ekor ? bersih.slice(0, -1) : bersih,
    ekor,
    angka: masihBuka || jumlahTanda > 0,
    buka: jumlahTanda % 2 === 1 ? !masihBuka : masihBuka,
  });
  return daftar;
}, []);

const SUMBER = [
  { angka: "80%", asal: "Laporan Badan Pembinaan Hukum Nasional" },
  {
    angka: "Rp 500 ribu–2 juta",
    asal: "Rata-rata firma hukum menengah di Jakarta",
  },
  {
    angka: "68%",
    asal: "Survei tim Rangka Hak, 44 responden, 16 Desember 2026",
  },
];

const MASALAH_SOLUSI = [
  {
    nomor: "01",
    masalah: "Bahasa undang-undang rumit dan tidak menjelaskan langkah praktis",
    solusi:
      "Rangka Hak menerjemahkan pasal resmi dari peraturan.go.id ke bahasa sehari-hari yang tenang, disertai urutan langkah konkret dan daftar bukti yang harus diamankan lebih dulu.",
  },
  {
    nomor: "02",
    masalah: "Biaya konsultasi awal mahal sedangkan kapasitas LBH terbatas",
    solusi:
      "Warga memperoleh pertolongan pertama literasi hukum gratis dalam 60 detik untuk 5 masalah harian, sementara perkara berisiko tinggi langsung diarahkan ke LBH terverifikasi.",
  },
  {
    nomor: "03",
    masalah: "Chatbot AI umum rawan mengarang nomor pasal (halusinasi hukum)",
    solusi:
      "AI di Rangka Hak dikunci ketat hanya untuk mengenali kategori masalah. Seluruh pohon keputusan, rujukan UU, dan isi surat 100% berasal dari kurasi hukum terverifikasi.",
  },
  {
    nomor: "04",
    masalah: "Takut salah format saat harus mengirim teguran atau somasi resmi",
    solusi:
      "Tersedia generator 5 jenis surat hukum resmi ukuran A4 (Times New Roman 12pt, margin 2,5 cm) dengan pratinjau langsung dan unduhan PDF siap tanda tangan.",
  },
];

interface KataProps {
  kata: string;
  ekor: string;
  angka: boolean;
  awal: number;
  progres: MotionValue<number>;
}

function Kata({ kata, ekor, angka, awal, progres }: KataProps) {
  const opacity = useTransform(progres, [awal, awal + 0.08], [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">
      <span className={cn(angka && "text-accent")}>{kata}</span>
      {ekor}{" "}
    </motion.span>
  );
}

export function TujuanMasalah() {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const [terbuka, setTerbuka] = React.useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  return (
    <section
      id="tujuan-masalah"
      aria-label="Tujuan sistem dan masalah yang diselesaikan"
      className="tema-amber py-20 sm:py-28"
    >
      <div className="mx-auto max-w-stage px-4 sm:px-6">
        {/* Bagian 1: Realita ketimpangan akses hukum */}
        <p className="font-sans text-sm font-medium text-accent">
          Masalah yang kami selesaikan
        </p>

        <p
          ref={ref}
          className="mt-4 font-serif text-[clamp(28px,4.4vw,54px)] font-medium leading-[1.18] tracking-[-0.02em] text-ink-primary"
        >
          {KATA.map((k, i) => (
            <Kata
              key={`${k.kata}-${i}`}
              kata={k.kata}
              ekor={k.ekor}
              angka={k.angka}
              awal={(i / KATA.length) * 0.92}
              progres={scrollYProgress}
            />
          ))}
        </p>

        <dl className="mt-12 grid gap-x-10 gap-y-5 border-b border-line pb-14 sm:grid-cols-3">
          {SUMBER.map((s) => (
            <div key={s.angka}>
              <dt className="font-sans text-sm font-semibold tabular-nums text-ink-primary">
                {s.angka}
              </dt>
              <dd className="mt-1 font-sans text-sm leading-relaxed text-ink-muted">
                {s.asal}
              </dd>
            </div>
          ))}
        </dl>

        {/* Bagian 2: Tujuan Rangka Hak & 4 masalah struktural yang dijawab */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.92fr_1.15fr] lg:items-start lg:gap-16">
          <div>
            <p className="font-sans text-sm font-medium text-accent">
              Tujuan Rangka Hak · SDG 16.3
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-[42px]">
              Pertolongan pertama literasi hukum sebelum warga salah langkah
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-ink-secondary">
              Banyak warga menyerah memperjuangkan haknya bukan karena posisi
              hukumnya lemah, melainkan karena tidak tahu harus mulai dari mana.
              Rangka Hak dirancang layaknya peta navigasi: memberi kejelasan
              posisi hukum, bukti yang wajib disiapkan, dan dokumen langkah awal
              dalam hitungan detik.
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ink-muted">
              Bukan pengganti pengacara atau nasihat hukum formal — melainkan
              jembatan literasi awal yang jujur, tenang, dan berpihak pada warga.
            </p>
          </div>

          <ul className="border-b border-line">
            {MASALAH_SOLUSI.map((item, idx) => {
              const aktif = terbuka === idx;
              return (
                <li key={item.nomor} className="border-t border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={aktif}
                      onClick={() => setTerbuka(aktif ? -1 : idx)}
                      className="group flex w-full items-start gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span className="mt-0.5 font-serif text-xl font-medium tabular-nums text-accent">
                        {item.nomor}
                      </span>
                      <span
                        className={cn(
                          "flex-1 font-sans text-base font-semibold leading-snug transition-colors duration-150 sm:text-lg",
                          aktif
                            ? "text-ink-primary"
                            : "text-ink-secondary group-hover:text-ink-primary"
                        )}
                      >
                        {item.masalah}
                      </span>
                      <Plus
                        aria-hidden="true"
                        className={cn(
                          "mt-1 h-5 w-5 shrink-0 transition-[transform,color] duration-200",
                          aktif ? "rotate-45 text-accent" : "text-ink-muted"
                        )}
                        strokeWidth={1.5}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {aktif && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-9 pr-4 font-sans text-[15px] leading-relaxed text-ink-secondary">
                          {item.solusi}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
