"use client";

import * as React from "react";
import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Loader2, Plus } from "lucide-react";
import {
  CONTOH_CEPAT_PERSONA,
  KASUS_DATA,
  fallbackDiagnoseClient,
} from "@/lib/frontend-data";
import { ringkasFakta, tandaiFakta, type JenisFakta } from "@/lib/fakta";
import { saveSession } from "@/lib/session";
import { bacaMesin } from "@/lib/mesin";
import type {
  DiagnoseResponsePayload,
  KasusSlug,
  LangkahDinamis,
  MesinDiagnosa,
  SifatMasalah,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/Button";
import { LatarPeta } from "@/components/LatarPeta";
import { Disclaimer } from "@/components/Disclaimer";
import { LabelMesin } from "@/components/LabelMesin";
import { PanduanBerjenjang } from "@/components/PanduanBerjenjang";

const MIN_CHARS = 10;
const MAX_CHARS = 1500;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const QUICK_FACT_CHIPS = [
  {
    label: "Ada bukti transfer & chat",
    clause:
      " Saya masih menyimpan bukti mutasi transfer dan riwayat chat WhatsApp lengkap.",
  },
  {
    label: "Tanpa pemberitahuan tertulis",
    clause:
      " Keputusan disampaikan secara mendadak tanpa surat pemberitahuan resmi sebelumnya.",
  },
  {
    label: "Sudah lewat batas waktu",
    clause:
      " Hingga hari ini sudah melewati tanggal jatuh tempo yang disepakati dan pesan saya diabaikan.",
  },
  {
    label: "Ada kontrak tertulis",
    clause:
      " Kesepakatan awal tertuang di dalam dokumen kontrak tertulis yang disetujui kedua pihak.",
  },
];

const JENIS_FAKTA: Array<{ id: JenisFakta; label: string; kosong: string }> = [
  { id: "pihak", label: "Siapa", kosong: "Sebut siapa lawanmu" },
  { id: "waktu", label: "Kapan", kosong: "Sebut kapan kejadiannya" },
  { id: "bukti", label: "Bukti", kosong: "Sebut bukti yang kamu punya" },
];

async function requestDiagnose(
  cerita: string,
  jawabanKlarifikasi?: Record<string, string>
): Promise<DiagnoseResponsePayload> {
  try {
    const res = await fetch("/api/diagnose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cerita, jawabanKlarifikasi }),
    });

    if (res.ok) {
      const data: unknown = await res.json();
      if (
        typeof data === "object" &&
        data !== null &&
        "kategori" in data &&
        "ringkasan" in data
      ) {
        const typed = data as Partial<DiagnoseResponsePayload>;
        return {
          kategori: (typed.kategori as KasusSlug | "lain") ?? "lain",
          confidence:
            typeof typed.confidence === "number" ? typed.confidence : 0.75,
          ringkasan: typeof typed.ringkasan === "string" ? typed.ringkasan : "",
          klarifikasi: Array.isArray(typed.klarifikasi)
            ? typed.klarifikasi
            : [],
          pesanLuarCakupan: typed.pesanLuarCakupan,
          // Server yang menentukan. Kalau tidak disebut, jangan menebak Gemini.
          mesin: bacaMesin(typed.mesin) ?? { jenis: "tidak-diketahui" },
          sifatMasalah: typed.sifatMasalah as SifatMasalah | undefined,
          langkahDinamis: Array.isArray(typed.langkahDinamis)
            ? (typed.langkahDinamis as LangkahDinamis[])
            : undefined,
        };
      }
    }
  } catch {
    // Fallback deterministik saat API server PIC 2 belum aktif
  }

  return fallbackDiagnoseClient(cerita, jawabanKlarifikasi);
}

