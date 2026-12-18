import type { z } from "zod";
import { readKasus, readSamplePersonas } from "@/lib/data-fs";
import {
  kasusSlugEnum,
  sifatMasalahEnum,
  type DiagnoseResponse,
  type langkahDinamisSchema,
} from "@/lib/schema";

type KasusSlug = z.infer<typeof kasusSlugEnum>;
type SifatMasalah = z.infer<typeof sifatMasalahEnum>;
type LangkahDinamis = z.infer<typeof langkahDinamisSchema>;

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

// ---------------------------------------------------------------------------
// Keyword-based sifat masalah detection, dipakai saat LLM gagal dan kategori
// jatuh ke "lain" di jalur fallback. Daftar singkat yang bisa diperluas tim.
// ---------------------------------------------------------------------------
// Pakai akar kata (pukul, ancam, curi, dll) supaya tertangkap di semua bentuk:
// "memukul", "dipukul", "pukuli". `includes` adalah substring match, bukan
// word-boundary, jadi daftar sengaja dibuat pendek dan spesifik.
const KEYWORD_PIDANA = [
  "curi",
  "rampok",
  "jambret",
  "pukul",
  "ancam",
  "perkos",
  "aniaya",
  "peras",
  "kdrt",
  "kekerasan",
  "bunuh",
  "narkoba",
  "korupsi",
  "gelapkan",
  "penggelapan",
  "tipu",
  "penipuan",
  "culik",
  "pelecehan",
  "dilempar",
  "dipaksa",
  "pelakor",
];

const KEYWORD_PERDATA = [
  "sengketa tanah",
  "warisan",
  "waris",
  "perceraian",
  " cerai",
  "hak asuh",
  "wanprestasi",
  "ganti rugi",
  "perjanjian dilanggar",
  "sertifikat tanah",
  "sertifikat saya",
  "hibah",
  "gadai",
];

const KEYWORD_ADMINISTRASI = [
  "izin ditolak",
  " bpn",
  " ptun",
  "keputusan pemerintah",
  "perizinan",
  " imb",
  "pajak",
  "pengaduan pemerintah",
  "dinas tata ruang",
];

function deteksiSifatMasalah(lower: string): SifatMasalah {
  const adaPidana = KEYWORD_PIDANA.some((kw) => lower.includes(kw));
  const adaPerdata = KEYWORD_PERDATA.some((kw) => lower.includes(kw));
  const adaAdministrasi = KEYWORD_ADMINISTRASI.some((kw) => lower.includes(kw));
  if (adaPidana && adaPerdata) return "campuran";
  if (adaPidana) return "pidana";
  if (adaPerdata) return "perdata";
  if (adaAdministrasi) return "administrasi";
  return "tidak-teridentifikasi";
}

// ---------------------------------------------------------------------------
// Langkah statis per sifat masalah. Dipakai hanya di jalur fallback (LLM mati
// atau kuota habis). Konten mirror panduan di SYSTEM_INSTRUCTION lib/ai.ts
// supaya hasil deterministik tetap konsisten dengan hasil LLM.
// ---------------------------------------------------------------------------
const FALLBACK_PIDANA: LangkahDinamis[] = [
  {
    level: 1,
    judul: "Kumpulkan dan amankan bukti",
    deskripsi:
      "Foto TKP, screenshot chat, kuitansi, atau rekaman CCTV jika ada. Catat kronologi tanggal dan jam.",
    pihakPenanganan: "Mandiri",
    estimasiWaktu: "Hari ke-1",
    dokumenDibutuhkan: ["KTP", "Bukti kejadian (foto/chat/CCTV)", "Kronologi tertulis"],
  },
  {
    level: 2,
    judul: "Buat Laporan Polisi",
    deskripsi:
      "Datang ke Polsek atau Polres terdekat, sampaikan kronologi, serahkan bukti, minta tanda bukti lapor.",
    pihakPenanganan: "Kepolisian (Polsek/Polres)",
    estimasiWaktu: "Hari ke-1 s.d. ke-3",
    dokumenDibutuhkan: ["KTP", "Bukti", "Kronologi"],
  },
  {
    level: 3,
    judul: "Pantau penyidikan dan minta SP2HP",
    deskripsi:
      "Minta Surat Pemberitahuan Perkembangan Hasil Penyidikan setiap 30 hari sebagai bukti laporanmu diproses.",
    pihakPenanganan: "Kepolisian",
    estimasiWaktu: "Minggu ke-2 s.d. ke-4",
  },
  {
    level: 4,
    judul: "Pendampingan hukum jika proses terhambat",
    deskripsi:
      "Jika laporan tidak ditindaklanjuti atau ditolak, hubungi LBH, Posbakum PN, atau adukan ke Propam / Kompolnas.",
    pihakPenanganan: "LBH / Posbakum PN / Propam",
    estimasiWaktu: "Bulan ke-1 s.d. ke-2",
  },
];

