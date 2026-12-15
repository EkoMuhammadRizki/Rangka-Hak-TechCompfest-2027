"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";

/** Semua animasi transform otomatis mati bila pengguna memilih gerak minimal. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