function MulaiIntakeStudio() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clearRef = React.useRef<HTMLElement | null>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);

  const [cerita, setCerita] = React.useState("");
  const [activePersonaId, setActivePersonaId] = React.useState<string | null>(
    null
  );
  const [errorInput, setErrorInput] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasilDiagnosa, setHasilDiagnosa] =
    React.useState<DiagnoseResponsePayload | null>(null);
  const [jawaban, setJawaban] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    const presetSlug = searchParams.get("kasus") as KasusSlug | null;
    if (presetSlug && presetSlug in KASUS_DATA && cerita.length === 0) {
      const matchedPersona = CONTOH_CEPAT_PERSONA.find(
        (p) => p.kasusId === presetSlug
      );
      if (matchedPersona) {
        setCerita(matchedPersona.cerita);
        setActivePersonaId(matchedPersona.id);
      } else {
        setCerita(KASUS_DATA[presetSlug].contohSingkat);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const potongan = React.useMemo(() => tandaiFakta(cerita), [cerita]);
  const fakta = React.useMemo(() => ringkasFakta(potongan), [potongan]);

  const kosongkan = () => {
    setCerita("");
    setActivePersonaId(null);
    setHasilDiagnosa(null);
    setJawaban({});
    setErrorInput(null);
    textareaRef.current?.focus();
  };

  const liveRadar = React.useMemo(() => {
    if (cerita.trim().length < 12) return null;
    const result = fallbackDiagnoseClient(cerita);
    if (result.kategori === "lain") return null;
    return KASUS_DATA[result.kategori];
  }, [cerita]);

  const handlePilihPersona = (id: string, teks: string) => {
    setActivePersonaId(id);
    setCerita(teks);
    setErrorInput(null);
    setHasilDiagnosa(null);
    setJawaban({});
  };

  const handleAppendFactChip = (clause: string) => {
    setCerita((prev) => {
      const next = `${prev.trimEnd()}${clause}`;
      return next.slice(0, MAX_CHARS);
    });
    setActivePersonaId(null);
    setErrorInput(null);
    textareaRef.current?.focus();
  };

  const lanjutkanKePeta = (
    kasusId: KasusSlug,
    ringkasan: string,
    confidence: number,
    jawabanFinal: Record<string, string>,
    mesin: MesinDiagnosa
  ) => {
    saveSession({
      kasusId,
      ceritaAsli: cerita.trim(),
      ringkasan,
      confidence,
      jawabanKlarifikasi: jawabanFinal,
      updatedAt: new Date().toISOString(),
      mesin,
    });
    router.push(`/kasus/${kasusId}`);
  };

  const runDiagnoseSubmit = async () => {
    const bersih = cerita.trim();

    if (bersih.length < MIN_CHARS) {
      setErrorInput(
        "Tulis sedikit lebih panjang, minimal 10 karakter, supaya masalahmu bisa dikenali"
      );
      return;
    }
    if (bersih.length > MAX_CHARS) {
      setErrorInput("Cerita melebihi batas maksimal 1.500 karakter");
      return;
    }

    setErrorInput(null);
    setIsLoading(true);

    const hasil = await requestDiagnose(bersih);
    setIsLoading(false);

    if (
      hasil.kategori !== "lain" &&
      hasil.confidence >= 0.8 &&
      hasil.klarifikasi.length === 0
    ) {
      lanjutkanKePeta(
        hasil.kategori,
        hasil.ringkasan,
        hasil.confidence,
        {},
        hasil.mesin
      );
      return;
    }

    setHasilDiagnosa(hasil);
    setTimeout(() => {
      clearRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleSubmitCerita = async (e: React.FormEvent) => {
    e.preventDefault();
    await runDiagnoseSubmit();
  };

  const handleKonfirmasiKlarifikasi = async () => {
    if (!hasilDiagnosa || hasilDiagnosa.kategori === "lain") return;
    setIsLoading(true);
    const diperkaya = await requestDiagnose(cerita.trim(), jawaban);
    setIsLoading(false);

    const targetSlug =
      diperkaya.kategori !== "lain"
        ? diperkaya.kategori
        : hasilDiagnosa.kategori;

    lanjutkanKePeta(
      targetSlug,
      diperkaya.ringkasan || hasilDiagnosa.ringkasan,
      Math.max(diperkaya.confidence, 0.88),
      jawaban,
      diperkaya.mesin
    );
  };

  const metrikTeks =
    "whitespace-pre-wrap break-words px-5 py-6 font-legal text-[20px] leading-[1.65] sm:px-12 sm:py-10 sm:text-[23px]";

  return (
    <div
      className={cn(
        "tema-alih relative min-h-[calc(100svh-64px)] overflow-clip",
        liveRadar ? `tema-${liveRadar.id}` : "tema-amber"
      )}
    >
      <LatarPeta />
      <div className="relative mx-auto max-w-stage px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h1 className="font-serif text-[42px] font-medium leading-[1.06] tracking-[-0.02em] text-ink-primary sm:text-6xl">
            Apa yang terjadi?
          </h1>
          <p className="font-sans text-[15px] leading-relaxed text-ink-secondary">
            Belum tahu mulai dari mana? Pinjam cerita{" "}
            {CONTOH_CEPAT_PERSONA.map((item, i) => (
              <React.Fragment key={item.id}>
                <span className="whitespace-nowrap">
                  <button
                    type="button"
                    title={item.labelSingkat}
                    aria-label={`Pakai cerita ${item.peran}: ${item.labelSingkat}`}
                    aria-pressed={activePersonaId === item.id}
                    onClick={() => handlePilihPersona(item.id, item.cerita)}
                    className={cn(
                      "min-h-[32px] underline decoration-accent underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      activePersonaId === item.id
                        ? "text-accent"
                        : "text-ink-primary"
                    )}
                  >
                    {item.peran.split(",")[0]}
                  </button>
                  {i < CONTOH_CEPAT_PERSONA.length - 1 && ","}
                </span>
                {i === CONTOH_CEPAT_PERSONA.length - 2 ? " atau " : " "}
              </React.Fragment>
            ))}
          </p>
        </header>

        <div className="mt-9 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div>
            <form onSubmit={handleSubmitCerita}>
              <label htmlFor="cerita-masalah" className="sr-only">
                Kronologi masalahmu
              </label>
              {/* Lapisan stabilo menentukan tinggi kertas, textarea menumpang di atasnya. */}
              <div
                data-tour="mulai-cerita"
                className="kertas relative min-h-[340px] rounded-sm border border-paper-line focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-accent sm:min-h-[400px]"
              >
                <div
                  aria-hidden="true"
                  className={cn(metrikTeks, "text-transparent")}
                >
                  {potongan.map((p, i) =>
                    p.jenis ? (
                      <span
                        key={`${i}-${p.teks.length}`}
                        className="stabilo-masuk stabilo rounded-[2px]"
                      >
                        {p.teks}
                      </span>
                    ) : (
                      <span key={i}>{p.teks}</span>
                    )
                  )}
                  {"​"}
                </div>
                <textarea
                  ref={textareaRef}
                  id="cerita-masalah"
                  value={cerita}
                  onChange={(e) => {
                    setCerita(e.target.value);
                    setActivePersonaId(null);
                    if (errorInput) setErrorInput(null);
                  }}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                      e.preventDefault();
                      void runDiagnoseSubmit();
                    }
                  }}
                  maxLength={MAX_CHARS}
                  aria-invalid={Boolean(errorInput)}
                  aria-describedby={errorInput ? "cerita-error" : undefined}
                  placeholder="Semalam pemilik kos meminta saya mengosongkan kamar besok sore, padahal sewanya sudah lunas sampai bulan depan…"
                  className={cn(
                    metrikTeks,
                    "absolute inset-0 block h-full w-full resize-none overflow-hidden bg-transparent text-paper-ink placeholder:text-[#6F6E66] focus:outline-none"
                  )}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
                <span className="font-sans text-sm text-ink-muted">
                  Tambahkan
                </span>
                {QUICK_FACT_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => handleAppendFactChip(chip.clause)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-sm text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Plus className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                    {chip.label}
                  </button>
                ))}
              </div>

              {errorInput && (
                <p
                  id="cerita-error"
                  role="alert"
                  className="mt-4 font-sans text-[15px] text-danger-teks"
                >
                  {errorInput}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button
                  type="submit"
                  size="lg"
                  data-tour="mulai-submit"
                  disabled={isLoading}
                  className="group"
                >
                  {isLoading ? "Membaca ceritamu…" : "Petakan hakku"}
                  {isLoading ? (
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  )}
                </Button>
                <span className="font-sans text-sm tabular-nums text-ink-muted">
                  {cerita.length} / {MAX_CHARS}
                </span>
                {cerita.length > 0 && (
                  <button
                    type="button"
                    onClick={kosongkan}
                    className="min-h-[44px] font-sans text-sm text-ink-secondary underline decoration-line underline-offset-4 transition-colors hover:text-ink-primary"
                  >
                    Hapus semua
                  </button>
                )}
              </div>
            </form>

            <AnimatePresence>
              {hasilDiagnosa && (
                <motion.section
                  ref={clearRef}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.34, ease: EASE_OUT }}
                  className="mt-14 scroll-mt-20 border-t border-line pt-10"
                >
                  <LabelMesin
                    mesin={hasilDiagnosa.mesin}
                    varian="penuh"
                    className="mb-8"
                  />
                  {hasilDiagnosa.kategori === "lain" ? (
                    hasilDiagnosa.langkahDinamis &&
                    hasilDiagnosa.langkahDinamis.length > 0 ? (
                      // Alur baru: panduan berjenjang dinamis dari AI atau
                      // fallback kata kunci (lihat lib/rag.ts).
                      <PanduanBerjenjang
                        langkah={hasilDiagnosa.langkahDinamis}
                        sifat={hasilDiagnosa.sifatMasalah}
                        pesanLuarCakupan={hasilDiagnosa.pesanLuarCakupan}
                      />
                    ) : (
                      // Jaring pengaman terakhir: server dan fallback dua-duanya
                      // tidak mengisi langkahDinamis. Jatuh ke pesan generik
                      // supaya UI tetap berguna.
                      <>
                        <h2 className="max-w-[22ch] font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-4xl">
                          Panduan langkah umum
                        </h2>
                        <p className="mt-4 max-w-[58ch] font-sans text-base leading-relaxed text-ink-secondary">
                          {hasilDiagnosa.pesanLuarCakupan ??
                            "Mulai dari mengumpulkan bukti dan catat kronologi kejadian. Lalu konsultasi gratis di Posbakum Pengadilan Negeri terdekat atau LBH untuk arahan langkah selanjutnya."}
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <Link
                            href="/tentang#rujukan-lbh"
                            className={buttonVariants()}
                          >
                            Lihat kontak LBH
                          </Link>
                          <Link
                            href="/darurat"
                            className="inline-flex min-h-[44px] items-center font-sans text-base font-medium text-ink-primary underline decoration-danger decoration-2 underline-offset-[6px]"
                          >
                            Ini darurat
                          </Link>
                        </div>
                      </>
                    )
                  ) : (
                    <>
                      <h2 className="max-w-[22ch] font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-4xl">
                        Beberapa hal lagi supaya rutenya pas
                      </h2>
                      <p className="mt-4 max-w-[58ch] font-sans text-base leading-relaxed text-ink-secondary">
                        {hasilDiagnosa.ringkasan}
                      </p>

                      <div className="mt-9 space-y-9">
                        {hasilDiagnosa.klarifikasi.map((q) => (
                          <fieldset key={q.id}>
                            <legend className="font-sans text-lg font-medium text-ink-primary">
                              {q.pertanyaan}
                            </legend>
                            <div className="mt-3 border-b border-line-subtle">
                              {q.opsi.map((opsi) => {
                                const dipilih = jawaban[q.id] === opsi;
                                return (
                                  <button
                                    key={opsi}
                                    type="button"
                                    aria-pressed={dipilih}
                                    onClick={() =>
                                      setJawaban((prev) => ({
                                        ...prev,
                                        [q.id]: opsi,
                                      }))
                                    }
                                    className="group flex min-h-[52px] w-full items-center gap-4 border-t border-line-subtle py-3 text-left font-sans text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                  >
                                    <span
                                      className={cn(
                                        "h-4 w-4 shrink-0 rounded-full border-2 transition-[border-width,border-color] duration-150",
                                        dipilih
                                          ? "border-[5px] border-accent"
                                          : "border-ink-muted group-hover:border-ink-primary"
                                      )}
                                    />
                                    <span
                                      className={cn(
                                        "transition-colors duration-150",
                                        dipilih
                                          ? "text-ink-primary"
                                          : "text-ink-secondary group-hover:text-ink-primary"
                                      )}
                                    >
                                      {opsi}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </fieldset>
                        ))}
                      </div>

                      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Button
                          size="lg"
                          onClick={handleKonfirmasiKlarifikasi}
                          disabled={isLoading}
                        >
                          Buka peta hakku
                          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                        </Button>
                        <button
                          type="button"
                          onClick={() =>
                            lanjutkanKePeta(
                              hasilDiagnosa.kategori as KasusSlug,
                              hasilDiagnosa.ringkasan,
                              hasilDiagnosa.confidence,
                              jawaban,
                              hasilDiagnosa.mesin
                            )
                          }
                          className="min-h-[44px] font-sans text-[15px] text-ink-secondary underline decoration-line underline-offset-4 hover:text-ink-primary"
                        >
                          Lewati pertanyaan
                        </button>
                      </div>
                    </>
                  )}
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          <aside
            aria-label="Yang terbaca dari ceritamu"
            className="lg:sticky lg:top-24"
          >
            <h2 className="font-sans text-base font-medium text-ink-primary">
              Yang terbaca dari ceritamu
            </h2>
            <dl className="mt-3">
              {JENIS_FAKTA.map(({ id, label, kosong }) => (
                <div
                  key={id}
                  className="grid grid-cols-[64px_1fr] gap-4 border-t border-line-subtle py-3 font-sans text-[15px] leading-relaxed"
                >
                  <dt className="text-ink-muted">{label}</dt>
                  <dd
                    className={cn(
                      "transition-colors duration-300",
                      fakta[id].length > 0 ? "text-accent" : "text-ink-muted"
                    )}
                  >
                    {fakta[id].length > 0
                      ? fakta[id].slice(0, 4).join(", ")
                      : kosong}
                  </dd>
                </div>
              ))}
            </dl>

            <div
              aria-live="polite"
              className="border-t border-line-subtle pt-5"
            >
              <AnimatePresence mode="wait" initial={false}>
                {liveRadar && (
                  <motion.div
                    key={liveRadar.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                  >
                    <p className="font-sans text-sm text-ink-muted">
                      Sepertinya tentang
                    </p>
                    <p className="mt-1 font-serif text-2xl font-medium leading-tight text-ink-primary">
                      {liveRadar.nama}
                    </p>
                    <p className="mt-3 font-sans text-[15px] leading-relaxed text-ink-secondary">
                      {liveRadar.dasarHukumUtama[0]?.inti}
                    </p>
                    <p className="mt-2 font-sans text-sm text-ink-muted">
                      {liveRadar.dasarHukumUtama[0]?.pasal},{" "}
                      {liveRadar.dasarHukumUtama[0]?.uu.split(" (")[0]}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </aside>
        </div>

        <Disclaimer className="mt-20" />
      </div>
    </div>
  );
}

export default function MulaiPage() {
  return (
    <Suspense fallback={<div className="tema-amber min-h-[100svh]" />}>
      <MulaiIntakeStudio />
    </Suspense>
  );
}
