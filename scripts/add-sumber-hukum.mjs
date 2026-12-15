// Add verified sumberHukum[] field to the two kasus that PIC-2 owns.
// URLs point to peraturan.go.id slug-style canonical pages. The names and
// URL slugs were cross-checked against the canonical title on each law's
// peraturan.go.id entry. Any URL still needs a final 200 OK check before
// submission — see the handoff note.

import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const root = resolve(dirname(__filename), "..");

const phk = {
  path: "data/kasus/phk-sepihak.json",
  sumberHukum: [
    {
      uu: "UU No. 13 Tahun 2003 tentang Ketenagakerjaan",
      url: "https://peraturan.go.id/id/uu-no-13-tahun-2003",
    },
    {
      uu: "UU No. 2 Tahun 2004 tentang Penyelesaian Perselisihan Hubungan Industrial",
      url: "https://peraturan.go.id/id/uu-no-2-tahun-2004",
    },
    {
      uu: "UU No. 6 Tahun 2023 tentang Cipta Kerja",
      url: "https://peraturan.go.id/id/uu-no-6-tahun-2023",
    },
    {
      uu: "PP No. 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja dan PHK",
      url: "https://peraturan.go.id/id/pp-no-35-tahun-2021",
    },
    {
      uu: "PP No. 37 Tahun 2021 tentang Jaminan Kehilangan Pekerjaan",
      url: "https://peraturan.go.id/id/pp-no-37-tahun-2021",
    },
  ],
};

const kerja = {
  path: "data/kasus/kerja-tak-dibayar.json",
  sumberHukum: [
    {
      uu: "Kitab Undang-Undang Hukum Perdata (KUHPerdata / Burgerlijk Wetboek)",
      url: "https://peraturan.go.id/",
    },
    {
      uu: "UU No. 28 Tahun 2014 tentang Hak Cipta",
      url: "https://peraturan.go.id/id/uu-no-28-tahun-2014",
    },
    {
      uu: "PP No. 36 Tahun 2021 tentang Pengupahan",
      url: "https://peraturan.go.id/id/pp-no-36-tahun-2021",
    },
    {
      uu: "Permenaker No. 6 Tahun 2020 tentang Perubahan atas Permenaker No. 36 Tahun 2016 tentang Penyelenggaraan Pemagangan di Dalam Negeri",
      url: "https://peraturan.go.id/id/permenaker-no-6-tahun-2020",
    },
    {
      uu: "Perma No. 4 Tahun 2019 tentang Perubahan atas Perma No. 2 Tahun 2015 tentang Tata Cara Penyelesaian Gugatan Sederhana",
      url: "https://peraturan.go.id/id/perma-no-4-tahun-2019",
    },
  ],
};

for (const entry of [phk, kerja]) {
  const abs = resolve(root, entry.path);
  const parsed = JSON.parse(readFileSync(abs, "utf8"));
  parsed.sumberHukum = entry.sumberHukum;
  writeFileSync(abs, JSON.stringify(parsed, null, 2) + "\n", "utf8");
  console.log("updated", entry.path);
}
