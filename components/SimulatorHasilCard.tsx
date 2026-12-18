"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, Info } from "lucide-react";
import type { SimulatorHasilData } from "@/lib/types";
import type { SumberSimulasi } from "@/lib/preseden";
import { cn } from "@/lib/utils";

type Hasil = "menang" | "mediasi" | "kalah";

const GAYA: Record<Hasil, { label: string; warna: string }> = {
  menang: { label: "dikabulkan hakim", warna: "bg-accent" },
  mediasi: { label: "selesai lewat mediasi", warna: "bg-success" },
  kalah: { label: "ditolak", warna: "bg-ink-faint" },
};

function BadgeSumber({
  sumber,
  jumlahKurasi,
}: {
  sumber: SumberSimulasi;
  jumlahKurasi: number;
}) {
  if (sumber === "kurasi") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-sans text-xs font-medium uppercase tracking-wide text-accent-on">
        <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2} />
        Data nyata · {jumlahKurasi} putusan SIPP
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas-raised px-3 py-1 font-sans text-xs font-medium uppercase tracking-wide text-ink-muted">
      <Info className="h-3.5 w-3.5" strokeWidth={2} />
      Angka ilustrasi tim
    </span>
  );
}

/** Satu titik sama dengan satu perkara, supaya persentase terasa nyata. */
export function SimulatorHasilCard({
  data,
  sumber,
  jumlahKurasi,
  minimalPerKasus,
}: {
  data: SimulatorHasilData;
  sumber: SumberSimulasi;
  jumlahKurasi: number;
  minimalPerKasus: number;
}) {
  const [sorot, setSorot] = React.useState<Hasil | null>(null);
  const ilustrasi = sumber === "ilustrasi";

  const kelompok: Array<{ id: Hasil; jumlah: number }> = [
    { id: "menang", jumlah: data.menang },
    { id: "mediasi", jumlah: data.mediasiBerhasil },
    { id: "kalah", jumlah: data.kalah },
  ];
  const titik = kelompok.flatMap((k) =>
    Array.from({ length: k.jumlah }, () => k.id)
  );

  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <BadgeSumber sumber={sumber} jumlahKurasi={jumlahKurasi} />
        <h2 className="mt-4 max-w-[18ch] font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-[40px]">
          {ilustrasi ? "Ilustrasi: " : ""}
          {data.menang + data.mediasiBerhasil} dari {data.totalPreseden} perkara
          serupa berakhir baik
        </h2>
        <p className="mt-5 max-w-[46ch] font-sans text-base leading-relaxed text-ink-secondary">
          Biasanya selesai dalam {data.estimasiWaktu}. {data.catatan}
        </p>
        {ilustrasi ? (
          <p className="mt-3 max-w-[46ch] font-sans text-sm leading-relaxed text-ink-muted">
            Angka ini masih ilustrasi tim. Kurasi sampel putusan dari arsip
            SIPP MA untuk kasus ini baru {jumlahKurasi} dari minimal{" "}
            {minimalPerKasus} perkara, dan data kami tidak pernah ditarik
            real-time. Jangan jadikan patokan.
          </p>
        ) : (
          <p className="mt-3 max-w-[46ch] font-sans text-sm leading-relaxed text-ink-muted">
            Data preseden adalah sampel kurasi tim dari arsip SIPP MA, bukan
            penarikan data real-time. Hasil perkaramu bisa berbeda.{" "}
            <Link
              href="/tentang#preseden"
              className="text-ink-primary underline decoration-accent underline-offset-4 hover:text-accent"
            >
              Lihat daftar putusannya
            </Link>
          </p>
        )}
      </div>

      <div onMouseLeave={() => setSorot(null)}>
        <div
          role="img"
          aria-label={`${data.menang} perkara dikabulkan, ${data.mediasiBerhasil} selesai lewat mediasi, ${data.kalah} ditolak`}
          className="grid grid-cols-10 gap-2.5 sm:gap-3"
        >
          {titik.map((hasil, i) => (
            <motion.span
              key={`${hasil}-${i}`}
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.25,
                delay: i * 0.018,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setSorot(hasil)}
            >
              <span
                className={cn(
                  "block aspect-square w-full rounded-full transition-opacity duration-200",
                  GAYA[hasil].warna,
                  sorot && sorot !== hasil && "opacity-20"
                )}
              />
            </motion.span>
          ))}
        </div>

        <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-1">
          {kelompok.map((k) => (
            <li key={k.id}>
              <button
                type="button"
                aria-pressed={sorot === k.id}
                onMouseEnter={() => setSorot(k.id)}
                onClick={() => setSorot(sorot === k.id ? null : k.id)}
                className="flex min-h-[44px] items-center gap-2.5 font-sans text-[15px] text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className={cn("h-3 w-3 rounded-full", GAYA[k.id].warna)}
                />
                <span>
                  <span className="font-medium tabular-nums text-ink-primary">
                    {k.jumlah}
                  </span>{" "}
                  {GAYA[k.id].label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
