import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/Button";
import { LatarPeta } from "@/components/LatarPeta";
import { Disclaimer } from "@/components/Disclaimer";
import { KASUS_LIST } from "@/lib/frontend-data";
import { presedenUntuk, ringkasPreseden } from "@/lib/preseden";
import type { PresedenItemData } from "@/lib/schema";
import kosGusurJson from "@/data/kasus/kos-gusur.json";
import phkSepihakJson from "@/data/kasus/phk-sepihak.json";
import orderOnlineJson from "@/data/kasus/order-online.json";
import hutangTemanJson from "@/data/kasus/hutang-teman.json";
import kerjaTakDibayarJson from "@/data/kasus/kerja-tak-dibayar.json";
import daruratJson from "@/data/darurat.json";

export const metadata: Metadata = {
  title: "Metodologi, Sumber Hukum & Disclaimer — Rangka Hak",
  description:
    "Penjelasan metodologi pohon keputusan Rangka Hak, sumber peraturan perundang-undangan, transparansi data preseden SIPP MA, dan rujukan LBH.",
};

interface SumberHukum {
  uu: string;
  url: string;
}

interface MetaKasus {
  sumberHukum?: SumberHukum[];
  terakhirDitinjau?: string;
  ditinjauOleh?: string;
}

const META_KASUS: Record<string, MetaKasus> = {
  "kos-gusur": kosGusurJson,
  "phk-sepihak": phkSepihakJson,
  "order-online": orderOnlineJson,
  "hutang-teman": hutangTemanJson,
  "kerja-tak-dibayar": kerjaTakDibayarJson,
};

/** Semua peraturan yang dirujuk data, tanpa duplikat, diurutkan menurut nama. */
const DAFTAR_PERATURAN: SumberHukum[] = Array.from(
  new Map(
    [
      ...Object.values(META_KASUS).flatMap((m) => m.sumberHukum ?? []),
      ...daruratJson.sumberHukum,
    ].map((s) => [s.uu, s])
  ).values()
).sort((a, b) => a.uu.localeCompare(b.uu, "id", { numeric: true }));

// Nomor telepon dicek 16 Desember 2026. Lembaga tanpa nomor yang bisa
// dikonfirmasi hanya ditautkan ke situs resminya.
const DAFTAR_LBH: Array<{
  nama: string;
  wilayah: string;
  telepon?: { tel: string; tampil: string };
  situs: string;
}> = [
  {
    nama: "LBH Jakarta",
    wilayah: "DKI Jakarta & Jabodetabek",
    telepon: { tel: "+62213145518", tampil: "(021) 3145518" },
    situs: "https://bantuanhukum.or.id",
  },
  {
    nama: "LBH Semarang",
    wilayah: "Semarang & Jawa Tengah",
    telepon: { tel: "+622486453054", tampil: "(024) 86453054" },
    situs: "https://lbhsemarang.id",
  },
  {
    nama: "YLBHI — Yayasan Lembaga Bantuan Hukum Indonesia",
    wilayah: "Daftar kantor LBH di provinsi lain",
    situs: "https://ylbhi.or.id",
  },
  {
    nama: "Bantuan hukum gratis BPHN (organisasi bantuan hukum terakreditasi)",
    wilayah: "Seluruh kabupaten/kota, untuk warga tidak mampu",
    situs: "https://sidbankum.bphn.go.id",
  },
];

const LABEL_HASIL: Record<PresedenItemData["hasil"], string> = {
  dikabulkan: "Dikabulkan",
  "dikabulkan-sebagian": "Dikabulkan sebagian",
  ditolak: "Ditolak",
  "tidak-dapat-diterima": "Tidak dapat diterima",
  damai: "Selesai damai",
};

const TIM = [
  { nama: "Eko", peran: "UI/UX dan frontend" },
  { nama: "Aldilah", peran: "Backend, integrasi AI, dan mesin dokumen" },
  { nama: "Ihya", peran: "Riset data hukum, DevOps, dan video demo" },
];

