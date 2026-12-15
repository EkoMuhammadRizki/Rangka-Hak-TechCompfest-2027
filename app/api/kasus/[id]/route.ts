import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { ALLOWED_KASUS_SLUGS, readKasus } from "@/lib/data-fs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const slug = params.id;

  if (!ALLOWED_KASUS_SLUGS.includes(slug as (typeof ALLOWED_KASUS_SLUGS)[number])) {
    return NextResponse.json(
      {
        error: "Kasus tidak ditemukan.",
        pesan:
          "Slug kasus harus salah satu dari: kos-gusur, phk-sepihak, order-online, hutang-teman, kerja-tak-dibayar.",
      },
      { status: 404 }
    );
  }

  try {
    const kasus = await readKasus(slug);
    if (!kasus) {
      return NextResponse.json(
        { error: "Kasus tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json(kasus, {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=1800",
      },
    });
  } catch (err) {
    const pesanAman =
      err instanceof ZodError
        ? "Data kasus di server tidak lolos validasi skema."
        : "Data kasus di server tidak dapat dibaca.";
    return NextResponse.json(
      { error: "Kesalahan internal.", pesan: pesanAman },
      { status: 500 }
    );
  }
}
