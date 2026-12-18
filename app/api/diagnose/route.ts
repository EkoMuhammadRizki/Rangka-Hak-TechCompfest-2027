import { NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  diagnoseApiResponseSchema,
  diagnoseRequestSchema,
  type DiagnoseResponse,
} from "@/lib/schema";
import { AIFallbackError, diagnose } from "@/lib/ai";
import { fallbackDiagnose, lengkapiLangkahUntukLain } from "@/lib/rag";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Memastikan jawaban kategori="lain" selalu punya sifatMasalah + langkahDinamis.
 * LLM diminta mengisinya di SYSTEM_INSTRUCTION, tapi model kadang lupa; kalau
 * langkahDinamis kosong atau tidak ada, lengkapi dengan hasil deteksi kata
 * kunci di lib/rag.ts supaya UI /mulai tidak pernah tampil tanpa panduan.
 */
function lengkapiJikaKategoriLain(
  hasil: DiagnoseResponse,
  cerita: string
): DiagnoseResponse {
  if (hasil.kategori !== "lain") return hasil;
  const sudahAda =
    Array.isArray(hasil.langkahDinamis) && hasil.langkahDinamis.length > 0;
  if (sudahAda && hasil.sifatMasalah) return hasil;
  const lengkap = lengkapiLangkahUntukLain(cerita, hasil.sifatMasalah);
  const langkah1 = lengkap.langkahDinamis[0];
  return {
    ...hasil,
    sifatMasalah: lengkap.sifatMasalah,
    langkahDinamis: sudahAda ? hasil.langkahDinamis : lengkap.langkahDinamis,
    pesanLuarCakupan:
      hasil.pesanLuarCakupan ??
      `Langkah pertama: ${langkah1.deskripsi.replace(/\.$/, "")} (${langkah1.pihakPenanganan}).`,
  };
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Body bukan JSON yang valid." },
      { status: 400 }
    );
  }

  const parsed = diagnoseRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Permintaan tidak valid.",
        pesan: "Cerita wajib diisi 10 sampai 1500 karakter.",
      },
      { status: 400 }
    );
  }

  const { cerita, jawabanKlarifikasi } = parsed.data;

  // Layer 1 + 2: Groq lalu Gemini (ai.diagnose menanganinya internal).
  try {
    const { hasil, model } = await diagnose({ cerita, jawabanKlarifikasi });
    const dilengkapi = lengkapiJikaKategoriLain(hasil, cerita);
    const validated = diagnoseApiResponseSchema.parse({
      ...dilengkapi,
      // Nama model diambil dari penyedia yang benar-benar menjawab, supaya
      // label di layar tetap jujur saat Groq gagal dan Gemini yang menolong.
      mesin: { jenis: "model-ai", nama: model },
    });
    return NextResponse.json(validated, { status: 200 });
  } catch (err) {
    if (!(err instanceof AIFallbackError)) {
      if (err instanceof ZodError) {
        // Shape mismatch escaped lib/ai.ts guards — degrade to fallback.
      } else {
        // Unknown error path; still degrade gracefully instead of 500.
      }
    }
  }

  // Layer 3: deterministic keyword-match fallback, so demo always runs.
  try {
    const fallback = await fallbackDiagnose(cerita, jawabanKlarifikasi);
    const validated = diagnoseApiResponseSchema.parse({
      ...fallback,
      mesin: { jenis: "kata-kunci" },
    });
    return NextResponse.json(validated, {
      status: 200,
      headers: { "X-Diagnose-Source": "fallback" },
    });
  } catch {
    return NextResponse.json(
      {
        error: "Layanan tidak tersedia sementara.",
        pesan: "Silakan coba lagi beberapa saat.",
      },
      { status: 503 }
    );
  }
}
