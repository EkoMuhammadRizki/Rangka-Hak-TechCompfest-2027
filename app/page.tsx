import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroThemis } from "@/components/landing/HeroThemis";
import { TujuanMasalah } from "@/components/landing/TujuanMasalah";
import { FiturUtama } from "@/components/landing/FiturUtama";
import { IndeksKasus } from "@/components/landing/IndeksKasus";
import { AlurSurat } from "@/components/landing/AlurSurat";
import { LatarPeta } from "@/components/LatarPeta";
import { Disclaimer } from "@/components/Disclaimer";

export default function LandingPage() {
  return (
    <>
      <HeroThemis />
      <TujuanMasalah />
      <FiturUtama />
      <IndeksKasus />
      <AlurSurat />

      <section className="tema-phk-sepihak relative overflow-hidden">
        <LatarPeta />
        <div className="relative mx-auto max-w-stage px-4 py-20 sm:px-6 sm:py-28">
          <Link
            href="/mulai"
            className="group flex items-end justify-between gap-6 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="max-w-[14ch] font-serif text-display-xl font-medium text-ink-primary">
              Mulai dari satu kalimat
            </span>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-accent-on transition-colors duration-200 group-hover:bg-accent-hover sm:h-24 sm:w-24">
              <ArrowRight
                className="h-7 w-7 transition-transform duration-300 ease-out group-hover:translate-x-1.5 sm:h-9 sm:w-9"
                strokeWidth={1.5}
              />
            </span>
          </Link>
          <Disclaimer className="mt-20" />
        </div>
      </section>
    </>
  );
}
