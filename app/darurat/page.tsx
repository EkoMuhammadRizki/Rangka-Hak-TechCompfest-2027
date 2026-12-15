import type { Metadata } from "next";
import { EmergencyGuideView } from "@/components/EmergencyButton";

export const metadata: Metadata = {
  title: "Mode darurat 60 detik — Rangka Hak",
  description:
    "Langkah cepat saat ditangkap polisi, kecelakaan di jalan raya, atau kehilangan dokumen penting.",
};

export default function DaruratPage() {
  return (
    <div className="tema-darurat">
      <div className="mx-auto max-w-stage px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <h1 className="mb-8 font-serif text-4xl font-medium tracking-[-0.02em] text-ink-primary sm:mb-10 sm:text-6xl">
          Apa yang terjadi?
        </h1>
        <EmergencyGuideView />
      </div>
    </div>
  );
}