const FALLBACK_PERDATA: LangkahDinamis[] = [
  {
    level: 1,
    judul: "Kumpulkan dokumen dasar",
    deskripsi:
      "Perjanjian, akta, sertifikat, bukti transfer, surat waris — apapun yang menunjukkan hakmu atas objek sengketa.",
    pihakPenanganan: "Mandiri",
    estimasiWaktu: "Hari ke-1 s.d. ke-7",
    dokumenDibutuhkan: ["KTP", "Dokumen kepemilikan/perjanjian", "Bukti transaksi"],
  },
  {
    level: 2,
    judul: "Musyawarah dengan pihak lawan",
    deskripsi:
      "Kirim surat atau ajak bicara baik-baik. Libatkan tokoh keluarga, RT/RW, atau tetua yang dipercaya kedua pihak.",
    pihakPenanganan: "Mandiri / RT / RW / Keluarga",
    estimasiWaktu: "Minggu ke-1 s.d. ke-2",
  },
  {
    level: 3,
    judul: "Mediasi di kelurahan atau instansi terkait",
    deskripsi:
      "Datang ke Kelurahan untuk mediasi tercatat. Untuk urusan tanah, pengaduan ke Kantor Pertanahan BPN juga dapat ditempuh.",
    pihakPenanganan: "Kelurahan / BPN / Notaris",
    estimasiWaktu: "Minggu ke-2 s.d. bulan ke-2",
  },
  {
    level: 4,
    judul: "Pendampingan atau somasi",
    deskripsi:
      "Jika musyawarah buntu, susun somasi tertulis (bisa dibantu LBH) sebagai syarat sebelum masuk gugatan.",
    pihakPenanganan: "LBH / Kuasa Hukum",
    estimasiWaktu: "Bulan ke-1 s.d. ke-2",
  },
  {
    level: 5,
    judul: "Gugatan ke Pengadilan",
    deskripsi:
      "Untuk nominal <= Rp 500 juta pakai Gugatan Sederhana di PN. Untuk warisan: Muslim ke Pengadilan Agama, non-Muslim ke PN.",
    pihakPenanganan: "Pengadilan Negeri / Pengadilan Agama",
    estimasiWaktu: "Bulan ke-3 s.d. ke-12",
  },
];

const FALLBACK_ADMINISTRASI: LangkahDinamis[] = [
  {
    level: 1,
    judul: "Ajukan keberatan tertulis ke instansi",
    deskripsi:
      "Kirim surat keberatan yang menjelaskan keputusan apa yang diprotes, alasan, dan dasar hukumnya.",
    pihakPenanganan: "Instansi terkait",
    estimasiWaktu: "Minggu ke-1 s.d. ke-2",
    dokumenDibutuhkan: ["Surat keberatan", "Salinan keputusan", "Bukti pendukung"],
  },
  {
    level: 2,
    judul: "Banding administrasi ke atasan pejabat",
    deskripsi:
      "Kalau keberatan tidak dijawab atau ditolak, naik ke atasan pejabat yang mengeluarkan keputusan.",
    pihakPenanganan: "Atasan pejabat",
    estimasiWaktu: "Minggu ke-2 s.d. ke-6",
  },
  {
    level: 3,
    judul: "Pengaduan ke Ombudsman RI",
    deskripsi:
      "Ombudsman menangani maladministrasi pemerintah. Pengaduan bisa online lewat ombudsman.go.id.",
    pihakPenanganan: "Ombudsman RI",
    estimasiWaktu: "Bulan ke-1 s.d. ke-3",
  },
  {
    level: 4,
    judul: "Gugatan ke PTUN",
    deskripsi:
      "Pengadilan Tata Usaha Negara memeriksa keputusan pejabat yang merugikan warga. Ada tenggat 90 hari sejak keputusan diterima.",
    pihakPenanganan: "Pengadilan Tata Usaha Negara",
    estimasiWaktu: "Bulan ke-3 s.d. ke-9",
  },
];

