"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type { PetaHakNodeData } from "@/lib/types";
import { susunRute } from "@/lib/rute";
import { Garis } from "@/components/Garis";
import { cn } from "@/lib/utils";

const Y_TENGAH = 66;
const Y_CABANG = [14, 118];
const TINGGI = 196;

interface RuteMiniProps {
  nodes: PetaHakNodeData[];
  /** Langkah yang sudah dilalui, berurutan. Kosong berarti rute hanya dipamerkan. */
  jalur?: string[];
  onPilih?: (id: string) => void;
  className?: string;
}

/** Rute satu kasus dari kiri ke kanan. Garis menggambar dirinya saat muncul. */
export function RuteMini({
  nodes,
  jalur = [],
  onPilih,
  className,
}: RuteMiniProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [lebar, setLebar] = React.useState(0);

  React.useEffect(() => {
    if (!ref.current) return;
    const pengamat = new ResizeObserver(([entri]) =>
      setLebar(entri.contentRect.width)
    );
    pengamat.observe(ref.current);
    return () => pengamat.disconnect();
  }, []);

  const { titik, jumlahKolom } = React.useMemo(() => susunRute(nodes), [nodes]);
  const lebarKolom = lebar / jumlahKolom;
  const posisi = new Map(
    titik.map((t) => [
      t.node.id,
      {
        x: t.kolom * lebarKolom + 10,
        y: t.cabang ? (Y_CABANG[t.baris] ?? Y_TENGAH) : Y_TENGAH,
      },
    ])
  );
  const aktif = jalur[jalur.length - 1];

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      style={{ height: TINGGI }}
    >
      {lebar > 0 && (
        <svg
          width={lebar}
          height={TINGGI}
          aria-hidden="true"
          className="absolute inset-0 overflow-visible"
        >
          {titik.flatMap((t) =>
            t.node.next.map((tujuan) => {
              const a = posisi.get(t.node.id);
              const b = posisi.get(tujuan);
              if (!a || !b) return null;
              const belok = a.x + (b.x - a.x) * 0.7;
              const tengah = (belok + b.x) / 2;
              const d =
                a.y === b.y
                  ? `M${a.x} ${a.y}H${b.x}`
                  : `M${a.x} ${a.y}H${belok}C${tengah} ${a.y} ${tengah} ${b.y} ${b.x} ${b.y}`;
              const i = jalur.indexOf(t.node.id);
              const dilalui = i >= 0 && jalur[i + 1] === tujuan;
              return (
                <g key={`${t.node.id}-${tujuan}`}>
                  <Garis
                    d={d}
                    stroke="rgb(var(--line))"
                    strokeWidth={1.5}
                    duration={0.35}
                    delay={t.kolom * 0.12}
                  />
                  {jalur.length > 0 && (
                    <Garis
                      d={d}
                      stroke="rgb(var(--accent))"
                      strokeWidth={2.5}
                      tampil={dilalui}
                    />
                  )}
                </g>
              );
            })
          )}
        </svg>
      )}

      <ol>
        {lebar > 0 &&
          titik.map((t) => {
            const p = posisi.get(t.node.id);
            if (!p) return null;
            const sekarang = aktif === t.node.id;
            const dilalui = jalur.includes(t.node.id);
            const surat = t.node.type === "surat";
            // Garis yang akan berbelok butuh ruang, jadi labelnya dipersempit.
            const berbelok = t.cabang || t.node.next.length > 1;
            const lebarLabel = Math.max(
              lebarKolom * (berbelok ? 0.74 : 1) - 18,
              60
            );
            const isi = (
              <>
                <span
                  className={cn(
                    "absolute left-0 top-0 block -translate-x-1/2 -translate-y-1/2 transition-colors duration-200",
                    surat ? "h-[18px] w-[13px] rounded-[2px]" : "h-3 w-3 rounded-full",
                    sekarang && "outline outline-[6px] outline-accent/25",
                    dilalui
                      ? "bg-accent"
                      : surat
                        ? "border border-line bg-paper-a4"
                        : "border-2 border-ink-muted bg-canvas-base"
                  )}
                />
                <span
                  className={cn(
                    "absolute -left-1.5 top-4 block text-left font-sans text-[13px] leading-[1.35] transition-colors duration-200",
                    sekarang
                      ? "font-medium text-ink-primary"
                      : "text-ink-secondary group-hover:text-ink-primary"
                  )}
                  style={{ width: lebarLabel }}
                >
                  {t.node.label}
                </span>
              </>
            );
            return (
              <motion.li
                key={t.node.id}
                className="absolute"
                style={{ left: p.x, top: p.y }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: t.kolom * 0.12 }}
              >
                {onPilih ? (
                  <button
                    type="button"
                    onClick={() => onPilih(t.node.id)}
                    aria-current={sekarang ? "step" : undefined}
                    className="group absolute -left-3 -top-3 h-[78px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    style={{ width: Math.max(lebarKolom - 8, 60) }}
                  >
                    <span className="absolute left-3 top-3">{isi}</span>
                  </button>
                ) : (
                  isi
                )}
              </motion.li>
            );
          })}
      </ol>
    </div>
  );
}
