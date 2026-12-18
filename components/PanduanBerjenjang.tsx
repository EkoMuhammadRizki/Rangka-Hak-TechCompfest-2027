import Link from "next/link";
import { ArrowRight, Clock, FileText, Users } from "lucide-react";
import type { LangkahDinamis, SifatMasalah } from "@/lib/types";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/Button";

interface PanduanBerjenjangProps {
  langkah: LangkahDinamis[];
  sifat?: SifatMasalah;
  pesanLuarCakupan?: string;
  className?: string;
}

const JUDUL_PER_SIFAT: Record<SifatMasalah, string> = {
  pidana: "Jalur pidana: dari bukti sampai pengadilan",
  perdata: "Jalur perdata: dari musyawarah sampai gugatan",
  campuran: "Dua jalur paralel: pidana dan perdata",
  administrasi: "Jalur administrasi: keberatan sampai PTUN",
  "tidak-teridentifikasi": "Panduan langkah umum",
};

const SUBJUDUL_PER_SIFAT: Record<SifatMasalah, string> = {
  pidana:
    "Masalahmu bersifat pidana. Mulai dari mengumpulkan bukti, lalu laporan polisi, pantau penyidikan, dan pendampingan jika terhambat.",
  perdata:
    "Masalahmu bersifat perdata. Tempuh dulu musyawarah atau mediasi, baru gugatan ke pengadilan sebagai jalan terakhir.",
  campuran:
    "Ceritamu mengandung unsur pidana DAN perdata. Keduanya bisa dijalankan paralel, didampingi LBH supaya tidak terbentur.",
  administrasi:
    "Masalahmu menyangkut keputusan pemerintah atau izin. Jalur baku: keberatan ke instansi, Ombudsman, lalu PTUN.",
  "tidak-teridentifikasi":
    "Sifat masalahmu belum jelas. Mulai dari langkah dasar lalu konsultasi gratis di Posbakum atau LBH untuk arahan selanjutnya.",
};

export function PanduanBerjenjang({
  langkah,
  sifat,
  pesanLuarCakupan,
  className,
}: PanduanBerjenjangProps) {
  const sifatAman: SifatMasalah = sifat ?? "tidak-teridentifikasi";

  return (
    <div className={cn("space-y-9", className)}>
      <header>
        <h2 className="max-w-[28ch] font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-4xl">
          {JUDUL_PER_SIFAT[sifatAman]}
        </h2>
        <p className="mt-4 max-w-[58ch] font-sans text-base leading-relaxed text-ink-secondary">
          {pesanLuarCakupan ?? SUBJUDUL_PER_SIFAT[sifatAman]}
        </p>
      </header>

      <ol
        className="relative space-y-6 border-l border-line-subtle pl-7"
        aria-label={`Panduan ${langkah.length} langkah berjenjang`}
      >
        {langkah.map((item) => (
          <li
            key={item.level}
            className="relative pl-1"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[36px] flex h-7 w-7 items-center justify-center rounded-full border border-paper-line bg-paper-bg font-sans text-xs font-semibold text-ink-primary"
            >
              {item.level}
            </span>
            <h3 className="font-serif text-xl font-medium leading-snug text-ink-primary">
              {item.judul}
            </h3>
            <p className="mt-1.5 max-w-[62ch] font-sans text-[15px] leading-relaxed text-ink-secondary">
              {item.deskripsi}
            </p>
            <dl className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-[13px] text-ink-muted">
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                <dt className="sr-only">Pihak penanganan</dt>
                <dd className="font-medium text-ink-primary">
                  {item.pihakPenanganan}
                </dd>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                <dt className="sr-only">Estimasi waktu</dt>
                <dd>{item.estimasiWaktu}</dd>
              </div>
            </dl>
            {item.dokumenDibutuhkan && item.dokumenDibutuhkan.length > 0 && (
              <div className="mt-3 flex items-start gap-2">
                <FileText
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted"
                  strokeWidth={1.75}
                />
                <ul className="flex flex-wrap gap-x-4 gap-y-1 font-sans text-[13px] text-ink-secondary">
                  {item.dokumenDibutuhkan.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-subtle pt-6">
        <Link href="/tentang#rujukan-lbh" className={buttonVariants()}>
          Lihat kontak LBH
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </Link>
        <Link
          href="/darurat"
          className="inline-flex min-h-[44px] items-center font-sans text-base font-medium text-ink-primary underline decoration-danger decoration-2 underline-offset-[6px]"
        >
          Ini darurat
        </Link>
      </div>
    </div>
  );
}
