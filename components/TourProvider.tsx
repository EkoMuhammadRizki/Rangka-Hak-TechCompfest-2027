"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Compass, X } from "lucide-react";
import { TOUR_STEPS, TOUR_STORAGE_KEY, type TourStep } from "@/lib/tour";
import { Button } from "@/components/ui/Button";
import { LatarPeta } from "@/components/LatarPeta";
import { RangkaHakLogo } from "@/components/RangkaHakLogo";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPOTLIGHT_PAD = 8;
const VIEWPORT_MARGIN = 16;
const POPOVER_MAX_WIDTH = 400;

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface TourContextValue {
  welcomeOpen: boolean;
  tourActive: boolean;
  stepIndex: number;
  currentStep: TourStep | null;
  openWelcome: () => void;
  closeWelcome: () => void;
  startTour: (fromIndex?: number) => void;
  stopTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
}

const TourContext = React.createContext<TourContextValue | null>(null);

export function useTour(): TourContextValue {
  const ctx = React.useContext(TourContext);
  if (!ctx) {
    throw new Error("useTour harus dipanggil di dalam TourProvider");
  }
  return ctx;
}

function markTourSeen() {
  try {
    window.sessionStorage.setItem(TOUR_STORAGE_KEY, "1");
  } catch {
    // Abaikan bila sessionStorage diblokir mode privat
  }
}

function hasSeenTour(): boolean {
  try {
    return Boolean(window.sessionStorage.getItem(TOUR_STORAGE_KEY));
  } catch {
    return false;
  }
}

function clampRectToViewport(
  raw: DOMRect,
  vw: number,
  vh: number,
  popoverHeight: number
): Rect {
  const top = Math.max(8, raw.top - SPOTLIGHT_PAD);
  const left = Math.max(8, raw.left - SPOTLIGHT_PAD);
  const right = Math.min(vw - 8, raw.right + SPOTLIGHT_PAD);
  const rawBottom = Math.min(vh - 8, raw.bottom + SPOTLIGHT_PAD);
  const rawHeight = Math.max(44, rawBottom - top);
  // Untuk area tinggi (kanvas peta / lembar kertas / studio surat), batasi tinggi
  // sorotan supaya kartu arahan tetap memiliki ruang yang lapang tanpa tumpang tindih.
  const isTall = rawHeight > vh * 0.42;
  const availableForTall = Math.max(140, vh - top - popoverHeight - 36);
  const height = isTall ? Math.min(rawHeight, availableForTall) : rawHeight;
  return {
    top,
    left,
    width: Math.max(44, right - left),
    height: Math.max(44, height),
  };
}

interface PopoverPlacement {
  top: number;
  left: number;
  width: number;
  arrowSide: "top" | "bottom" | "none";
  arrowLeft: number;
}

function computePopoverPlacement(
  targetRect: Rect | null,
  popoverHeight: number,
  vw: number,
  vh: number,
  preference: "bottom" | "top"
): PopoverPlacement {
  const width = Math.min(POPOVER_MAX_WIDTH, vw - VIEWPORT_MARGIN * 2);

  if (!targetRect) {
    return {
      top: Math.max(VIEWPORT_MARGIN, Math.round((vh - popoverHeight) / 2)),
      left: Math.round((vw - width) / 2),
      width,
      arrowSide: "none",
      arrowLeft: width / 2,
    };
  }

  const gap = 14;
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const left = Math.min(
    Math.max(VIEWPORT_MARGIN, Math.round(targetCenterX - width / 2)),
    vw - width - VIEWPORT_MARGIN
  );

  const spaceBelow = vh - (targetRect.top + targetRect.height) - VIEWPORT_MARGIN;
  const spaceAbove = targetRect.top - VIEWPORT_MARGIN;

  let placeBelow = preference === "bottom";
  if (placeBelow && spaceBelow < popoverHeight + gap && spaceAbove > spaceBelow) {
    placeBelow = false;
  } else if (!placeBelow && spaceAbove < popoverHeight + gap && spaceBelow >= spaceAbove) {
    placeBelow = true;
  }

  let top: number;
  let arrowSide: "top" | "bottom" | "none";

  if (placeBelow && spaceBelow >= popoverHeight + gap) {
    top = Math.round(targetRect.top + targetRect.height + gap);
    arrowSide = "top";
  } else if (!placeBelow && spaceAbove >= popoverHeight + gap) {
    top = Math.round(targetRect.top - popoverHeight - gap);
    arrowSide = "bottom";
  } else {
    // Jika layar sempit atau elemen tinggi, tempatkan di ruang terbesar dengan clamp aman.
    if (spaceBelow >= spaceAbove) {
      top = Math.min(
        Math.round(targetRect.top + targetRect.height + gap),
        Math.max(VIEWPORT_MARGIN, vh - popoverHeight - VIEWPORT_MARGIN)
      );
      arrowSide = top >= targetRect.top + targetRect.height ? "top" : "none";
    } else {
      top = Math.max(
        VIEWPORT_MARGIN,
        Math.round(targetRect.top - popoverHeight - gap)
      );
      arrowSide = top + popoverHeight <= targetRect.top ? "bottom" : "none";
    }
  }

  const arrowLeft = Math.min(
    Math.max(28, Math.round(targetCenterX - left)),
    width - 28
  );

  return { top, left, width, arrowSide, arrowLeft };
}

