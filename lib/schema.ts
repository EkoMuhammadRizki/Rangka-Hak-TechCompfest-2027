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

export const diagnoseResponseSchema = z.object({
  kategori: kategoriKasusEnum,
  confidence: z.number().min(0).max(1),
  ringkasan: z.string().min(1),
  klarifikasi: z.array(pertanyaanKlarifikasiSchema),
  pesanLuarCakupan: z.string().optional(),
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

export type KasusDetailData = z.infer<typeof kasusDetailSchema>;
export type SuratTemplateData = z.infer<typeof suratTemplateConfigSchema>;
export type DiagnoseRequest = z.infer<typeof diagnoseRequestSchema>;
export type DiagnoseResponse = z.infer<typeof diagnoseResponseSchema>;
export type SuratGenerateRequest = z.infer<typeof suratGenerateRequestSchema>;
export type PersonaContohData = z.infer<typeof personaContohSchema>;