const FALLBACK_CAMPURAN: LangkahDinamis[] = [
  {
    level: 1,
    judul: "Pisahkan unsur pidana dan perdata",
    deskripsi:
      "Catat dua daftar: perbuatan yang bersifat pidana (kekerasan, penipuan, pencurian) dan perselisihan sipil (utang, kontrak, hak atas aset).",
    pihakPenanganan: "Mandiri",
    estimasiWaktu: "Hari ke-1",
  },
  {
    level: 2,
    judul: "Jalur pidana — Laporan Polisi",
    deskripsi:
      "Bawa bukti sisi pidana ke Polsek/Polres. Laporan pidana jalan terlebih dulu karena ada risiko kerugian berulang.",
    pihakPenanganan: "Kepolisian",
    estimasiWaktu: "Hari ke-1 s.d. ke-3",
  },
  {
    level: 3,
    judul: "Jalur perdata — Musyawarah atau somasi",
    deskripsi:
      "Untuk sisi perdata (utang, kontrak, ganti rugi), tempuh musyawarah dulu, lalu somasi tertulis jika gagal.",
    pihakPenanganan: "Mandiri / Kuasa Hukum",
    estimasiWaktu: "Minggu ke-1 s.d. ke-4",
  },
  {
    level: 4,
    judul: "Pendampingan menyeluruh",
    deskripsi:
      "Kasus campuran rawan terbentur di salah satu jalur. LBH membantu memastikan kedua jalur jalan paralel.",
    pihakPenanganan: "LBH",
    estimasiWaktu: "Bulan ke-1 s.d. ke-3",
  },
];

const FALLBACK_GENERIK: LangkahDinamis[] = [
  {
    level: 1,
    judul: "Kumpulkan bukti dan catat kronologi",
    deskripsi:
      "Simpan semua dokumen, chat, dan foto yang relevan. Tulis urutan kejadian dengan tanggal dan jam.",
    pihakPenanganan: "Mandiri",
    estimasiWaktu: "Hari ke-1 s.d. ke-3",
  },
  {
    level: 2,
    judul: "Konsultasi gratis ke Posbakum atau LBH",
    deskripsi:
      "Posbakum di setiap Pengadilan Negeri memberi konsultasi hukum gratis. LBH juga menerima konsultasi awal tanpa biaya.",
    pihakPenanganan: "Posbakum PN / LBH",
    estimasiWaktu: "Minggu ke-1",
  },
  {
    level: 3,
    judul: "Ikuti arahan konsultan hukum",
    deskripsi:
      "Tergantung jenis masalahmu, konsultan akan mengarahkan ke jalur pidana (Polisi), perdata (Pengadilan), atau administrasi (Ombudsman/PTUN).",
    pihakPenanganan: "Konsultan hukum",
    estimasiWaktu: "Bulan ke-1+",
  },
];

function fallbackLangkahUntukSifat(sifat: SifatMasalah): LangkahDinamis[] {
  switch (sifat) {
    case "pidana":
      return FALLBACK_PIDANA;
    case "perdata":
      return FALLBACK_PERDATA;
    case "administrasi":
      return FALLBACK_ADMINISTRASI;
    case "campuran":
      return FALLBACK_CAMPURAN;
    case "tidak-teridentifikasi":
    default:
      return FALLBACK_GENERIK;
  }
}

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
): { scores: Record<KasusSlug, number>; baseScores: Record<KasusSlug, number> } {
  const scores: Record<KasusSlug, number> = {
    "kos-gusur": 0,
    "phk-sepihak": 0,
    "order-online": 0,
    "hutang-teman": 0,
    "kerja-tak-dibayar": 0,
  };
  const baseScores: Record<KasusSlug, number> = {
    "kos-gusur": 0,
    "phk-sepihak": 0,
    "order-online": 0,
    "hutang-teman": 0,
    "kerja-tak-dibayar": 0,
  };
  for (const rule of BASE_RULES) {
    for (const kw of rule.keywords) {
      if (containsWord(lower, kw)) {
        scores[rule.slug] += 2;
        baseScores[rule.slug] += 2;
      }
    }
    const boostWords = personaBoost.get(rule.slug) ?? [];
    for (const kw of boostWords) {
      if (containsWord(lower, kw)) scores[rule.slug] += 1;
    }
  }
  return { scores, baseScores };
}

