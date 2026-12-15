"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

/** Teks di antara tanda * adalah angka riset yang ditonjolkan. */
const KALIMAT =
  "Sekitar *80%* warga Indonesia belum pernah mengakses bantuan hukum. Satu sesi pertama dengan advokat bisa *Rp 500 ribu sampai Rp 2 juta*. Padahal menurut perkiraan awal kami, *60–70%* gugatan sederhana dengan bukti rapi dimenangkan warga.";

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
    angka: "60–70%",
    asal: "Perkiraan awal tim; diperbarui setelah kurasi putusan SIPP MA selesai",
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

export function AngkaRiset() {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  return (
    <section className="tema-amber py-24 sm:py-32">
      <div className="mx-auto max-w-stage px-4 sm:px-6">
        <p
          ref={ref}
          className="font-serif text-[clamp(29px,4.6vw,58px)] font-medium leading-[1.18] tracking-[-0.02em] text-ink-primary"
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

        <dl className="mt-14 grid gap-x-10 gap-y-5 sm:grid-cols-3">
          {SUMBER.map((s) => (
            <div key={s.angka}>
              <dt className="font-sans text-sm font-medium text-ink-primary">
                {s.angka}
              </dt>
              <dd className="mt-1 font-sans text-sm leading-relaxed text-ink-muted">
                {s.asal}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
