import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/Button";
import { LatarPeta } from "@/components/LatarPeta";
import { Disclaimer } from "@/components/Disclaimer";

export const metadata: Metadata = {
  title: "Metodologi, Sumber Hukum & Disclaimer — Rangka Hak",
  description:
    "Penjelasan metodologi pohon keputusan Rangka Hak, sumber peraturan perundang-undangan, transparansi data preseden SIPP MA, dan rujukan LBH.",
};

const DAFTAR_LBH = [
  {
    nama: "YLBHI — Yayasan Lembaga Bantuan Hukum Indonesia",
    wilayah: "Nasional (18 Kantor LBH Provinsi)",
    telepon: "+62213145518",
    situs: "https://ylbhi.or.id",
  },
  {
    nama: "LBH Jakarta",
    wilayah: "DKI Jakarta & Jabodetabek",
    telepon: "+62213145518",
    situs: "https://bantuanhukum.or.id",
  },
  {
    nama: "LBH Semarang",
    wilayah: "Semarang & Jawa Tengah",
    telepon: "+622486453054",
    situs: "https://lbhsemarang.id",
  },
  {
    nama: "Portal Bantuan Hukum Gratis BPHN Kemenkumham",
    wilayah: "Seluruh Kabupaten/Kota Indonesia (OBH Terakreditasi)",
    telepon: "1500588",
    situs: "https://sidbankum.bphn.go.id",
  },
];

const PERATURAN = [
  {
    bidang: "Perdata dan sewa",
    isi: "KUHPerdata Pasal 1238, 1243, 1338, 1548, 1601, 1754, 1792, dan 1851, serta UU No. 1 Tahun 2011.",
  },
  {
    bidang: "Ketenagakerjaan",
    isi: "UU No. 13 Tahun 2003, UU No. 2 Tahun 2004, PP No. 35 Tahun 2021, dan PP No. 36 Tahun 2021.",
  },
  {
    bidang: "Konsumen dan gugatan sederhana",
    isi: "UU No. 8 Tahun 1999, Perma No. 1 Tahun 2016 tentang Mediasi, dan Perma No. 4 Tahun 2019 tentang Gugatan Sederhana.",
  },
];

const TIM = [
  { nama: "Eko", peran: "UI/UX dan frontend" },
  { nama: "Aldilah", peran: "Backend, integrasi AI, dan mesin dokumen" },
  { nama: "Ihya", peran: "Riset data hukum, DevOps, dan video demo" },
];

function Bagian({
  id,
  judul,
  children,
}: {
  id?: string;
  judul: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-20 gap-5 border-t border-line-subtle py-12 first:border-t-0 md:grid-cols-[1fr_1.7fr] md:gap-16 sm:py-16"
    >
      <h2 className="max-w-[16ch] font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.01em] text-ink-primary sm:text-[32px]">
        {judul}
      </h2>
      <div className="max-w-[64ch] space-y-5 font-sans text-[17px] leading-relaxed text-ink-secondary">
        {children}
      </div>
    </section>
  );
}

export default function TentangPage() {
  return (
    <>
      <header className="tema-hutang-teman relative overflow-hidden">
        <LatarPeta />
        <div className="relative mx-auto max-w-stage px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="max-w-[17ch] font-serif text-[42px] font-medium leading-[1.05] tracking-[-0.025em] text-ink-primary sm:text-7xl">
            Pasalnya kami kurasi sendiri, bukan ditulis AI
          </h1>
          <p className="mt-6 max-w-[54ch] font-sans text-lg leading-relaxed text-ink-secondary">
            Rangka Hak membantu warga awam memahami posisinya sebelum melangkah
            ke mediasi atau bantuan hukum. Halaman ini menjelaskan dari mana
            isinya berasal.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-stage px-4 pb-20 sm:px-6">
        <Bagian judul="Apa yang dikerjakan AI">
          <p>
            AI hanya membaca ceritamu, mencocokkannya dengan salah satu dari
            lima masalah yang kami petakan, dan mengajukan pertanyaan bila ada
            yang kurang jelas.
          </p>
          <p>
            Nomor pasal, urutan langkah, dan isi surat berasal dari data yang
            kami susun manual dengan rujukan{" "}
            <a
              href="https://peraturan.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-primary underline decoration-accent underline-offset-4 hover:text-accent"
            >
              peraturan.go.id
            </a>
            .
          </p>
        </Bagian>

        <Bagian judul="Peraturan yang dipakai">
          <dl className="space-y-5">
            {PERATURAN.map((p) => (
              <div key={p.bidang}>
                <dt className="font-medium text-ink-primary">{p.bidang}</dt>
                <dd className="mt-1">{p.isi}</dd>
              </div>
            ))}
          </dl>
        </Bagian>

        <Bagian judul="Dari mana angka perkaranya">
          <p>
            Data preseden adalah sampel kurasi tim dari arsip SIPP MA, bukan
            penarikan data real-time. Angkanya memberi gambaran, bukan jaminan
            hasil perkaramu.
          </p>
        </Bagian>

        <Bagian id="rujukan-lbh" judul="Butuh pendamping sungguhan">
          <p>
            Hubungi lembaga ini kalau ada ancaman kekerasan, tuntutan pidana,
            atau kerugian besar.
          </p>
          <ul className="border-b border-line-subtle">
            {DAFTAR_LBH.map((lbh) => (
              <li
                key={lbh.nama}
                className="grid gap-x-6 gap-y-1 border-t border-line-subtle py-5 sm:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="font-medium leading-snug text-ink-primary">
                    {lbh.nama}
                  </p>
                  <p className="mt-1 text-[15px]">{lbh.wilayah}</p>
                </div>
                <div className="sm:text-right">
                  <a
                    href={`tel:${lbh.telepon}`}
                    className="inline-flex min-h-[32px] items-center font-medium tabular-nums text-accent hover:text-accent-hover"
                  >
                    {lbh.telepon}
                  </a>
                  <br className="hidden sm:block" />
                  <a
                    href={lbh.situs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-5 inline-flex min-h-[32px] items-center gap-1.5 text-[15px] hover:text-ink-primary sm:ml-0"
                  >
                    Buka situs
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Bagian>

        <Bagian judul="Yang membuat ini">
          <dl className="space-y-3">
            {TIM.map((t) => (
              <div key={t.nama} className="grid grid-cols-[88px_1fr] gap-4">
                <dt className="font-medium text-ink-primary">{t.nama}</dt>
                <dd>{t.peran}</dd>
              </div>
            ))}
          </dl>
          <Link href="/mulai" className={buttonVariants({ size: "lg" })}>
            Ceritakan masalahku
          </Link>
        </Bagian>

        <Disclaimer />
      </div>
    </>
  );
}
