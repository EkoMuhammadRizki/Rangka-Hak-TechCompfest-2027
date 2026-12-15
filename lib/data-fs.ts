import { promises as fs } from "node:fs";
import path from "node:path";
import type { z } from "zod";
import {
  kasusDetailSchema,
  type KasusDetailData,
  samplePersonasFileSchema,
  suratTemplateConfigSchema,
  type PersonaContohData,
  type SuratTemplateData,
  kasusSlugEnum,
  suratSlugEnum,
} from "@/lib/schema";

const DATA_ROOT = path.join(process.cwd(), "data");

async function readJsonValidated<T>(
  absPath: string,
  schema: z.ZodType<T>
): Promise<T> {
  const raw = await fs.readFile(absPath, "utf8");
  const parsed: unknown = JSON.parse(raw);
  return schema.parse(parsed);
}

export const ALLOWED_KASUS_SLUGS = kasusSlugEnum.options;
export const ALLOWED_SURAT_SLUGS = suratSlugEnum.options;

export async function readKasus(slug: string): Promise<KasusDetailData | null> {
  const parsed = kasusSlugEnum.safeParse(slug);
  if (!parsed.success) return null;
  const file = path.join(DATA_ROOT, "kasus", `${parsed.data}.json`);
  return readJsonValidated(file, kasusDetailSchema);
}

export async function readSurat(
  slug: string
): Promise<SuratTemplateData | null> {
  const parsed = suratSlugEnum.safeParse(slug);
  if (!parsed.success) return null;
  const file = path.join(DATA_ROOT, "surat", `${parsed.data}.json`);
  return readJsonValidated(file, suratTemplateConfigSchema);
}

export async function readSamplePersonas(): Promise<PersonaContohData[]> {
  const file = path.join(DATA_ROOT, "sample-personas.json");
  return readJsonValidated(file, samplePersonasFileSchema);
}
