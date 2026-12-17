"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { KASUS_DATA, KASUS_LIST, SURAT_TEMPLATES } from "@/lib/frontend-data";
import { jalurMenuju } from "@/lib/rute";
import { ringkasPreseden } from "@/lib/preseden";
import { loadSession } from "@/lib/session";
import { LabelMesin } from "@/components/LabelMesin";
import type {
  DasarHukumItem,
  KasusDetail,
  KasusSlug,
  PetaHakNodeData,
  RangkaHakSession,
  SuratSlug,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import { PetaHak } from "@/components/PetaHak";
import { LembarBawah, NodeDetail } from "@/components/NodeDetail";
import { RuteMini } from "@/components/RuteMini";
import { SimulatorHasilCard } from "@/components/SimulatorHasilCard";
import { buttonVariants } from "@/components/ui/Button";
import { LatarPeta } from "@/components/LatarPeta";
import { Disclaimer } from "@/components/Disclaimer";

function normalizeApiKasus(raw: unknown, fallback: KasusDetail): KasusDetail {
  if (typeof raw !== "object" || raw === null) return fallback;
  const obj = raw as Record<string, unknown>;

  const rawNodes = Array.isArray(obj.nodes) ? obj.nodes : null;
  const normalizedNodes: PetaHakNodeData[] = rawNodes
    ? rawNodes.map((n, index) => {
        const item = (n ?? {}) as Record<string, unknown>;
        const rawDasar = Array.isArray(item.dasarHukum) ? item.dasarHukum : [];
        const parsedDasar: DasarHukumItem[] = rawDasar.map((d) => {
          if (typeof d === "string") {
            return {
              uu: d,
              pasal: "Referensi terkait",
              inti: "Ketentuan hukum yang melindungi hak para pihak sesuai tahapan ini.",
            };
          }
          const dObj = d as Partial<DasarHukumItem>;
          return {
            uu: dObj.uu ?? "Peraturan Perundang-undangan",
            pasal: dObj.pasal ?? "-",
            inti: dObj.inti ?? "",
          };
        });

        return {
          id: typeof item.id === "string" ? item.id : `node-${index}`,
          label:
            typeof item.label === "string"
              ? item.label
              : `Langkah ${index + 1}`,
          type:
            typeof item.type === "string"
              ? (item.type as PetaHakNodeData["type"])
              : "aksi",
          alasan:
            typeof item.alasan === "string"
              ? item.alasan
              : fallback.nodes[index]?.alasan,
          dasarHukum:
            parsedDasar.length > 0
              ? parsedDasar
              : fallback.nodes[index]?.dasarHukum,
          dokumenDibutuhkan: Array.isArray(item.dokumenDibutuhkan)
            ? (item.dokumenDibutuhkan as string[])
            : fallback.nodes[index]?.dokumenDibutuhkan,
          estimasiTahap:
            typeof item.estimasiTahap === "string"
              ? item.estimasiTahap
              : fallback.nodes[index]?.estimasiTahap,
          deliverable:
            item.deliverable && typeof item.deliverable === "object"
              ? (item.deliverable as PetaHakNodeData["deliverable"])
              : null,
          next: Array.isArray(item.next) ? (item.next as string[]) : [],
        };
      })
    : fallback.nodes;

  return {
    ...fallback,
    nama: typeof obj.nama === "string" ? obj.nama : fallback.nama,
    nodes: normalizedNodes,
    simulatorHasil:
      obj.simulatorHasil && typeof obj.simulatorHasil === "object"
        ? {
            ...fallback.simulatorHasil,
            ...(obj.simulatorHasil as Partial<KasusDetail["simulatorHasil"]>),
          }
        : fallback.simulatorHasil,
  };
}

export default function KasusDetailPage() {
  const params = useParams<{ id: string }>();
  const slugParam = params?.id ?? "kos-gusur";
  const isValidSlug = slugParam in KASUS_DATA;
  const activeSlug: KasusSlug = isValidSlug
    ? (slugParam as KasusSlug)
    : "kos-gusur";

  const [kasus, setKasus] = React.useState<KasusDetail>(KASUS_DATA[activeSlug]);
  const [sesiUser, setSesiUser] = React.useState<RangkaHakSession | null>(null);
  const [jalur, setJalur] = React.useState<string[]>([
    KASUS_DATA[activeSlug].nodes[0].id,
  ]);
  const [bukti, setBukti] = React.useState<Record<string, boolean>>({});
  const [lembarBuka, setLembarBuka] = React.useState(false);
  const tutupLembar = React.useCallback(() => setLembarBuka(false), []);

  React.useEffect(() => {
    let active = true;
    const baseFallback = KASUS_DATA[activeSlug];
    setKasus(baseFallback);
    setJalur([baseFallback.nodes[0].id]);
    setBukti({});

    const saved = loadSession();
    setSesiUser(saved && saved.kasusId === activeSlug ? saved : null);

    fetch(`/api/kasus/${activeSlug}`)
      .then(async (res) => (res.ok ? ((await res.json()) as unknown) : null))
      .then((json) => {
        if (!active || !json) return;
        const hasil = normalizeApiKasus(json, baseFallback);
        if (hasil.nodes.length === 0) return;
        setKasus(hasil);
        setJalur([hasil.nodes[0].id]);
      })
      .catch(() => {
        // Data kurasi frontend tetap dipakai bila endpoint PIC 2 belum tersedia
      });

    return () => {
      active = false;
    };
  }, [activeSlug]);

  if (!isValidSlug) {
    return (
      <div className="mx-auto max-w-stage px-4 py-20 sm:px-6 sm:py-28">
        <h1 className="max-w-[20ch] font-serif text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink-primary sm:text-5xl">
          Masalah ini belum kami petakan
        </h1>
        <p className="mt-5 max-w-[52ch] font-sans text-lg leading-relaxed text-ink-secondary">
          Rangka Hak baru mencakup lima masalah harian. Ceritakan masalahmu
          untuk melihat apakah salah satunya cocok.
        </p>
        <Link href="/mulai" className={cn(buttonVariants(), "mt-8")}>
          Ceritakan masalahku
        </Link>
        <Disclaimer className="mt-20" />
      </div>
    );
  }

  const idSekarang = jalur[jalur.length - 1];
  const indeks = Math.max(
    0,
    kasus.nodes.findIndex((n) => n.id === idSekarang)
  );
  const node = kasus.nodes[indeks];
  const berikutnya = node.next
    .map((id) => kasus.nodes.find((n) => n.id === id))
    .filter((n): n is PetaHakNodeData => Boolean(n));

  const pilihLangkah = (id: string) => {
    const i = jalur.indexOf(id);
    setJalur(i >= 0 ? jalur.slice(0, i + 1) : jalurMenuju(kasus.nodes, id));
    setLembarBuka(true);
  };

  const suratTerkait = Array.from(
    new Set(
      kasus.nodes
        .map((n) => n.deliverable?.suratId)
        .filter((s): s is SuratSlug => Boolean(s))
    )
  );
  const jawaban = sesiUser ? Object.values(sesiUser.jawabanKlarifikasi) : [];
  const simulasi = ringkasPreseden(activeSlug, kasus.simulatorHasil);

  const rincian = (
    <NodeDetail
      kasusId={activeSlug}
      node={node}
      nomor={indeks + 1}
      fallbackDasarHukum={kasus.dasarHukumUtama}
      berikutnya={berikutnya}
      bisaMundur={jalur.length > 1}
      bukti={bukti}
      onBukti={(nama) => setBukti((lama) => ({ ...lama, [nama]: !lama[nama] }))}
      onMaju={(id) => setJalur([...jalur, id])}
      onMundur={() => setJalur(jalur.slice(0, -1))}
    />
  );

  return (
    <div className="pb-20">
      <div className={cn("relative overflow-hidden", `tema-${activeSlug}`)}>
        <LatarPeta />
        <div className="relative mx-auto max-w-stage px-4 pt-6 sm:px-6">
          <nav
            aria-label="Ganti kasus"
            className="-mx-4 flex gap-6 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
          >
            {KASUS_LIST.map((item) => {
              const current = item.id === activeSlug;
              return (
                <Link
                  key={item.id}
                  href={`/kasus/${item.id}`}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "relative flex min-h-[44px] shrink-0 items-center font-sans text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                    current
                      ? "text-ink-primary"
                      : "text-ink-muted hover:text-ink-primary"
                  )}
                >
                  {item.kategoriLabel}
                  {current && (
                    <span className="absolute inset-x-0 bottom-1.5 h-0.5 bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          <header className="grid gap-5 pb-9 pt-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-ink-primary sm:text-[54px]">
              {kasus.nama}
            </h1>
            <div>
              <p className="max-w-[52ch] font-sans text-base leading-relaxed text-ink-secondary">
                {sesiUser ? sesiUser.ringkasan : kasus.ringkasanDefault}
              </p>
              {sesiUser?.mesin && (
                <LabelMesin mesin={sesiUser.mesin} className="mt-3" />
              )}
              {jawaban.length > 0 && (
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                  Jawabanmu: {jawaban.join(". ")}
                </p>
              )}
              <Link
                href="/mulai"
                className="mt-2 inline-flex min-h-[44px] items-center font-sans text-sm text-ink-primary underline decoration-accent underline-offset-4 hover:text-accent"
              >
                {sesiUser ? "Ubah ceritaku" : "Sesuaikan dengan ceritaku"}
              </Link>
            </div>
          </header>
        </div>
      </div>

      <section
        aria-label="Peta hak"
        data-tour="peta-kanvas"
        className={cn(
          "border-t border-line-subtle lg:grid lg:h-[min(720px,calc(100svh-64px))] lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_420px]",
          `tema-${activeSlug}`
        )}
      >
        <PetaHak
          key={activeSlug}
          nodesData={kasus.nodes}
          jalur={jalur}
          onSelectNode={pilihLangkah}
          className="h-[62svh] lg:h-full"
        />
        <aside className="hidden min-h-0 border-l border-line-subtle bg-canvas-raised lg:block">
          {rincian}
        </aside>
        <div className="border-t border-line-subtle p-4 lg:hidden">
          <button
            type="button"
            onClick={() => setLembarBuka(true)}
            className={cn(buttonVariants({ variant: "light" }), "w-full")}
          >
            Baca langkah {indeks + 1}
          </button>
        </div>
      </section>

      <LembarBawah
        buka={lembarBuka}
        onTutup={tutupLembar}
        className={`tema-${activeSlug}`}
      >
        {rincian}
      </LembarBawah>

      <div className="mx-auto max-w-stage space-y-24 px-4 pt-8 sm:px-6 sm:space-y-28">
        <RuteMini
          nodes={kasus.nodes}
          jalur={jalur}
          onPilih={pilihLangkah}
          className="hidden lg:block"
        />

        <section className="!mt-16">
          <h2 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-[40px]">
            Surat untuk kasus ini
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suratTerkait.map((suratId) => {
              const tpl = SURAT_TEMPLATES[suratId];
              return (
                <li key={suratId}>
                  <Link
                    href={`/surat/${activeSlug}/${suratId}`}
                    className="kertas group flex h-full min-h-[260px] flex-col rounded-sm border border-paper-line p-7 transition-transform duration-300 ease-out hover:-translate-y-1 hover:-rotate-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas-base"
                  >
                    <span className="border-b border-paper-ink pb-3 font-legal text-xl font-bold leading-snug">
                      {tpl.nama.split("(")[0].trim()}
                    </span>
                    <span className="mt-4 font-legal text-base leading-relaxed text-paper-soft">
                      {tpl.deskripsi}
                    </span>
                    <span className="mt-auto flex items-center gap-2 pt-6 font-sans text-[15px] font-medium text-paper-ink">
                      Isi surat ini
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <SimulatorHasilCard key={activeSlug} {...simulasi} />

        <section>
          <h2 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-[40px]">
            Berapa lama kira-kira
          </h2>
          <ol className="mt-9 grid gap-9 md:grid-cols-3 md:gap-0">
            {kasus.timeline.map((item) => (
              <li
                key={item.periode}
                className="relative border-l border-line pl-6 md:border-l-0 md:border-t md:pl-0 md:pr-8 md:pt-7"
              >
                <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-accent md:-top-[5px] md:left-0" />
                <p className="font-sans text-xl font-medium tabular-nums text-ink-primary">
                  {item.periode}
                </p>
                <p className="mt-2 font-sans text-base leading-snug text-ink-primary">
                  {item.judul}
                </p>
                <p className="mt-1.5 max-w-[40ch] font-sans text-[15px] leading-relaxed text-ink-secondary">
                  {item.keterangan}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <Disclaimer />
      </div>
    </div>
  );
}
