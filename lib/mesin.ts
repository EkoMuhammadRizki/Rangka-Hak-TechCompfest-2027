import type { MesinDiagnosa } from "@/lib/types";

interface KeteranganMesin {
  /** Nama pendek yang muncul di layar. */
  label: string;
  /** Satu kalimat penjelas di bawah label. */
  penjelasan: string;
}

export function keteranganMesin(mesin: MesinDiagnosa): KeteranganMesin {
  if (mesin.jenis === "model-ai") {
    return {
      label: mesin.nama ?? "Model AI",
      penjelasan:
        "Model ini hanya menebak kategori masalah dan merangkum ceritamu. Langkah, pasal, dan isi surat diambil dari data yang dikurasi tim, bukan karangan model.",
    };
  }

  if (mesin.jenis === "kata-kunci") {
    return {
      label: "Pencocokan kata kunci",
      penjelasan:
        "Tidak ada model AI yang dipakai. Ceritamu dicocokkan dengan daftar kata kunci yang ditulis tim.",
    };
  }

  return {
    label: "Sumber tidak tercatat",
    penjelasan:
      "Jawaban datang tanpa keterangan apa yang membacanya. Perlakukan hasil ini dengan hati-hati.",
  };
}

/** Menjaga nilai dari server tetap berbentuk yang dikenal UI. */
export function bacaMesin(nilai: unknown): MesinDiagnosa | null {
  if (typeof nilai !== "object" || nilai === null || !("jenis" in nilai)) {
    return null;
  }
  const { jenis, nama } = nilai as { jenis: unknown; nama?: unknown };
  if (
    jenis !== "model-ai" &&
    jenis !== "kata-kunci" &&
    jenis !== "tidak-diketahui"
  ) {
    return null;
  }
  return {
    jenis,
    nama: typeof nama === "string" && nama.length > 0 ? nama : undefined,
  };
}