export async function fallbackDiagnose(
  ceritaRaw: string,
  jawabanKlarifikasi?: Record<string, string>
): Promise<DiagnoseResponse> {
  const cerita = ceritaRaw.trim();
  const lower = tokenizeCerita(cerita);
  const personaBoost = await getPersonaKeywords();
  const { scores, baseScores } = scoreCerita(lower, personaBoost);

  let bestSlug: KasusSlug | null = null;
  let maxScore = 0;
  for (const slug of Object.keys(scores) as KasusSlug[]) {
    if (scores[slug] > maxScore) {
      maxScore = scores[slug];
      bestSlug = slug;
    }
  }

  // Cek sifat masalah lebih dulu. Kalau sifat non-generik terdeteksi DAN tidak
  // ada BASE rule (bukan persona-boost) yang kena, paksa kategori "lain" supaya
  // cerita seperti KDRT "semalam saya dilempar piring" tidak salah masuk ke
  // kos-gusur hanya karena kata "semalam" ada di persona Bayu.
  const sifatAwal = deteksiSifatMasalah(lower);
  const adaBaseHit = Object.values(baseScores).some((s) => s > 0);
  if (sifatAwal !== "tidak-teridentifikasi" && !adaBaseHit) {
    const langkah = fallbackLangkahUntukSifat(sifatAwal);
    const langkah1 = langkah[0];
    return {
      kategori: "lain",
      confidence: 0.6,
      ringkasan: `Cerita ini masuk ranah ${sifatAwal === "campuran" ? "pidana sekaligus perdata" : sifatAwal} dan di luar 5 cakupan Rangka Hak, tapi tetap ada jalur birokrasi yang bisa ditempuh.`,
      klarifikasi: [],
      pesanLuarCakupan: `Langkah pertama: ${langkah1.deskripsi.replace(/\.$/, "")} (${langkah1.pihakPenanganan}).`,
      sifatMasalah: sifatAwal,
      langkahDinamis: langkah,
    };
  }

  if (!bestSlug || maxScore === 0) {
    const sifat = sifatAwal;
    const langkah = fallbackLangkahUntukSifat(sifat);
    const langkah1 = langkah[0];
    return {
      kategori: "lain",
      confidence: 0.35,
      ringkasan:
        "Cerita yang kamu sampaikan belum cocok dengan 5 cakupan kasus Rangka Hak, tapi tetap ada jalur birokrasi yang bisa ditempuh berdasarkan sifat masalahnya.",
      klarifikasi: [],
      pesanLuarCakupan: `Langkah pertama: ${langkah1.deskripsi.replace(/\.$/, "")} (${langkah1.pihakPenanganan}).`,
      sifatMasalah: sifat,
      langkahDinamis: langkah,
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
      sifatMasalah: "tidak-teridentifikasi",
      langkahDinamis: FALLBACK_GENERIK,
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

/**
 * Dipakai `app/api/diagnose/route.ts` sebagai jaring pengaman: kalau LLM balik
 * dengan `kategori === "lain"` tapi tidak mengisi `langkahDinamis`, route
 * melengkapinya dengan hasil deteksi kata kunci di sini. Tidak dipakai untuk
 * 5 slug utama.
 */
export function lengkapiLangkahUntukLain(
  cerita: string,
  sifatDariLlm?: SifatMasalah
): { sifatMasalah: SifatMasalah; langkahDinamis: LangkahDinamis[] } {
  const sifat = sifatDariLlm ?? deteksiSifatMasalah(cerita.toLowerCase());
  return {
    sifatMasalah: sifat,
    langkahDinamis: fallbackLangkahUntukSifat(sifat),
  };
}
