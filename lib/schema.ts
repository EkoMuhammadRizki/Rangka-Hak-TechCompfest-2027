import { z } from "zod";

export const kasusSlugEnum = z.enum([
  "kos-gusur",
  "phk-sepihak",
  "order-online",
  "hutang-teman",
  "kerja-tak-dibayar",
]);

export const kategoriKasusEnum = z.enum([
  "kos-gusur",
  "phk-sepihak",
  "order-online",
  "hutang-teman",
  "kerja-tak-dibayar",
  "lain",
]);

export const suratSlugEnum = z.enum([
  "somasi",
  "teguran",
  "pengaduan",
  "kuasa",
  "mediasi",
]);

export const nodeTypeEnum = z.enum([
  "start",
  "aksi",
  "surat",
  "keputusan",
  "hasil",
  "end",
]);

export const dasarHukumItemSchema = z.object({
  uu: z.string().min(1),
  pasal: z.string().min(1),
  inti: z.string().min(1),
});

export const pertanyaanKlarifikasiSchema = z.object({
  id: z.string().min(1),
  pertanyaan: z.string().min(1),
  opsi: z.array(z.string().min(1)).min(2),
});

export const nodeDeliverableSchema = z.object({
  type: z.literal("surat"),
  suratId: suratSlugEnum,
  labelTombol: z.string().optional(),
});

export const petaHakNodeDataSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  type: nodeTypeEnum,
  ringkas: z.string().optional(),
  alasan: z.string().optional(),
  dasarHukum: z.array(dasarHukumItemSchema).optional(),
  dokumenDibutuhkan: z.array(z.string()).optional(),
  estimasiTahap: z.string().optional(),
  deliverable: nodeDeliverableSchema.nullable().optional(),
  next: z.array(z.string()),
});

export const tahapTimelineSchema = z.object({
  periode: z.string().min(1),
  judul: z.string().min(1),
  keterangan: z.string().min(1),
});

export const simulatorHasilDataSchema = z.object({
  totalPreseden: z.number().int().nonnegative(),
  menang: z.number().int().nonnegative(),
  kalah: z.number().int().nonnegative(),
  mediasiBerhasil: z.number().int().nonnegative(),
  estimasiWaktu: z.string().min(1),
  catatan: z.string().min(1),
});

export const tanggalIsoSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal wajib YYYY-MM-DD");

export const sumberHukumItemSchema = z.object({
  uu: z.string().min(1),
  url: z.string().url(),
});

export const kasusDetailSchema = z
  .object({
    id: kasusSlugEnum,
    nama: z.string().min(1),
    kategoriLabel: z.string().min(1),
    contohSingkat: z.string().min(1),
    ringkasanDefault: z.string().min(1),
    dasarHukumUtama: z.array(dasarHukumItemSchema).min(1),
    klarifikasi: z.array(pertanyaanKlarifikasiSchema),
    nodes: z.array(petaHakNodeDataSchema).min(1),
    timeline: z.array(tahapTimelineSchema),
    simulatorHasil: simulatorHasilDataSchema,
    sumberHukum: z.array(sumberHukumItemSchema).optional(),
    terakhirDitinjau: tanggalIsoSchema.optional(),
    ditinjauOleh: z.string().min(1).optional(),
    _bootstrapByPIC2: z.boolean().optional(),
  })
  .superRefine((kasus, ctx) => {
    const ids = new Set(kasus.nodes.map((n) => n.id));
    kasus.nodes.forEach((node, idx) => {
      node.next.forEach((target) => {
        if (!ids.has(target)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["nodes", idx, "next"],
            message: `Node "${node.id}" merujuk next "${target}" yang tidak ada`,
          });
        }
      });
    });
  });

export const suratFieldConfigSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  type: z.enum(["text", "textarea", "date"]),
  placeholder: z.string(),
  required: z.boolean(),
});

export const suratTemplateConfigSchema = z.object({
  id: suratSlugEnum,
  nama: z.string().min(1),
  perihalResmi: z.string().min(1),
  deskripsi: z.string().min(1),
  tujuanInstansi: z.string().min(1),
  fieldsRequired: z.array(suratFieldConfigSchema).min(1),
  pembuka: z.string().min(1),
  dasarPernyataan: z.string().min(1),
  penutup: z.string().min(1),
});

