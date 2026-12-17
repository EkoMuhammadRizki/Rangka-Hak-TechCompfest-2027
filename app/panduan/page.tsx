import type { Metadata } from "next";
import { LatarPeta } from "@/components/LatarPeta";
import { Disclaimer } from "@/components/Disclaimer";
import { PanduanTabs } from "@/components/PanduanTabs";
import { TombolMulaiTour } from "@/components/TourProvider";

export const metadata: Metadata = {
  title: "Panduan Penggunaan & Tour — Rangka Hak",
  description:
    "Pelajari cara kerja Rangka Hak langkah demi langkah atau ikuti tur interaktif dari menulis masalah hingga mengunduh surat resmi PDF A4.",
};

export default function PanduanPage() {
  return (
    <>
      <div className="tema-krem relative overflow-hidden">
        <LatarPeta />
        <div className="relative mx-auto max-w-stage px-4 pb-12 pt-14 sm:px-6 sm:pt-20">
          <h1 className="max-w-[18ch] font-serif text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-ink-primary sm:text-6xl">
            Panduan penggunaan dan tur sistem
          </h1>
          <p className="mt-5 max-w-[56ch] font-sans text-lg leading-relaxed text-ink-secondary">
            Kenali cara kerja Rangka Hak dalam empat tahap singkat, atau
            jalankan tur interaktif yang menyorot langsung setiap bagian sampai
            surat resmi A4 siap diunduh.
          </p>
          <div className="mt-8">
            <TombolMulaiTour label="Mulai tour interaktif" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-stage px-4 pb-20 pt-4 sm:px-6">
        <PanduanTabs />
        <Disclaimer className="mt-20" />
      </div>
    </>
  );
}
