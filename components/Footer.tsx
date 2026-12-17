import Link from "next/link";
import { KASUS_LIST } from "@/lib/frontend-data";
import { RangkaHakLogo } from "@/components/RangkaHakLogo";

const linkClass = "transition-colors hover:text-ink-primary";

export function Footer() {
  return (
    <footer className="tema-malam no-print">
      <div className="mx-auto max-w-stage px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-block">
              <RangkaHakLogo />
            </Link>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-ink-secondary">
              Pertolongan pertama literasi hukum untuk masalah harian. Ceritamu
              tersimpan di perangkatmu sendiri.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-sans text-sm text-ink-muted">Peta hak</p>
            <ul className="mt-3 space-y-2.5 font-sans text-sm text-ink-secondary">
              {KASUS_LIST.map((kasus) => (
                <li key={kasus.id}>
                  <Link href={`/kasus/${kasus.id}`} className={linkClass}>
                    {kasus.nama}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-sans text-sm text-ink-muted">Rujukan</p>
            <ul className="mt-3 space-y-2.5 font-sans text-sm text-ink-secondary">
              <li>
                <Link href="/panduan" className={linkClass}>
                  Panduan &amp; Tour
                </Link>
              </li>
              <li>
                <Link href="/tentang" className={linkClass}>
                  Metodologi dan sumber
                </Link>
              </li>
              <li>
                <Link href="/darurat" className={linkClass}>
                  Mode darurat
                </Link>
              </li>
              <li>
                <a
                  href="https://peraturan.go.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  peraturan.go.id
                </a>
              </li>
              <li>
                <a
                  href="https://sipp.mahkamahagung.go.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  SIPP Mahkamah Agung
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 font-sans text-sm text-ink-muted">
          Dibuat Eko, Aldilah, dan Ihya untuk Techcomfest 2027, SDG 16.3
        </p>
      </div>
    </footer>
  );
}
