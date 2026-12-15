import { NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  ALLOWED_SURAT_SLUGS,
  readKasus,
  readSurat,
} from "@/lib/data-fs";
import { suratGenerateRequestSchema } from "@/lib/schema";
import { buildSuratPdf } from "@/lib/pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: { suratId: string } }
) {
  const suratParam = params.suratId;
  if (
    !ALLOWED_SURAT_SLUGS.includes(
      suratParam as (typeof ALLOWED_SURAT_SLUGS)[number]
    )
  ) {
    return NextResponse.json(
      { error: "Template surat tidak dikenal." },
      { status: 404 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Body bukan JSON yang valid." },
      { status: 400 }
    );
  }

  const parsed = suratGenerateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Permintaan tidak valid.",
        pesan:
          "Kirim objek { kasusId, suratId, fields } sesuai daftar slug yang diizinkan.",
      },
      { status: 400 }
    );
  }

  const { kasusId, suratId, fields } = parsed.data;

  if (suratId !== suratParam) {
    return NextResponse.json(
      { error: "suratId pada body tidak cocok dengan URL." },
      { status: 400 }
    );
  }

  try {
    const [kasus, template] = await Promise.all([
      readKasus(kasusId),
      readSurat(suratId),
    ]);
    if (!kasus || !template) {
      return NextResponse.json(
        { error: "Data kasus atau template tidak tersedia." },
        { status: 404 }
      );
    }

    const pdfBuffer = await buildSuratPdf({
      kasus,
      template,
      fields,
      tanggalSurat: new Date(),
    });

    const tanggalFile = new Date().toISOString().slice(0, 10);
    const filename = `surat-${suratId}-${kasusId}-${tanggalFile}.pdf`;

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const aman =
      err instanceof ZodError
        ? "Data surat/kasus di server tidak lolos validasi."
        : "Gagal merender PDF.";
    return NextResponse.json(
      { error: "Kesalahan internal.", pesan: aman },
      { status: 500 }
    );
  }
}