export const diagnoseRequestSchema = z.object({
  cerita: z.string().min(10).max(1500),
  jawabanKlarifikasi: z.record(z.string(), z.string()).optional(),
});

/**
 * Sifat masalah hukum. Dipakai ketika `kategori === "lain"` untuk mengarahkan
 * user ke jalur birokrasi yang tepat (Polisi vs Pengadilan Agama vs Ombudsman
 * vs BPN vs P2TP2A), bukan generik "hubungi LBH".
 */
export const sifatMasalahEnum = z.enum([
  "pidana",
  "perdata",
  "campuran",
  "administrasi",
  "tidak-teridentifikasi",
]);

/**
 * Satu langkah berjenjang dalam `langkahDinamis`. `level` adalah urutan
 * eskalasi (1 = paling dasar, angka naik = birokrasi makin tinggi). AI atau
 * fallback wajib menyebut `pihakPenanganan` secara spesifik (Polsek/Polres,
 * Disnaker, BPSK, Kelurahan, Ombudsman, Pengadilan Negeri), bukan "pihak
 * berwenang" yang generik.
 */
export const langkahDinamisSchema = z.object({
  level: z.number().int().positive(),
  judul: z.string().min(1),
  deskripsi: z.string().min(1),
  pihakPenanganan: z.string().min(1),
  estimasiWaktu: z.string().min(1),
  dokumenDibutuhkan: z.array(z.string().min(1)).optional(),
});

export const diagnoseResponseSchema = z.object({
  kategori: kategoriKasusEnum,
  confidence: z.number().min(0).max(1),
  ringkasan: z.string().min(1),
  klarifikasi: z.array(pertanyaanKlarifikasiSchema),
  pesanLuarCakupan: z.string().optional(),
  // Dua field berikut aktif ketika kategori = "lain" — dipakai UI
  // `/mulai` untuk merender PanduanBerjenjang, bukan teks statis "hubungi
  // LBH". Optional supaya 5 slug utama tidak dipaksa mengisinya.
  sifatMasalah: sifatMasalahEnum.optional(),
  langkahDinamis: z.array(langkahDinamisSchema).optional(),
});

/**
 * Dilampirkan route, bukan dihasilkan model, supaya UI bisa menyebut apa yang
 * sebenarnya membaca cerita pengguna.
 */
export const mesinDiagnosaSchema = z.object({
  jenis: z.enum(["model-ai", "kata-kunci", "tidak-diketahui"]),
  nama: z.string().min(1).optional(),
});

/** Bentuk yang dikirim ke browser: hasil diagnosa plus asal jawabannya. */
export const diagnoseApiResponseSchema = diagnoseResponseSchema.extend({
  mesin: mesinDiagnosaSchema,
});

export const suratGenerateRequestSchema = z.object({
  kasusId: kasusSlugEnum,
  suratId: suratSlugEnum,
  fields: z.record(z.string(), z.string()),
});

export const personaContohSchema = z.object({
  id: z.string().min(1),
  labelSingkat: z.string().min(1),
  peran: z.string().min(1),
  kasusId: kasusSlugEnum,
  cerita: z.string().min(10),
});

export const samplePersonasFileSchema = z.array(personaContohSchema).min(1);

// ---------------------------------------------------------------------------
// data/darurat.json — 3 situasi Mode Darurat (AGENTS.md 2.2)
// ---------------------------------------------------------------------------

export const situasiDaruratIdEnum = z.enum([
  "ditangkap-polisi",
  "kecelakaan-jalan",
  "kehilangan-dokumen",
]);

export const situasiDaruratSchema = z.object({
  id: situasiDaruratIdEnum,
  judul: z.string().min(1),
  subjudul: z.string().min(1),
  batasWaktuBaca: z.string().min(1),
  langkahCepat: z
    .array(z.object({ judul: z.string().min(1), detail: z.string().min(1) }))
    .min(3)
    .max(7),
  hakHukumSingkat: z.string().min(1),
  kontakDarurat: z
    .array(
      z.object({
        nama: z.string().min(1),
        // Nomor dipakai langsung di tautan tel:, jadi hanya angka dan "+" di depan.
        nomor: z.string().regex(/^\+?\d{3,15}$/, "Nomor hanya angka, boleh diawali +"),
        keterangan: z.string().min(1),
      })
    )
    .min(1),
});

