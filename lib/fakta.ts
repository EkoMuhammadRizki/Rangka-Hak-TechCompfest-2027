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
    sumber:
      "(?:pemilik|ibu|bapak) (?:kos|kontrakan)|pemilik|hrd|perusahaan|kantor|penjual(?:nya)?|toko|teman(?:ku|nya)?|saudara(?:ku)?|klien|atasan|bos",
  },
  {
    jenis: "waktu",
    sumber: `besok(?: (?:pagi|siang|sore|malam))?|kemarin|semalam|hari (?:ini|senin|selasa|rabu|kamis|jumat|sabtu|minggu)|mulai senin|(?:akhir )?(?:bulan|minggu|tahun) (?:depan|lalu)|jatuh tempo|tanggal \\d{1,2}(?: [a-z]+)?|(?:${BILANGAN}) (?:hari|minggu|bulan|tahun)(?: lalu)?|mendadak`,
  },
  {
    jenis: "bukti",
    sumber:
      "bukti (?:mutasi )?(?:transfer|bayar|chat)|riwayat chat(?: whatsapp)?|chat|whatsapp|transfer|kontrak|perjanjian|kuitansi|invoice|slip gaji|foto|video|bukti|spk",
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
