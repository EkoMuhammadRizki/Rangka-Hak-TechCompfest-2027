"use client";

import * as React from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

interface GarisProps {
  d: string;
  stroke: string;
  strokeWidth?: number;
  /** false menarik kembali garisnya. */
  tampil?: boolean;
  duration?: number;
  delay?: number;
}

/** Garis rute yang menggambar dirinya dari awal ke ujung. */
export function Garis({
  d,
  stroke,
  strokeWidth = 2,
  tampil = true,
  duration = 0.45,
  delay = 0,
}: GarisProps) {
  const gerakMinimal = useReducedMotion();
  const panjang = useMotionValue(0);
  // Ujung garis bulat tetap terlihat sebagai titik saat panjangnya nol.
  const opacity = useTransform(panjang, [0, 0.02], [0, 1]);

  React.useEffect(() => {
    const tujuan = tampil ? 1 : 0;
    if (gerakMinimal) {
      panjang.set(tujuan);
      return;
    }
    const kontrol = animate(panjang, tujuan, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => kontrol.stop();
  }, [tampil, gerakMinimal, duration, delay, panjang]);

  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      style={{ pathLength: panjang, opacity }}
    />
  );
}