export const daruratFileSchema = z
  .object({
    terakhirDitinjau: tanggalIsoSchema,
    ditinjauOleh: z.string().min(1),
    sumberHukum: z.array(sumberHukumItemSchema).min(1),
    situasi: z.array(situasiDaruratSchema).length(3),
  })
  .superRefine((file, ctx) => {
    const ids = new Set(file.situasi.map((s) => s.id));
    if (ids.size !== file.situasi.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["situasi"],
        message: "Setiap situasi darurat wajib muncul tepat satu kali",
      });
    }
  });

// ---------------------------------------------------------------------------
// data/preseden-sipp.json — sampel putusan kurasi manual (PRD 7.4)
// Setiap entri wajib menunjuk putusan asli di direktori putusan MA atau SIPP,
// supaya angka Simulator Hasil bisa ditelusuri ulang oleh juri.
// ---------------------------------------------------------------------------

export const hasilPresedenEnum = z.enum([
  "dikabulkan",
  "dikabulkan-sebagian",
  "ditolak",
  "tidak-dapat-diterima",
  "damai",
]);

export const presedenItemSchema = z.object({
  nomorPerkara: z
    .string()
    .regex(
      /^\d+\/Pdt\.(G\.S|G|Sus-PHI|Sus-BPSK)\/\d{4}\/PN[. ]+[A-Za-z][A-Za-z. ]*$/,
      "Contoh format: 12/Pdt.G.S/2023/PN Smg"
    ),
  pengadilan: z.string().min(1),
  tahun: z.number().int().min(2015).max(2030),
  kasusId: kasusSlugEnum,
  jenisPerkara: z.string().min(1),
  /** Kedudukan pihak warga (penyewa, konsumen, pekerja, pemberi pinjaman) dalam perkara. */
  posisiWarga: z.enum(["penggugat", "tergugat"]),
  hasil: hasilPresedenEnum,
  durasiHari: z.number().int().positive(),
  urlSumber: z
    .string()
    .url()
    // Direktori putusan MA atau SIPP resmi pengadilan negeri (sipp.pn-<kota>.go.id).
    .refine((u) => /^https:\/\/([a-z0-9-]+\.)*(mahkamahagung\.go\.id|pn-[a-z0-9-]+\.go\.id)\//.test(u), {
      message: "urlSumber wajib dari mahkamahagung.go.id atau SIPP pengadilan negeri (pn-<kota>.go.id)",
    }),
  ringkasan: z.string().min(1).max(300),
  dikurasiOleh: z.string().min(1),
  tanggalKurasi: tanggalIsoSchema,
});

export const presedenFileSchema = z
  .object({
    catatan: z.string().min(1),
    minimalPerKasus: z.number().int().positive(),
    preseden: z.array(presedenItemSchema),
  })
  .superRefine((file, ctx) => {
    const seen = new Set<string>();
    file.preseden.forEach((p, idx) => {
      if (seen.has(p.nomorPerkara)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preseden", idx, "nomorPerkara"],
          message: `Nomor perkara "${p.nomorPerkara}" tercatat dua kali`,
        });
      }
      seen.add(p.nomorPerkara);
    });
  });

export type KasusDetailData = z.infer<typeof kasusDetailSchema>;
export type SuratTemplateData = z.infer<typeof suratTemplateConfigSchema>;
export type DiagnoseRequest = z.infer<typeof diagnoseRequestSchema>;
export type DiagnoseResponse = z.infer<typeof diagnoseResponseSchema>;
export type DiagnoseApiResponse = z.infer<typeof diagnoseApiResponseSchema>;
export type SuratGenerateRequest = z.infer<typeof suratGenerateRequestSchema>;
export type PersonaContohData = z.infer<typeof personaContohSchema>;
export type DaruratFileData = z.infer<typeof daruratFileSchema>;
export type PresedenItemData = z.infer<typeof presedenItemSchema>;
export type PresedenFileData = z.infer<typeof presedenFileSchema>;
