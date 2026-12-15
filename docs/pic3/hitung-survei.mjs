// Menghitung 3 angka landing page dari CSV jawaban Google Form survei Rangka Hak.
// Pakai: node docs/pic3/hitung-survei.mjs "C:/Users/.../Downloads/Survei.csv"
// Jangan simpan CSV jawaban di dalam repo.
import { readFileSync } from "node:fs";

const path = process.argv[2];
if (!path) {
  process.stderr.write('Pakai: node docs/pic3/hitung-survei.mjs "lokasi/file.csv"\n');
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

const [header, ...data] = parseCsv(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
const kolom = (awalan) => {
  const i = header.findIndex((h) => h.trim().startsWith(awalan));
  if (i < 0) throw new Error(`Kolom pertanyaan "${awalan}" tidak ditemukan di CSV.`);
  return i;
};
const p1 = kolom("1.");
const p4 = kolom("4.");
const p6 = kolom("6.");

const total = data.length;
const pernah = data.filter((r) => {
  const v = (r[p1] ?? "").trim();
  return v !== "" && v !== "Tidak pernah";
});
const n = pernah.length;
const persen = (x) => (n === 0 ? "0%" : `${Math.round((x / n) * 100)}%`);
const tidakTahu = pernah.filter((r) => ["Tidak", "Ragu-ragu"].includes((r[p4] ?? "").trim())).length;
const tidakSelesai = pernah.filter((r) => (r[p6] ?? "").trim() === "Tidak selesai").length;

const out = [
  `Total responden                          : ${total}${total < 30 ? "  (belum 30, lanjut sebar)" : ""}`,
  `Pernah mengalami minimal 1 dari 5 masalah: ${total === 0 ? "0%" : Math.round((n / total) * 100) + "%"} (${n} dari ${total})`,
  `Tidak tahu harus mengadu ke mana         : ${persen(tidakTahu)} (${tidakTahu} dari ${n})`,
  `Masalah tidak selesai                    : ${persen(tidakSelesai)} (${tidakSelesai} dari ${n})`,
];
process.stdout.write(out.join("\n") + "\n");
