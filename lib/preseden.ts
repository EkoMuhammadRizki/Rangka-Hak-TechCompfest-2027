import presedenJson from "@/data/preseden-sipp.json";
import type { PresedenFileData, PresedenItemData } from "@/lib/schema";
import type { KasusSlug, SimulatorHasilData } from "@/lib/types";

// Bentuk file dijaga oleh presedenFileSchema lewat `npm run verify:data` (juga di CI),
// jadi di sini cukup ditegaskan tipenya tanpa membawa Zod ke bundle browser.
const PRESEDEN = presedenJson as PresedenFileData;

export type SumberSimulasi = "kurasi" | "ilustrasi";

export interface RingkasanSimulasi {
  data: SimulatorHasilData;
  sumber: SumberSimulasi;
  /** Jumlah putusan asli yang sudah dikurasi untuk kasus ini. */
  jumlahKurasi: number;
  minimalPerKasus: number;
}

export function presedenUntuk(kasusId: KasusSlug): PresedenItemData[] {
  return PRESEDEN.preseden.filter((p) => p.kasusId === kasusId);
}

export type HasilBagiWarga = "menang" | "kalah" | "damai";

/**
 * Hasil perkara dilihat dari sisi warga. Gugatan pemilik kos yang dikabulkan
 * berarti penyewa (warga) kalah, jadi amar dibalik bila warga adalah tergugat.
 */
export function hasilBagiWarga(p: PresedenItemData): HasilBagiWarga {
  if (p.hasil === "damai") return "damai";
  const gugatanBerhasil = p.hasil === "dikabulkan" || p.hasil === "dikabulkan-sebagian";
  const wargaMenggugat = p.posisiWarga === "penggugat";
  return gugatanBerhasil === wargaMenggugat ? "menang" : "kalah";
}

function persentil(urut: number[], p: number): number {
  const i = Math.min(urut.length - 1, Math.max(0, Math.round((urut.length - 1) * p)));
  return urut[i];
}

function formatDurasi(hari: number): string {
  if (hari < 14) return `${hari} hari`;
  if (hari < 60) return `${Math.round(hari / 7)} minggu`;
  return `${Math.round(hari / 30)} bulan`;
}

function rentangDurasi(daftar: PresedenItemData[]): string {
  const urut = daftar.map((p) => p.durasiHari).sort((a, b) => a - b);
  const bawah = formatDurasi(persentil(urut, 0.25));
  const atas = formatDurasi(persentil(urut, 0.75));
  if (bawah === atas) return `sekitar ${bawah}`;
  const [angkaBawah, satuanBawah] = bawah.split(" ");
  const [angkaAtas, satuanAtas] = atas.split(" ");
  // "5 minggu – 6 minggu" dibaca lebih wajar sebagai "5–6 minggu".
  return satuanBawah === satuanAtas
    ? `${angkaBawah}–${angkaAtas} ${satuanAtas}`
    : `${bawah} – ${atas}`;
}

/**
 * Angka Simulator Hasil untuk satu kasus.
 * Bila putusan kurasi untuk kasus ini sudah mencapai `minimalPerKasus`, angka dihitung
 * dari putusan tersebut. Bila belum, dipakai angka ilustrasi dari data kasus dan
 * ditandai `sumber: "ilustrasi"` supaya UI tidak mengaku itu data SIPP MA.
 */
export function ringkasPreseden(
  kasusId: KasusSlug,
  ilustrasi: SimulatorHasilData
): RingkasanSimulasi {
  const daftar = presedenUntuk(kasusId);
  const minimal = PRESEDEN.minimalPerKasus;

  if (daftar.length < minimal) {
    return {
      data: ilustrasi,
      sumber: "ilustrasi",
      jumlahKurasi: daftar.length,
      minimalPerKasus: minimal,
    };
  }

  const hitung = (h: HasilBagiWarga) => daftar.filter((p) => hasilBagiWarga(p) === h).length;
  const tahun = daftar.map((p) => p.tahun);
  const jumlahPengadilan = new Set(daftar.map((p) => p.pengadilan)).size;

  return {
    data: {
      totalPreseden: daftar.length,
      menang: hitung("menang"),
      mediasiBerhasil: hitung("damai"),
      kalah: hitung("kalah"),
      estimasiWaktu: rentangDurasi(daftar),
      catatan: `Dihitung dari ${daftar.length} putusan di ${jumlahPengadilan} pengadilan, tahun ${Math.min(...tahun)}–${Math.max(...tahun)}.`,
    },
    sumber: "kurasi",
    jumlahKurasi: daftar.length,
    minimalPerKasus: minimal,
  };
}
