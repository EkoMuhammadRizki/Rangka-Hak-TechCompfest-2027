export type KasusSlug =
  | "kos-gusur"
  | "phk-sepihak"
  | "order-online"
  | "hutang-teman"
  | "kerja-tak-dibayar";

export type SuratSlug =
  | "somasi"
  | "teguran"
  | "pengaduan"
  | "kuasa"
  | "mediasi";

export type NodeType =
  | "start"
  | "aksi"
  | "surat"
  | "keputusan"
  | "hasil"
  | "end";

export interface DasarHukumItem {
  uu: string;
  pasal: string;
  inti: string;
}

export interface PertanyaanKlarifikasi {
  id: string;
  pertanyaan: string;
  opsi: string[];
}

export interface NodeDeliverable {
  type: "surat";
  suratId: SuratSlug;
  labelTombol?: string;
}

export interface PetaHakNodeData {
  id: string;
  label: string;
  type: NodeType;
  ringkas?: string;
  alasan?: string;
  dasarHukum?: DasarHukumItem[];
  dokumenDibutuhkan?: string[];
  estimasiTahap?: string;
  deliverable?: NodeDeliverable | null;
  next: string[];
}

export interface TahapTimeline {
  periode: string;
  judul: string;
  keterangan: string;
}

export interface SimulatorHasilData {
  totalPreseden: number;
  menang: number;
  kalah: number;
  mediasiBerhasil: number;
  estimasiWaktu: string;
  catatan: string;
}

export interface KasusDetail {
  id: KasusSlug;
  nama: string;
  kategoriLabel: string;
  contohSingkat: string;
  ringkasanDefault: string;
  dasarHukumUtama: DasarHukumItem[];
  klarifikasi: PertanyaanKlarifikasi[];
  nodes: PetaHakNodeData[];
  timeline: TahapTimeline[];
  simulatorHasil: SimulatorHasilData;
}

export interface SuratFieldConfig {
  id: string;
  label: string;
  type: "text" | "textarea" | "date";
  placeholder: string;
  required: boolean;
}

export interface SuratTemplateConfig {
  id: SuratSlug;
  nama: string;
  perihalResmi: string;
  deskripsi: string;
  tujuanInstansi: string;
  fieldsRequired: SuratFieldConfig[];
  pembuka: string;
  dasarPernyataan: string;
  penutup: string;
}

export interface DiagnoseRequestPayload {
  cerita: string;
  jawabanKlarifikasi?: Record<string, string>;
}

/**
 * Asal jawaban yang ditampilkan ke pengguna, supaya kami jujur soal apa yang
 * membaca ceritanya. Ditampilkan di `/mulai` dan `/kasus/[id]`.
 *
 * `nama` diisi server dengan id model yang benar-benar dipakai (misal
 * "gemini-flash-latest"), bukan nilai yang ditebak UI.
 */
export interface MesinDiagnosa {
  jenis: "model-ai" | "kata-kunci" | "tidak-diketahui";
  nama?: string;
}

/**
 * Sifat masalah hukum. Dipakai ketika `kategori === "lain"` untuk mengarahkan
 * user ke jalur birokrasi yang tepat (Polisi vs Pengadilan Agama vs Ombudsman
 * vs BPN vs P2TP2A), bukan generik "hubungi LBH".
 */
export type SifatMasalah =
  | "pidana"
  | "perdata"
  | "campuran"
  | "administrasi"
  | "tidak-teridentifikasi";

/** Satu langkah berjenjang dalam `langkahDinamis` (lihat `/mulai`). */
export interface LangkahDinamis {
  /** 1 = paling dasar; angka naik = birokrasi makin tinggi. */
  level: number;
  judul: string;
  deskripsi: string;
  /** Instansi/pihak spesifik: "Polsek/Polres", "BPN", "Ombudsman", bukan generik. */
  pihakPenanganan: string;
  estimasiWaktu: string;
  dokumenDibutuhkan?: string[];
}

export interface DiagnoseResponsePayload {
  kategori: KasusSlug | "lain";
  confidence: number;
  ringkasan: string;
  klarifikasi: PertanyaanKlarifikasi[];
  pesanLuarCakupan?: string;
  /** Wajib diisi server. Kalau endpoint belum ada, UI mengisinya "kata-kunci". */
  mesin: MesinDiagnosa;
  /** Aktif ketika `kategori === "lain"`. */
  sifatMasalah?: SifatMasalah;
  /** Aktif ketika `kategori === "lain"`. UI render sebagai timeline. */
  langkahDinamis?: LangkahDinamis[];
}

export interface RangkaHakSession {
  kasusId: KasusSlug;
  ceritaAsli: string;
  ringkasan: string;
  confidence: number;
  jawabanKlarifikasi: Record<string, string>;
  updatedAt: string;
  mesin?: MesinDiagnosa;
}

export interface SituasiDarurat {
  id: "ditangkap-polisi" | "kecelakaan-jalan" | "kehilangan-dokumen";
  judul: string;
  subjudul: string;
  batasWaktuBaca: string;
  langkahCepat: Array<{
    judul: string;
    detail: string;
  }>;
  hakHukumSingkat: string;
  kontakDarurat: Array<{
    nama: string;
    nomor: string;
    keterangan: string;
  }>;
}
