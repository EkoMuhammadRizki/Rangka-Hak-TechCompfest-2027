# Panduan lanjutan untuk PIC 2 (Aldilah)

Kondisi per 15 Desember 2026. Frontend sudah jalan penuh dengan data contoh. Bagianmu adalah tiga API route dan mesin PDF. UI sudah memanggil ketiganya, jadi begitu route tersedia, UI langsung memakainya tanpa perlu diubah.

## Mulai

```powershell
git clone <url-repo>
cd <nama-folder>
npm install
Copy-Item .env.example .env.local   # isi GEMINI_API_KEY milikmu
npm run dev
```

Baca `AGENTS.md` lebih dulu (batas scope dan aturan hukum), lalu entri teratas di `HandsoffAi.md`. Folder `.ai/` hanya ada di laptop Eko dan tidak ikut repo.

Paket yang belum terpasang: `zod`, `@google/generative-ai`, dan `@react-pdf/renderer` (atau `pdf-lib`).

## Yang dipanggil UI

Semua tipe ada di `lib/types.ts`.

| Endpoint | Dipanggil dari | Kalau gagal atau belum ada |
|---|---|---|
| `POST /api/diagnose` | `app/mulai/page.tsx` | memakai `fallbackDiagnoseClient` di `lib/frontend-data.ts` |
| `GET /api/kasus/[id]` | `app/kasus/[id]/page.tsx` | memakai `KASUS_DATA` di `lib/frontend-data.ts` |
| `POST /api/surat/[id]/generate` | `components/FormSurat.tsx` | membuka dialog cetak browser |

### `POST /api/diagnose`

- Request: `{ cerita, jawabanKlarifikasi? }`
- Response: `DiagnoseResponsePayload`, yaitu `{ kategori, confidence, ringkasan, klarifikasi, mesin, pesanLuarCakupan? }`
- **`mesin` wajib diisi dan harus jujur.** Nilainya `"gemini-1.5-flash"` hanya kalau model benar-benar yang memutuskan kategori, dan `"kata-kunci"` kalau route jatuh ke fallback deterministik (kuota habis, API down, atau output gagal validasi Zod). UI menampilkannya ke pengguna lewat `components/LabelMesin.tsx`. Kalau field ini tidak ada, UI menulis "Sumber tidak tercatat".
- Kalau model yang dipakai bukan Gemini 1.5 Flash, tambahkan nilainya di `MesinDiagnosa` (`lib/types.ts`) dan teksnya di `lib/mesin.ts`, jangan memakai label yang salah.
- UI langsung membuka peta bila `kategori` bukan `"lain"`, `confidence >= 0.8`, dan `klarifikasi` kosong. Selain itu, UI menampilkan pertanyaan atau rujukan LBH.
- UI memanggil endpoint ini lagi dengan `jawabanKlarifikasi` setelah pertanyaan dijawab.

### `GET /api/kasus/[id]`

- Response: bentuk `KasusDetail`. UI membaca `nama`, `nodes`, dan `simulatorHasil`. Bagian lain masih diambil dari `KASUS_DATA`.
- Setiap `next` di `nodes` harus menunjuk `id` node yang ada. Node pertama di array adalah langkah awal.

### `POST /api/surat/[id]/generate`

- Request: `{ kasusId, suratId, fields }`. Kunci `fields` mengikuti `fieldsRequired` di `SURAT_TEMPLATES`.
- Response: `Content-Type: application/pdf`. Kalau header ini tidak ada, UI menganggap gagal.
- Format A4, Times New Roman 12pt, spasi 1,5, margin 2,5 cm. Susunan isi surat bisa dicontoh dari pratinjau di `components/FormSurat.tsx`.

## Urutan kerja yang disarankan

1. `lib/schema.ts`: skema Zod yang cocok dengan `lib/types.ts`.
2. `GET /api/kasus/[id]`. Folder `data/` belum ada. Pindahkan isi `KASUS_DATA` ke `data/kasus/*.json` sebagai titik awal.
3. `lib/ai.ts` dan `POST /api/diagnose`: sanitasi input, validasi Zod, coba ulang sekali, lalu fallback.
4. `lib/pdf.ts` dan `POST /api/surat/[id]/generate`.
5. Batas 10 request per menit per IP untuk `/api/*`.

## Perhatikan

- **Model Gemini:** `AGENTS.md` mengunci Gemini 1.5 Flash. Model itu kemungkinan sudah tidak dilayani Google. Cek daftar model di Google AI Studio sebelum mulai, dan sepakati penggantinya dengan tim.
- **Data belum diverifikasi:** pasal, angka preseden, dan nomor telepon LBH di `lib/frontend-data.ts` dan `app/tentang/page.tsx` masih menunggu pengecekan Ihya.
- **Privasi:** jangan mencatat isi cerita, nama, atau alamat pengguna ke log.
- **Tampilan:** kalau perlu mengubah UI, baca `DESIGN.md`. Warna diatur lewat kelas `tema-*` di `app/tema.css`, jangan menulis hex langsung.

Sebelum push: `npm run typecheck` dan `npm run build` harus lolos. Catat hasil kerjamu di `HandsoffAi.md`. Nama branch untuk PIC 2 ada di `Jobdesk.md` bagian 5.
