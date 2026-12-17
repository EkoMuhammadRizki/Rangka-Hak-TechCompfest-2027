import { NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  diagnoseApiResponseSchema,
  diagnoseRequestSchema,
} from "@/lib/schema";
import { AIFallbackError, diagnose } from "@/lib/ai";
import { fallbackDiagnose } from "@/lib/rag";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

  // Layer 1 + 2: Gemini call (ai.diagnose does prompt + retry 1x internally).
  try {
    const { hasil, model } = await diagnose({ cerita, jawabanKlarifikasi });
    const validated = diagnoseApiResponseSchema.parse({
      ...hasil,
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
