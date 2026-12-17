// Mengimpor putusan dari CSV (format docs/pic3/preseden-template.csv) ke data/preseden-sipp.json.
// Pakai: node docs/pic3/impor-preseden.mjs "lokasi/file.csv" [namaKurator]
// Durasi dihitung otomatis dari tanggalDaftar dan tanggalPutus (YYYY-MM-DD).
// Nomor perkara yang sudah ada dilewati. Setelah impor, jalankan: npm run verify:data
import { readFileSync, writeFileSync } from "node:fs";

const [csvPath, kurator = "Ihya"] = process.argv.slice(2);
if (!csvPath) {
  process.stderr.write('Pakai: node docs/pic3/impor-preseden.mjs "file.csv" [namaKurator]\n');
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

const KOLOM = ["kasusId", "nomorPerkara", "pengadilan", "tanggalDaftar", "tanggalPutus",
  "hasil", "posisiWarga", "jenisPerkara", "urlSumber", "ringkasan"];
const TANGGAL = /^\d{4}-\d{2}-\d{2}$/;

const [header, ...baris] = parseCsv(readFileSync(csvPath, "utf8").replace(/^\uFEFF/, ""));
const idx = Object.fromEntries(KOLOM.map((k) => [k, header.map((h) => h.trim()).indexOf(k)]));
const hilang = KOLOM.filter((k) => idx[k] < 0);
if (hilang.length) throw new Error(`Kolom tidak ada di CSV: ${hilang.join(", ")}`);

const file = "data/preseden-sipp.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const sudahAda = new Set(data.preseden.map((p) => p.nomorPerkara));
const hariIni = new Date().toISOString().slice(0, 10);
let masuk = 0;

for (const [n, r] of baris.entries()) {
  const v = Object.fromEntries(KOLOM.map((k) => [k, (r[idx[k]] ?? "").trim()]));
  const label = `baris ${n + 2} (${v.nomorPerkara || "tanpa nomor"})`;
  if (v.nomorPerkara.startsWith("CONTOH")) continue;
  if (sudahAda.has(v.nomorPerkara)) { process.stdout.write(`lewati ${label}: sudah ada\n`); continue; }
  if (!TANGGAL.test(v.tanggalDaftar) || !TANGGAL.test(v.tanggalPutus)) {
    process.stdout.write(`lewati ${label}: tanggal harus YYYY-MM-DD\n`); continue;
  }
  const durasiHari = Math.round((Date.parse(v.tanggalPutus) - Date.parse(v.tanggalDaftar)) / 864e5);
  if (durasiHari <= 0) { process.stdout.write(`lewati ${label}: tanggal putus tidak setelah tanggal daftar\n`); continue; }
  const tahun = Number(v.nomorPerkara.match(/\/(\d{4})\//)?.[1] ?? v.tanggalDaftar.slice(0, 4));
  data.preseden.push({
    nomorPerkara: v.nomorPerkara,
    pengadilan: v.pengadilan,
    tahun,
    kasusId: v.kasusId,
    jenisPerkara: v.jenisPerkara,
    posisiWarga: v.posisiWarga,
    hasil: v.hasil,
    durasiHari,
    urlSumber: v.urlSumber,
    ringkasan: v.ringkasan,
    dikurasiOleh: kurator,
    tanggalKurasi: hariIni,
  });
  sudahAda.add(v.nomorPerkara);
  masuk++;
}

writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
process.stdout.write(`${masuk} putusan ditambahkan. Jalankan: npm run verify:data\n`);
