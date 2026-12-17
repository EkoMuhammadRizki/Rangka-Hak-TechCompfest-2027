export type JenisFakta = "pihak" | "waktu" | "bukti";

export interface PotonganTeks {
  teks: string;
  jenis: JenisFakta | null;
}

const BILANGAN =
  "\\d+|satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh|sebelas";

const POLA: Array<{ jenis: JenisFakta; sumber: string }> = [
  {
    jenis: "pihak",
    // Daftar ini juga memuat lawan di luar 5 kasus (tetangga, kontraktor,
    // ojol) supaya panel "Yang terbaca dari ceritamu" tetap menolong
    // sebelum sistem memutuskan cerita itu di luar cakupan.
    sumber:
      "(?:pemilik|ibu|bapak|induk semang) (?:kos|kontrakan)|pemilik|pemilik rumah|hrd|perusahaan|kantor|manajer|supervisor|atasan|bos|penjual(?:nya)?|pembeli|toko(?:nya)?|seller|ekspedisi|kurir|marketplace|teman(?:ku|nya)?|sahabat|saudara(?:ku)?|kerabat|keluarga|rekan(?: kerja)?|klien|kontraktor|vendor|tetangga|warga|ketua rt|ketua rw|pak rt|pak rw|rt|rw|satpam|developer|agen|sopir|driver|ojol|bengkel|leasing|debt collector|koperasi|bank",
  },
  {
    jenis: "waktu",
    sumber: `besok(?: (?:pagi|siang|sore|malam))?|lusa|kemarin|semalam|tadi (?:pagi|siang|sore|malam)|hari (?:ini|senin|selasa|rabu|kamis|jumat|sabtu|minggu)|mulai senin|(?:setiap|tiap) (?:hari|malam|pagi|sore|minggu|bulan)|hampir (?:setiap|tiap) (?:hari|malam)|setiap akhir pekan|(?:akhir )?(?:bulan|minggu|tahun) (?:depan|lalu|ini)|jatuh tempo|tanggal \\d{1,2}(?: [a-z]+)?|pukul (?:\\d{1,2}|${BILANGAN})(?:[.:]\\d{2})?(?: (?:pagi|siang|sore|malam|dini hari))?|jam (?:\\d{1,2}|${BILANGAN})(?:[.:]\\d{2})?(?: (?:pagi|siang|sore|malam))?|(?:${BILANGAN}) (?:hari|minggu|bulan|tahun)(?: (?:lalu|terakhir))?|sejak (?:${BILANGAN}) (?:hari|minggu|bulan|tahun)|berbulan-bulan|berhari-hari|mendadak|sampai sekarang|hingga kini`,
  },
  {
    jenis: "bukti",
    sumber:
      "bukti (?:mutasi )?(?:transfer|bayar|chat)|riwayat chat(?: whatsapp)?|chat|whatsapp|wa|sms|email|surel|transfer|mutasi(?: rekening)?|rekening koran|struk|nota|kuitansi|kwitansi|invoice|faktur|slip gaji|payslip|kontrak|perjanjian|surat|spk|screenshot|tangkapan layar|rekaman|foto|video|saksi|resi|nomor resi|log|catatan|bukti",
  },
];

const REGEX_FAKTA = new RegExp(
  POLA.map((p) => `(?<${p.jenis}>\\b(?:${p.sumber})\\b)`).join("|"),
  "gi"
);

/** Pecah cerita menjadi potongan biasa dan potongan fakta yang perlu distabilo. */
export function tandaiFakta(teks: string): PotonganTeks[] {
  const hasil: PotonganTeks[] = [];
  let akhir = 0;
  for (const cocok of Array.from(teks.matchAll(REGEX_FAKTA))) {
    const mulai = cocok.index ?? 0;
    if (mulai > akhir) {
      hasil.push({ teks: teks.slice(akhir, mulai), jenis: null });
    }
    const jenis = POLA.find((p) => cocok.groups?.[p.jenis])?.jenis ?? null;
    hasil.push({ teks: cocok[0], jenis });
    akhir = mulai + cocok[0].length;
  }
  if (akhir < teks.length) hasil.push({ teks: teks.slice(akhir), jenis: null });
  return hasil;
}

/** Kata unik per jenis fakta, sesuai urutan kemunculan. */
export function ringkasFakta(
  potongan: PotonganTeks[]
): Record<JenisFakta, string[]> {
  const hasil: Record<JenisFakta, string[]> = { pihak: [], waktu: [], bukti: [] };
  potongan.forEach(({ teks, jenis }) => {
    if (!jenis) return;
    const kata = teks.toLowerCase();
    if (!hasil[jenis].includes(kata)) hasil[jenis].push(kata);
  });
  return hasil;
}