export function TourProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [welcomeOpen, setWelcomeOpen] = React.useState(false);
  const [tourActive, setTourActive] = React.useState(false);
  const [stepIndex, setStepIndex] = React.useState(0);
  const [targetRect, setTargetRect] = React.useState<Rect | null>(null);
  const [viewport, setViewport] = React.useState<{ w: number; h: number }>({
    w: 1280,
    h: 720,
  });
  const [popoverHeight, setPopoverHeight] = React.useState(360);

  const popoverRef = React.useRef<HTMLDivElement | null>(null);
  const autoShownRef = React.useRef(false);

  const currentStep = tourActive ? TOUR_STEPS[stepIndex] ?? null : null;

  // Tampilkan pop-up panduan singkat otomatis saat pengguna memasuki website
  // (menunggu SplashScreen selesai, dan dilewati di /darurat agar bantuan darurat langsung terbaca).
  React.useEffect(() => {
    if (autoShownRef.current || tourActive) return;
    if (pathname.startsWith("/darurat") || pathname.startsWith("/panduan")) {
      return;
    }
    if (hasSeenTour()) return;

    let timer: number | undefined;
    let observer: MutationObserver | undefined;

    const jadwalkanBuka = (jedaMs: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        autoShownRef.current = true;
        setWelcomeOpen(true);
      }, jedaMs);
    };

    if (document.documentElement.dataset.splash === "main") {
      jadwalkanBuka(2500);
      observer = new MutationObserver(() => {
        if (document.documentElement.dataset.splash === "lewati") {
          observer?.disconnect();
          jadwalkanBuka(200);
        }
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-splash"],
      });
    } else {
      jadwalkanBuka(300);
    }

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [pathname, tourActive]);

  const openWelcome = React.useCallback(() => {
    setTourActive(false);
    setWelcomeOpen(true);
  }, []);

  const closeWelcome = React.useCallback(() => {
    markTourSeen();
    setWelcomeOpen(false);
  }, []);

  const stopTour = React.useCallback(() => {
    markTourSeen();
    setTourActive(false);
    setTargetRect(null);
  }, []);

  const goToStep = React.useCallback(
    (index: number) => {
      const target = TOUR_STEPS[index];
      if (!target) {
        stopTour();
        return;
      }
      markTourSeen();
      setWelcomeOpen(false);
      setStepIndex(index);
      setTourActive(true);
      setTargetRect(null);
      if (pathname !== target.route) {
        router.push(target.route);
      }
    },
    [pathname, router, stopTour]
  );

  const startTour = React.useCallback(
    (fromIndex = 0) => {
      const safeIndex = Math.max(0, Math.min(fromIndex, TOUR_STEPS.length - 1));
      goToStep(safeIndex);
    },
    [goToStep]
  );

  const nextStep = React.useCallback(() => {
    if (stepIndex + 1 >= TOUR_STEPS.length) {
      stopTour();
      if (pathname !== "/") {
        router.push("/");
      }
      return;
    }
    goToStep(stepIndex + 1);
  }, [goToStep, pathname, router, stepIndex, stopTour]);

  const prevStep = React.useCallback(() => {
    if (stepIndex <= 0) return;
    goToStep(stepIndex - 1);
  }, [goToStep, stepIndex]);

  // Pantau ukuran viewport dan tinggi kartu popover
  React.useEffect(() => {
    const updateViewport = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  React.useEffect(() => {
    if (!tourActive || !popoverRef.current) return;
    const el = popoverRef.current;
    const ukur = () => setPopoverHeight(el.offsetHeight || 360);
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(el);
    return () => ro.disconnect();
  }, [tourActive, stepIndex]);

  // Temukan elemen target di halaman aktif, scroll agar terlihat, lalu ikuti posisinya
  React.useEffect(() => {
    if (!tourActive || !currentStep) return;
    if (pathname !== currentStep.route) return;

    let cancelled = false;
    let scrolledOnce = false;
    let retryTimer: number | undefined;
    let scrollEndTimer: number | undefined;

    const measure = () => {
      if (cancelled) return;
      const el = document.querySelector<HTMLElement>(currentStep.target);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      const cardH = popoverRef.current?.offsetHeight || 340;
      setTargetRect(
        clampRectToViewport(rect, window.innerWidth, window.innerHeight, cardH)
      );
    };

    const locate = (attempt = 0) => {
      if (cancelled) return;
      const el = document.querySelector<HTMLElement>(currentStep.target);
      if (!el) {
        if (attempt < 25) {
          retryTimer = window.setTimeout(() => locate(attempt + 1), 100);
        }
        return;
      }

      if (!scrolledOnce) {
        scrolledOnce = true;
        const rect = el.getBoundingClientRect();
        const isStickyNavbar = currentStep.target.includes("nav-");
        const isTallTarget = rect.height > window.innerHeight * 0.42;
        const inView = rect.top >= 72 && rect.bottom <= window.innerHeight - 40;
        if (!isStickyNavbar && (isTallTarget || !inView)) {
          if (isTallTarget) {
            const targetTop = window.scrollY + rect.top - 80;
            window.scrollTo({
              top: Math.max(0, targetTop),
              behavior: "smooth",
            });
          } else {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          scrollEndTimer = window.setTimeout(measure, 380);
        }
      }
      measure();
    };

    locate();
    window.addEventListener("scroll", measure, true);
    window.addEventListener("resize", measure);

    return () => {
      cancelled = true;
      window.clearTimeout(retryTimer);
      window.clearTimeout(scrollEndTimer);
      window.removeEventListener("scroll", measure, true);
      window.removeEventListener("resize", measure);
    };
  }, [tourActive, currentStep, pathname]);

  // Navigasi keyboard untuk modal panduan singkat & tur aktif
  React.useEffect(() => {
    if (!welcomeOpen && !tourActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (welcomeOpen) closeWelcome();
        if (tourActive) stopTour();
      } else if (tourActive && e.key === "ArrowRight") {
        e.preventDefault();
        nextStep();
      } else if (tourActive && e.key === "ArrowLeft") {
        e.preventDefault();
        prevStep();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [welcomeOpen, tourActive, closeWelcome, stopTour, nextStep, prevStep]);

  const placement = currentStep
    ? computePopoverPlacement(
        targetRect,
        popoverHeight,
        viewport.w,
        viewport.h,
        currentStep.posisiPreferensi
      )
    : null;

  const value = React.useMemo<TourContextValue>(
    () => ({
      welcomeOpen,
      tourActive,
      stepIndex,
      currentStep,
      openWelcome,
      closeWelcome,
      startTour,
      stopTour,
      nextStep,
      prevStep,
    }),
    [
      welcomeOpen,
      tourActive,
      stepIndex,
      currentStep,
      openWelcome,
      closeWelcome,
      startTour,
      stopTour,
      nextStep,
      prevStep,
    ]
  );

  return (
    <TourContext.Provider value={value}>
      {children}

      {/* Pop-up panduan singkat saat pertama kali memasuki sistem */}
      <AnimatePresence>
        {welcomeOpen && (
          <motion.div
            key="welcome-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-tour-judul"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeWelcome();
            }}
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="tema-krem w-full max-w-[480px] overflow-hidden rounded-lg border border-line bg-canvas-raised"
            >
              {/* Header modal */}
              <div className="flex items-center justify-between gap-4 border-b border-line-subtle px-6 py-4">
                <div className="flex items-center gap-3">
                  <RangkaHakLogo />
                  <span className="h-4 w-px bg-line-subtle" aria-hidden="true" />
                  <span className="font-sans text-sm text-ink-muted">
                    Panduan singkat
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeWelcome}
                  aria-label="Tutup panduan singkat"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-canvas-overlay hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {/* Strip visual khas Rangka Hak: 5 warna kasus + denah */}
              <div className="tema-kos-gusur relative overflow-hidden px-6 py-5">
                <LatarPeta />
                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <p className="font-sans text-xs text-ink-muted">
                      Dari cerita jadi langkah dan surat A4
                    </p>
                    <p className="mt-1 font-serif text-2xl font-medium leading-tight text-ink-primary">
                      Peta hak dalam 60 detik
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-1.5"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    <span className="h-px w-5 bg-line" />
                    <span className="h-2.5 w-2.5 rounded-sm border border-accent" />
                    <span className="h-px w-5 bg-line" />
                    <span className="h-3 w-2.5 rounded-[2px] bg-paper-a4" />
                  </div>
                </div>
              </div>

              {/* Isi panduan ringkas */}
              <div className="px-6 py-6">
                <h2
                  id="welcome-tour-judul"
                  className="font-serif text-[26px] font-medium leading-[1.15] tracking-[-0.015em] text-ink-primary"
                >
                  Baru pertama kali memakai Rangka Hak
                </h2>
                <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-ink-secondary">
                  Ikuti tur interaktif 6 langkah untuk melihat seluruh alur dari
                  menulis masalah sampai mengunduh surat hukum resmi.
                </p>

                <ol className="mt-5 space-y-3 border-t border-line-subtle pt-4">
                  {[
                    [
                      "01",
                      "Tulis kejadianmu dengan bahasa biasa, fakta penting otomatis distabilo",
                    ],
                    [
                      "02",
                      "Baca Peta Hak untuk tahu pasal yang melindungi dan bukti yang perlu disiapkan",
                    ],
                    [
                      "03",
                      "Lengkapi surat resmi dan unduh berkas PDF A4 siap kirim",
                    ],
                  ].map(([no, teks]) => (
                    <li
                      key={no}
                      className="grid grid-cols-[28px_1fr] items-baseline gap-3 font-sans text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="font-medium tabular-nums text-accent">
                        {no}
                      </span>
                      <span>{teks}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle pt-5">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={closeWelcome}
                      className="min-h-[40px] font-sans text-sm text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Nanti saja
                    </button>
                    <Link
                      href="/panduan"
                      onClick={closeWelcome}
                      className="min-h-[40px] inline-flex items-center font-sans text-sm text-ink-secondary underline decoration-line underline-offset-4 transition-colors hover:text-ink-primary"
                    >
                      Baca panduan
                    </Link>
                  </div>

                  <Button size="md" onClick={() => startTour(0)}>
                    <Compass className="h-4 w-4" strokeWidth={1.75} />
                    Mulai tour
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spotlight Guided Tour aktif */}
      <AnimatePresence>
        {tourActive && currentStep && placement && (
          <div
            key="guided-tour-layer"
            className="no-print fixed inset-0 z-50"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-step-judul"
          >
            {/* Lapisan gelap dengan jendela spotlight bening tepat di elemen target */}
            <svg
              aria-hidden="true"
              className="fixed inset-0 h-full w-full"
              onClick={stopTour}
            >
              <defs>
                <mask id="rangka-hak-spotlight-mask">
                  <rect width="100%" height="100%" fill="white" />
                  {targetRect && (
                    <rect
                      x={targetRect.left}
                      y={targetRect.top}
                      width={targetRect.width}
                      height={targetRect.height}
                      rx={8}
                      fill="black"
                    />
                  )}
                </mask>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill="rgba(20, 16, 12, 0.62)"
                mask="url(#rangka-hak-spotlight-mask)"
              />
            </svg>

            {/* Bingkai tajam di sekitar elemen yang sedang disorot */}
            {targetRect && (
              <motion.div
                key={`ring-${currentStep.id}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                style={{
                  top: targetRect.top,
                  left: targetRect.left,
                  width: targetRect.width,
                  height: targetRect.height,
                }}
                className="pointer-events-none fixed rounded-lg border-2 border-accent"
              />
            )}

            {/* Kartu arahan popover */}
            <motion.div
              ref={popoverRef}
              key={currentStep.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.24, ease: EASE }}
              style={{
                top: placement.top,
                left: placement.left,
                width: placement.width,
              }}
              className="tema-krem fixed z-10 rounded-lg border border-line bg-canvas-raised"
            >
              {/* Panah penunjuk ke elemen target */}
              {placement.arrowSide === "top" && (
                <span
                  aria-hidden="true"
                  style={{ left: placement.arrowLeft - 7 }}
                  className="absolute -top-[7px] h-3.5 w-3.5 rotate-45 border-l border-t border-line bg-canvas-raised"
                />
              )}
              {placement.arrowSide === "bottom" && (
                <span
                  aria-hidden="true"
                  style={{ left: placement.arrowLeft - 7 }}
                  className="absolute -bottom-[7px] h-3.5 w-3.5 rotate-45 border-b border-r border-line bg-canvas-raised"
                />
              )}

              {/* Header kartu */}
              <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-canvas-overlay font-serif text-xs font-semibold text-ink-primary">
                    R
                  </span>
                  <span className="font-sans text-sm text-ink-secondary">
                    Panduan Rangka Hak
                  </span>
                </div>
                <button
                  type="button"
                  onClick={stopTour}
                  aria-label="Akhiri tour"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-canvas-overlay hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {/* Pita warna konteks halaman + indikator rute 6 titik */}
              <div
                className={cn(
                  "relative overflow-hidden border-y border-line-subtle px-5 py-3.5",
                  currentStep.tema
                )}
              >
                <LatarPeta />
                <div className="relative flex items-center justify-between gap-4">
                  <p className="font-sans text-sm font-medium text-ink-primary">
                    Langkah {currentStep.nomor} · {currentStep.halamanLabel}
                  </p>
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-1.5"
                  >
                    {TOUR_STEPS.map((s, idx) => (
                      <span
                        key={s.id}
                        className={cn(
                          "h-1.5 rounded-full transition-colors duration-200",
                          idx === stepIndex
                            ? "w-5 bg-accent"
                            : idx < stepIndex
                              ? "w-1.5 bg-ink-primary"
                              : "w-1.5 bg-ink-faint"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Konten penjelasan + poin */}
              <div className="px-5 py-5">
                <h2
                  id="tour-step-judul"
                  className="font-serif text-[22px] font-medium leading-[1.2] tracking-[-0.015em] text-ink-primary"
                >
                  {currentStep.judul}
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary">
                  {currentStep.deskripsi}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {currentStep.poin.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-sans text-[13px] leading-relaxed text-ink-primary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer navigasi langkah */}
              <div className="flex items-center justify-between gap-3 border-t border-line-subtle px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="font-sans text-sm tabular-nums text-ink-muted">
                    {stepIndex + 1} dari {TOUR_STEPS.length}
                  </span>
                  <button
                    type="button"
                    onClick={stopTour}
                    className="font-sans text-xs text-ink-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink-primary"
                  >
                    Lewati
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {stepIndex > 0 && (
                    <Button variant="secondary" size="sm" onClick={prevStep}>
                      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Kembali
                    </Button>
                  )}
                  <Button size="sm" onClick={nextStep}>
                    {stepIndex + 1 === TOUR_STEPS.length ? "Selesai" : "Lanjut"}
                    {stepIndex + 1 < TOUR_STEPS.length && (
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </TourContext.Provider>
  );
}

/** Tombol pemicu tur yang bisa dipakai ulang di halaman panduan atau komponen lain. */
export function TombolMulaiTour({
  dariLangkah = 0,
  label = "Mulai tour interaktif",
  variant = "primary",
  size = "lg",
  className,
}: {
  dariLangkah?: number;
  label?: string;
  variant?: "primary" | "secondary" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { startTour } = useTour();
  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => startTour(dariLangkah)}
      className={className}
    >
      <Compass className="h-4 w-4" strokeWidth={1.75} />
      {label}
    </Button>
  );
}
