import type { z } from "zod";
import { readKasus, readSamplePersonas } from "@/lib/data-fs";
import {
  kasusSlugEnum,
  type DiagnoseResponse,
} from "@/lib/schema";

type KasusSlug = z.infer<typeof kasusSlugEnum>;

interface KeywordRule {
  slug: KasusSlug;
  keywords: string[];
}

// Base rules mirror lib/frontend-data.ts::fallbackDiagnoseClient so the
// server-side fallback produces the same result the UI would have shown.
// Keywords stay deterministic and audited — the LLM never writes here.
const BASE_RULES: KeywordRule[] = [
  {
    slug: "kos-gusur",
    keywords: [
      "kos",
      "kost",
      "kontrakan",
      "sewa kamar",
      "ibu kos",
      "bapak kos",
      "pemilik kos",
      "digusur",
      "diusir",
      "pindah besok",
      "mengosongkan kamar",
    ],
  },
  {
    slug: "phk-sepihak",
    keywords: [
      "phk",
      "dipecat",
      "pemecatan",
      "dirumahkan",
      "diputus kontrak",
      "diberhentikan",
      "pesangon",
      "pkwt",
      "pkwtt",
      "hrd",
      "resign paksa",
      "kontrak kerja diputus",
      "efisiensi karyawan",
    ],
  },
  {
    slug: "order-online",
    keywords: [
      "beli online",
      "belanja online",
      "marketplace",
      "tokopedia",
      "shopee",
      "tiktok shop",
      "paket",
      "unboxing",
      "barang rusak",
      "barang tidak sampai",
      "olshop",
      "cod",
      "penjual online",
      "penjual",
      "seller",
      "toko online",
      "online shop",
      "lazada",
      "barang palsu",
      "barang tidak dikirim",
      "barang belum sampai",
      "barang belum dikirim",
      "pesanan",
      "resi",
    ],
  },
  {
    slug: "hutang-teman",
    keywords: [
      "hutang",
      "utang",
      "pinjam uang",
      "meminjam uang",
      "pinjam duit",
      "jatuh tempo",
      "ditagih",
      "teman pinjam",
      "pinjam",
      "meminjam",
      "minjam",
      "pinjaman",
      "belum mengembalikan uang",
    ],
  },
  {
    slug: "kerja-tak-dibayar",
    keywords: [
      "freelance",
      "freelancer",
      "client",
      "tidak digaji",
      "belum digaji",
      "gaji belum dibayar",
      "magang",
      "proyek",
      "klien",
      "invoice",
      "fee",
      "honor",
      "gaji ditahan",
      "upah tidak dibayar",
      "belum dibayar",
      "desain dipakai",
    ],
  },
];

/** Match whole words plus common Indonesian suffixes. */
function containsWord(haystack: string, needle: string): boolean {
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}(?:ku|mu|nya|an)?\\b`, "i").test(haystack);
}

function tokenizeCerita(cerita: string): string {
  return cerita.toLowerCase();
}

let personaKeywordsCache: Map<KasusSlug, string[]> | null = null;

async function getPersonaKeywords(): Promise<Map<KasusSlug, string[]>> {
  if (personaKeywordsCache) return personaKeywordsCache;
  const personas = await readSamplePersonas();
  const map = new Map<KasusSlug, string[]>();
  for (const p of personas) {
    const bag = p.cerita
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 5);
    const existing = map.get(p.kasusId) ?? [];
    map.set(p.kasusId, Array.from(new Set([...existing, ...bag])));
  }
  personaKeywordsCache = map;
  return map;
}

function scoreCerita(
  lower: string,
  personaBoost: Map<KasusSlug, string[]>
): Record<KasusSlug, number> {
  const scores: Record<KasusSlug, number> = {
    "kos-gusur": 0,
    "phk-sepihak": 0,
    "order-online": 0,
    "hutang-teman": 0,
    "kerja-tak-dibayar": 0,
  };
  for (const rule of BASE_RULES) {
    for (const kw of rule.keywords) {
      if (containsWord(lower, kw)) scores[rule.slug] += 2;
    }
    const boostWords = personaBoost.get(rule.slug) ?? [];
    for (const kw of boostWords) {
      if (containsWord(lower, kw)) scores[rule.slug] += 1;
    }
  }
  return scores;
}

export async function fallbackDiagnose(
  ceritaRaw: string,
  jawabanKlarifikasi?: Record<string, string>
): Promise<DiagnoseResponse> {
  const cerita = ceritaRaw.trim();
  const lower = tokenizeCerita(cerita);
  const personaBoost = await getPersonaKeywords();
  const scores = scoreCerita(lower, personaBoost);

  let bestSlug: KasusSlug | null = null;
  let maxScore = 0;
  for (const slug of Object.keys(scores) as KasusSlug[]) {
    if (scores[slug] > maxScore) {
      maxScore = scores[slug];
      bestSlug = slug;
    }
  }

  if (!bestSlug || maxScore === 0) {
    return {
      kategori: "lain",
      confidence: 0.35,
      ringkasan:
        "Cerita yang kamu sampaikan belum mengarah spesifik pada salah satu dari 5 cakupan kasus harian Rangka Hak.",
      klarifikasi: [],
      pesanLuarCakupan:
        "Saat ini Rangka Hak difokuskan secara ketat pada 5 masalah harian (sewa kos digusur, PHK sepihak, belanja online bermasalah, utang pribadi, dan kerja/freelance tak dibayar). Untuk masalah hukum di luar kelima topik tersebut atau kasus pidana berat, kami menyarankan kamu menghubungi LBH terdekat.",
    };
  }

  const kasus = await readKasus(bestSlug);
  if (!kasus) {
    return {
      kategori: "lain",
      confidence: 0.3,
      ringkasan:
        "Data kasus pendukung tidak tersedia di server. Silakan coba lagi beberapa saat.",
      klarifikasi: [],
    };
  }

  const hasJawaban =
    jawabanKlarifikasi && Object.keys(jawabanKlarifikasi).length > 0;
  const confidence = hasJawaban ? 0.92 : maxScore >= 6 ? 0.86 : 0.72;

  const detailKlarifikasi = hasJawaban
    ? ` Konteks tambahan: ${Object.values(jawabanKlarifikasi).join("; ")}.`
    : "";

  return {
    kategori: bestSlug,
    confidence,
    ringkasan: `${kasus.ringkasanDefault}${detailKlarifikasi}`,
    klarifikasi: confidence >= 0.8 ? [] : kasus.klarifikasi,
  };
}