const formatTanggal = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`)
  );

const tautan =
  "text-ink-primary underline decoration-accent underline-offset-4 hover:text-accent";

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
      <div className="min-w-0 max-w-[64ch] space-y-5 font-sans text-[17px] leading-relaxed text-ink-secondary">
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
            yang kurang jelas. Kalau AI sedang tidak bisa dihubungi, pencocokan
            dilakukan dengan aturan kata kunci yang kami tulis sendiri.
          </p>
          <p>
            Nomor pasal, urutan langkah, dan isi surat tidak pernah dibuat AI.
            Semuanya berasal dari berkas data yang kami susun manual dengan
            rujukan{" "}
            <a
              href="https://peraturan.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className={tautan}
            >
              peraturan.go.id
            </a>{" "}
            dan JDIH resmi.
          </p>
        </Bagian>

        <Bagian judul="Cara kami menyusun peta">
          <p>
            Tiap masalah dipetakan sebagai rangkaian langkah yang bercabang,
            mulai dari mengamankan bukti, surat peringatan, mediasi, sampai
            jalur pengadilan sebagai pilihan terakhir. Setiap langkah memuat
            alasan dalam bahasa sehari-hari, pasal yang mendasarinya, dan
            dokumen yang perlu disiapkan.
          </p>
          <p>
            Isi tiap kasus ditulis oleh satu anggota tim lalu diperiksa silang
            oleh anggota lain. Tanggal pemeriksaan terakhir:
          </p>
          <ul className="border-b border-line-subtle">
            {KASUS_LIST.map((k) => {
              const meta = META_KASUS[k.id];
              return (
                <li
                  key={k.id}
                  className="grid gap-x-6 gap-y-0.5 border-t border-line-subtle py-3 sm:grid-cols-[1fr_auto]"
                >
                  <Link href={`/kasus/${k.id}`} className={tautan}>
                    {k.nama}
                  </Link>
                  <span className="text-[15px] tabular-nums">
                    {meta.terakhirDitinjau
                      ? formatTanggal(meta.terakhirDitinjau)
                      : "Belum ditinjau ulang"}
                  </span>
                </li>
              );
            })}
            <li className="grid gap-x-6 gap-y-0.5 border-t border-line-subtle py-3 sm:grid-cols-[1fr_auto]">
              <Link href="/darurat" className={tautan}>
                Mode darurat 60 detik
              </Link>
              <span className="text-[15px] tabular-nums">
                {formatTanggal(daruratJson.terakhirDitinjau)}
              </span>
            </li>
          </ul>
        </Bagian>

        <Bagian id="sumber-hukum" judul="Peraturan yang dipakai">
          <p>
            Sejak 2 Januari 2026 berlaku KUHP baru (UU No. 1 Tahun 2023) dan
            KUHAP baru (UU No. 20 Tahun 2025). Panduan Mode Darurat sudah
            merujuk pasal KUHAP baru.
          </p>
          <ul className="border-b border-line-subtle">
            {DAFTAR_PERATURAN.map((s) => (
              <li key={s.uu} className="border-t border-line-subtle py-3">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 text-ink-primary hover:text-accent"
                >
                  <span className="underline decoration-line underline-offset-4 group-hover:decoration-accent">
                    {s.uu}
                  </span>
                  <ExternalLink
                    className="mt-1.5 h-3.5 w-3.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Bagian>

        <Bagian id="preseden" judul="Dari mana angka perkaranya">
          <p>
            Data preseden adalah sampel kurasi tim dari arsip SIPP MA, bukan
            penarikan data real-time. Setiap putusan kami catat manual dari
            direktori putusan Mahkamah Agung, lengkap dengan tautannya, supaya
            bisa kamu periksa sendiri.
          </p>
          <p>
            Simulator sebuah kasus baru memakai data ini setelah putusan yang
            terkumpul cukup. Sebelum itu, angkanya ditandai sebagai ilustrasi.
          </p>
          <ul className="border-b border-line-subtle">
            {KASUS_LIST.map((k) => {
              const r = ringkasPreseden(k.id, k.simulatorHasil);
              return (
                <li
                  key={k.id}
                  className="grid gap-x-6 gap-y-0.5 border-t border-line-subtle py-3 sm:grid-cols-[1fr_auto]"
                >
                  <span className="text-ink-primary">{k.kategoriLabel}</span>
                  <span className="text-[15px] tabular-nums">
                    {r.jumlahKurasi} dari minimal {r.minimalPerKasus} putusan
                    {r.sumber === "kurasi" ? ", dipakai simulator" : ", masih ilustrasi"}
                  </span>
                </li>
              );
            })}
          </ul>
          {KASUS_LIST.some((k) => presedenUntuk(k.id).length > 0) && (
            <ul className="border-b border-line-subtle">
              {KASUS_LIST.flatMap((k) => presedenUntuk(k.id)).map((p) => (
                <li
                  key={p.nomorPerkara}
                  className="border-t border-line-subtle py-3 text-[15px]"
                >
                  <a
                    href={p.urlSumber}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${tautan} tabular-nums`}
                  >
                    {p.nomorPerkara}
                  </a>
                  <span className="block">
                    {p.pengadilan}, {p.tahun}. Warga sebagai {p.posisiWarga}.{" "}
                    Gugatan {LABEL_HASIL[p.hasil].toLowerCase()}. {p.ringkasan}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Bagian>

        <Bagian id="rujukan-lbh" judul="Butuh pendamping sungguhan">
          <p>
            Hubungi lembaga ini kalau ada ancaman kekerasan, tuntutan pidana,
            atau kerugian besar. Warga tidak mampu berhak atas bantuan hukum
            gratis dari organisasi bantuan hukum yang terakreditasi negara.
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
                  {lbh.telepon && (
                    <>
                      <a
                        href={`tel:${lbh.telepon.tel}`}
                        className="mr-5 inline-flex min-h-[44px] items-center font-medium tabular-nums text-accent hover:text-accent-hover sm:mr-0"
                      >
                        {lbh.telepon.tampil}
                      </a>
                      <br className="hidden sm:block" />
                    </>
                  )}
                  <a
                    href={lbh.situs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] hover:text-ink-primary"
                  >
                    Buka situs
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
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
          <p>
            Dibuat untuk Techcomfest 2027, Sub-Tema Smart Governance & Public
            Service, mendukung SDG 16.3 tentang akses keadilan yang setara.
          </p>
          <Link href="/mulai" className={buttonVariants({ size: "lg" })}>
            Ceritakan masalahku
          </Link>
        </Bagian>

        <Disclaimer />
      </div>
    </>
  );
}
