# Jobdesk.md — Pembagian Tugas Tim & Playbook Eksekusi PIC 1 (Rangka Hak)

Dokumen ini memisahkan seluruh pembagian peran tim **Rangka Hak (Techcomfest 2027)** dari `README.md`, sekaligus menjadi **panduan kerja bertahap (Execution Playbook)** supaya model AI mana pun dapat langsung melanjutkan pekerjaan **PIC 1 (Eko)** tanpa terblokir oleh pekerjaan backend atau riset konten anggota lain.

---

## 1. Ringkasan Peran 3 Anggota Tim

| Kode PIC | Nama | Peran Utama (PRD Bab 9) | Fokus & Tanggung Jawab Inti | Pemegang Keputusan Akhir |
|---|---|---|---|---|
| **PIC 1** (Role A) | **Eko** | **UI/UX Designer & Frontend Lead** | `DESIGN.md`, Figma, setup UI/Tailwind, semua halaman utama (`/`, `/mulai`, `/kasus/[id]`, `/surat/...`), `components/ui/`, React Flow `PetaHak.tsx` + `NodeDetail.tsx`, animasi Framer Motion, responsivitas mobile (`375px+`), audit `/unslop`. | Desain visual final, interaksi Peta Hak, & standar UI anti-slop |
| **PIC 2** (Role B) | **Aldilah** | **Backend, AI/RAG Engine & PDF Builder Lead** | 3 API Routes (`/api/diagnose`, `/api/kasus/[id]`, `/api/surat/[id]/generate`), wrapper Gemini 1.5 Flash + Zod + retry + fallback, `lib/rag.ts`, `lib/decision-tree.ts`, generator PDF A4 `lib/pdf.ts`, middleware rate-limit (10 req/menit/IP), konten JSON `phk-sepihak` & `kerja-tak-dibayar`. | Arsitektur backend, skema API/Zod, prompt AI, & kualitas render PDF |
| **PIC 3** (Role C) | **Ihya** | **Legal Data Researcher, Fullstack Support, DevOps & Demo Producer** | Setup repo GitHub + CI/CD Vercel + proteksi `.env`, riset JSON `kos-gusur`, `order-online`, `hutang-teman`, seed 30–50 preseden `preseden-sipp.json`, `darurat.json`, halaman `/darurat` & `/tentang` + `<Disclaimer />`, survei Google Form (min 30 responden), rekaman & editing video demo 3.5 menit, final submit. | Akurasi administrasi lomba, naskah video demo, & jadwal submit |

---

## 2. Playbook Eksekusi Bertahap — Khusus PIC 1 (Eko)

Bagian ini dirancang agar **Eko (PIC 1)**—bersama AI agent mana pun (Antigravity, Claude Code, OpenCode, Cursor)—bisa langsung mengeksekusi tugas frontend dari nol sampai selesai secara berurutan, **meskipun API dari PIC 2 dan JSON lengkap dari PIC 3 belum selesai** (menggunakan kontrak *mock data* sementara yang 100% identik dengan schema akhir).

### Fase 1 — Setup Design System & Kerangka Proyek (Hari 1) — SELESAI
- [x] **1.1 Pasang `DESIGN.md` di Root Project (via `getdesign` atau MCP `designmd`):**
  - Cari template lewat **MCP `designmd`** (`search_design_kits` / `list_popular_kits`) atau jalankan `npx getdesign add resend` (panduan di `REKOMENDASI-DESIGN-MD.md`).
  - Terapkan *Token Override Map* PRD Bab 8 (`#0A0A0B`, `#141418`, `#1C1C22`, `#F5F5F0`, `#F59E0B`, `#EF4444`, `#10B981`, font `Playfair Display` + `Inter`) dan tempel blok komponen khusus Rangka Hak ke dalam `DESIGN.md`.
- [x] **1.2 Scaffold Next.js 14 & Konfigurasi Design Tokens:**
  - Pastikan proyek Next.js 14 (`next@14.2.35`, App Router + TypeScript strict + Tailwind CSS 3) terpasang beserta paket UI milik PIC 1: `reactflow`, `@dagrejs/dagre`, `framer-motion`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`.
  - Konfigurasi warna semantik (`canvas-base`, `canvas-raised`, `canvas-overlay`, `line-subtle`, `line`, `ink-primary`, `ink-secondary`, `ink-muted`, `accent`, `accent-soft`, `danger`, `success`, `paper-a4`) di `tailwind.config.ts` dan `app/globals.css`.
  - Muat Google Fonts `Playfair Display` (weight 700) dan `Inter` (weight 400, 500, 600) dengan `display: 'swap'` di `app/layout.tsx`.
- [x] **1.3 Bangun Komponen Primitif (`components/ui/`) & Layout Global (Gunakan MCP `21st` + `unslop`):**
  - Manfaatkan **MCP `21st`** (`find` untuk mencari referensi struktur komponen React/Tailwind berkualitas tinggi, lalu `check` untuk mengaudit kode UI)—tetap gunakan warna & font resmi Rangka Hak (`AGENTS.md` Bab 5).
  - `components/ui/Button.tsx` (varian CVA: `primary` amber, `secondary` bordered, `danger` merah darurat, `ghost`).
  - `components/ui/Card.tsx` (`bg-canvas-raised`, `border-line-subtle`, radius `12px`, hover transisi `200ms`).
  - `components/ui/Input.tsx` & `Textarea` (fokus ring `accent-soft`, counter karakter).
  - `components/ui/Skeleton.tsx`.
  - Header/Navbar tipis editorial (`components/Navbar.tsx`) + `components/EmergencyButton.tsx` (modal fullscreen Mode Darurat 60 Detik) dan `components/Footer.tsx` + `components/Disclaimer.tsx`.

### Fase 2 — Halaman Utama & Alur Cerita Masalah (Hari 2) — SELESAI
- [x] **2.1 Halaman Landing (`app/page.tsx`):**
  - **Hero Editorial Asymmetric Split:** H1 Playfair Display 56px *"Kamu tidak sendiri. Rangka Hak menemani."* + subjudul Inter 18px + CTA Primary *"Mulai Ceritakan"* (`/mulai`) + *"Mode Darurat 60 Detik"* + Cuplikan Peta Hak Nyata di kolom kanan.
  - **3 Kolom Statistik Riset:** ~80% warga belum pernah akses bantuan hukum (BPHN), Rp 500rb–2jt biaya rata-rata konsultasi awal, & 60–70% peluang perkara perdata terstruktur.
  - **Grid 5 Kasus Utama:** 5 kartu interaktif (ikon garis Lucide + nama kasus + 1 kalimat situasi nyata; klik kartu membuka Peta Hak atau mengisi contoh cerita di `/mulai?kasus=...`).
  - **3 Langkah Cara Kerja:** 01. Ceritakan masalahmu → 02. Pelajari rute di Peta Hak → 03. Unduh surat resmi A4.
  - **Blok Disclaimer Amber & Footer Sumber Hukum.**
- [x] **2.2 Halaman Input Masalah & Klarifikasi (`app/mulai/page.tsx`):**
  - Textarea besar bebas gangguan (validasi 10–1.500 karakter, indikator jumlah karakter `tabular-nums`, tanpa perlu login).
  - **3 Kartu Contoh Cepat / Persona** (Bayu kos digusur, Nadira PHK sepihak, Dimas freelance belum dibayar) untuk uji coba instan 1 klik.
  - **State Klarifikasi Interaktif & Fallback API:** Memanggil `POST /api/diagnose` (siap terhubung otomatis dengan backend PIC 2) dengan fallback deterministik `fallbackDiagnoseClient`; menampilkan kartu klarifikasi satu alur dan menyimpan sesi ke `localStorage['rangka-hak:sesi']`.
- [x] **2.3 Audit `/unslop` & `21st check` Putaran Pertama:**
  - Lulus audit MCP `21st check` (0 error) dan checklist `unslop` (4px grid, sentence case, `tabular-nums`, tanpa hue gradient/glow/chat bubble/emoji).

### Fase 3 — Peta Hak Visual Interaktif (Signature Feature — Hari 3) — SELESAI
- [x] **3.1 Engine Visual Flowchart (`components/PetaHak.tsx`):**
  - Integrasi `ReactFlow` (v11) dengan auto-layout DAG menggunakan `@dagrejs/dagre` (desktop: `LR` horizontal; layar `< 768px`: otomatis `TB` vertikal + bar navigasi langkah cepat untuk layar `375px`).
  - **Custom Node Component**: `bg-canvas-raised` (`#141418`), border `1px solid #3F3F4A`, radius `12px`, padding `16px`. State aktif/hover: border `#F59E0B` + ring `0 0 0 3px rgba(245,158,11,0.20)`.
  - Warna ikon Lucide berdasarkan `node.type`: `aksi`/`start` (`#A8A8A3`), `surat` (`#F59E0B`), `keputusan`/`hasil` (`#10B981`).
  - Animasi masuk Framer Motion: *stagger* **150ms per node** (`opacity: 0 → 1`, `x: -8 → 0`, `250ms`).
  - Kontrol Zoom, Pan, Fit View, dan Minimap bergaya gelap minimal.
- [x] **3.2 Side Panel Detail Hukum (`components/NodeDetail.tsx`):**
  - Slide-in drawer dari kanan (`420px`), latar `#141418`, backdrop `rgba(10,10,11,0.65)` + `blur(4px)`, tutup via `Escape`.
  - Urutan informasi ketat: Judul Langkah → Alasan Bahasa Awam → Kartu Dasar Hukum Terjemahan → Dokumen yang Perlu Disiapkan → CTA Primary **"Buat & Unduh Surat Resmi"** + tombol **"Kembali ke awal peta"**.
- [x] **3.3 Halaman Main Stage Kasus (`app/kasus/[id]/page.tsx` & `components/SimulatorHasilCard.tsx`):**
  - Menggabungkan konteks sesi user + kanvas `PetaHak` + kartu surat terkait + **Timeline Estimasi Tahapan** + **Simulator Hasil Preseden SIPP MA** (stacked bar visual + label kejujuran sampel kurasi) + `<Disclaimer />`. Siap mengambil data dari `GET /api/kasus/[id]` milik PIC 2 dengan fallback kurasi 5 kasus penuh.

### Fase 4 — Antarmuka Generator Surat & Polish Akhir (Hari 4–5) — SELESAI (Menunggu Integrasi Backend PIC 2 & Riset Final PIC 3)
- [x] **4.1 Halaman & Komponen Generator Surat (`app/surat/[kasusId]/[suratId]/page.tsx` & `components/FormSurat.tsx`):**
  - Layout 2 kolom di desktop (Kiri: Form dinamis untuk **5 template surat** — Somasi, Teguran, Pengaduan, Mediasi, Kuasa — + pre-fill otomatis dari `localStorage['rangka-hak:sesi']` + tombol *"Isi contoh cepat"*; Kanan: **Live Preview Kertas Surat A4 `#FAF9F5`** Times New Roman 12pt secara real-time). Di mobile: switcher tab *"01. Isi Data"* dan *"02. Pratinjau A4"*.
  - Memanggil `POST /api/surat/[id]/generate` (milik PIC 2) untuk unduh binary PDF dengan fallback dialog cetak/simpan PDF A4 (`@media print` margin 2.5 cm) dan penamaan file otomatis `surat-[suratId]-[kasusId]-[tanggal].pdf`.
- [x] **4.2 Polish Responsivitas, Halaman Pendukung & Audit `/unslop` Final:**
  - Kerangka UI halaman `/darurat` (`app/darurat/page.tsx`) dan `/tentang` (`app/tentang/page.tsx`) juga telah disiapkan agar 0 broken link dan siap diperkaya konten riset oleh PIC 3 (Ihya).
  - Lulus `tsc --noEmit` (0 error, 0 tipe `any`), `next build`, audit `21st check`, dan checklist 9-pass `unslop`.
- [ ] **4.3 Sinkronisasi Pasca-Backend & Aset Video (Bersama PIC 2 & PIC 3):**
  - Uji end-to-end setelah PIC 2 menyelesaikan endpoint Gemini `/api/diagnose` & `@react-pdf/renderer` `/api/surat/[id]/generate`, serta masukkan angka hasil survei 30 responden dari PIC 3 ke statistik Landing Page.

---

## 3. Kontrak Data & Integrasi Antar-PIC (Agar PIC 1 Tidak Terblokir)

Selama PIC 2 menggarap API dan PIC 3 meriset 5 JSON kasus, **PIC 1 (Eko)** dapat membangun seluruh UI menggunakan kontrak tipe TypeScript berikut:

1. **Kontrak `POST /api/diagnose` (PIC 1 ↔ PIC 2):**
   - **Request dari UI PIC 1:** `{ cerita: string, jawabanKlarifikasi?: Record<string, string> }`
   - **Response dari API PIC 2:**
     ```ts
     interface DiagnoseResponse {
       kategori: 'kos-gusur' | 'phk-sepihak' | 'order-online' | 'hutang-teman' | 'kerja-tak-dibayar' | 'lain';
       confidence: number; // 0.0 - 1.0
       ringkasan: string;
       klarifikasi: Array<{
         id: string;
         pertanyaan: string;
         opsi: string[];
       }>; // kosong [] jika confidence >= 0.8
       pesanLuarCakupan?: string; // terisi jika kategori === 'lain'
     }
     ```
2. **Kontrak `GET /api/kasus/[id]` (PIC 1 ↔ PIC 2 & PIC 3):**
   - Mengembalikan objek sesuai schema PRD Bab 7.1 (`id`, `nama`, `kategori`, `dasarHukumUtama[]`, `klarifikasi[]`, `nodes[]`, dan `simulatorHasil`).
3. **Kontrak `POST /api/surat/[id]/generate` (PIC 1 ↔ PIC 2):**
   - **Request dari UI PIC 1:** `{ kasusId: string, fields: Record<string, string> }`
   - **Response dari API PIC 2:** Binary stream `application/pdf` dengan header `Content-Disposition: attachment; filename="surat-[id]-[kasusId]-[tanggal].pdf"`.

---

## 4. Rincian Tugas Anggota Lain (Untuk Koordinasi Tim)

### 4.1 Checklist Tugas PIC 2 — Aldilah (Backend, AI/RAG & PDF Builder)
- [x] Setup `GEMINI_API_KEY` lokal & uji *Structured JSON Output* (`MODEL_NAME = "gemini-flash-latest"` di `lib/ai.ts`, menunggu konfirmasi final Eko).
- [x] Bangun `lib/schema.ts` (Zod schemas untuk request/response API dan validasi struktur file `data/*.json`, termasuk `superRefine` untuk referensi node `next`).
- [x] Bangun `lib/ai.ts` (system prompt anti-halusinasi, sanitasi HTML/prompt-injection, retry 1x saat gagal validasi Zod, `AIFallbackError` → fallback deterministik dari `data/sample-personas.json`).
- [x] Bangun `lib/rag.ts` (keyword-match server-side + boost dari sample personas). `lib/decision-tree.ts` tidak dibuat terpisah — pohon keputusan sudah tersedia utuh di `data/kasus/*.json` dan dibaca via `lib/data-fs.ts`.
- [x] Implementasi `POST /api/diagnose` dan `GET /api/kasus/[id]`.
- [x] Bangun `lib/pdf.tsx` + `POST /api/surat/[suratId]/generate` (A4 Times-Roman 12pt, spasi 1.5, margin 2.5 cm; 5 template — Somasi, Teguran, Pengaduan, Mediasi, Kuasa).
- [x] Pasang `middleware.ts` rate-limiting (10 req/menit/IP, sliding window in-memory + TODO Redis).
- [x] Tulis & verifikasi konten hukum 2 kasus ketenagakerjaan: `data/kasus/phk-sepihak.json` dan `data/kasus/kerja-tak-dibayar.json` (field `sumberHukum[]` terisi; 3 kasus Ihya cukup di-bootstrap + flag `_bootstrapByPIC2: true`).

### 4.2 Checklist Tugas PIC 3 — Ihya (Legal Data, Fullstack Support, DevOps & Video Demo)
- [~] Setup repositori GitHub, `.gitignore` ketat (blokir `.env.local`), dan integrasi auto-deploy **Vercel**. *(16 Des 2026: CI GitHub Actions `.github/workflows/ci.yml` + cek `.env` ter-commit sudah ada. Menghubungkan Vercel harus dilakukan manusia, langkahnya di `docs/pic3/deploy-vercel.md`.)*
- [~] Buat & sebar survei Google Form (7 pertanyaan ke minimal 30 responden), lalu setor 3 angka statistik hasil survei ke PIC 1 untuk dipasang di Landing Page. *(Pertanyaan & tabel rekap siap di `docs/pic3/survei.md`; form belum disebar.)*
- [x] Tulis & verifikasi konten hukum dari `peraturan.go.id` untuk 3 kasus: `data/kasus/kos-gusur.json`, `data/kasus/order-online.json`, dan `data/kasus/hutang-teman.json` beserta JSON template surat terkait. *(16 Des 2026; template surat dicek, tidak perlu diubah.)*
- [~] Kurasi manual 30–50 sampel putusan ke `data/preseden-sipp.json` dan susun `data/darurat.json` (3 situasi Mode Darurat). *(`darurat.json` selesai mengikuti KUHAP baru UU 20/2025. Struktur, schema, dan perhitungan preseden selesai, tetapi isinya masih kosong: situs putusan MA memblokir akses otomatis dan scraping dilarang, jadi kurasi dilakukan manual lewat browser sesuai `docs/pic3/kurasi-preseden.md`.)*
- [x] Bangun konten & halaman `/darurat` (`app/darurat/page.tsx`), `/tentang` (`app/tentang/page.tsx`), dan teks resmi komponen `<Disclaimer />` bekerja sama dengan design tokens dari PIC 1.
- [~] QA lintas browser (Chrome, Edge, Safari) & mode incognito. *(Chrome desktop + 375px sudah dicek lokal; Edge, Safari, dan HP fisik belum.)*
- [~] Tulis naskah ber-timestamp, rekam OBS 1080p + voiceover persona "Bayu", edit video demo 3:00–3:30 menit, upload ke Google Drive (Viewer publik), dan lakukan submit resmi Techcomfest sebelum deadline internal (Jumat 12.00 WIB). *(Naskah di `docs/pic3/naskah-video.md`, checklist di `docs/pic3/checklist-submit.md`; rekaman dan submit belum.)*

---

## 5. Aturan Kolaborasi Git & Cara Melanjutkan dengan AI Agent

### Konvensi Branching Tim
- Branch milik **PIC 1 (Eko)**: `feat/ui-foundation`, `feat/landing-mulai`, `feat/peta-hak-flow`, `feat/form-surat-ui`, `style/unslop-polish`.
- Branch milik **PIC 2 (Aldilah)**: `feat/api-diagnose`, `feat/api-kasus-rag`, `feat/pdf-generator`, `content/kasus-ketenagakerjaan`.
- Branch milik **PIC 3 (Ihya)**: `chore/repo-vercel-setup`, `content/kasus-perdata-konsumen`, `content/preseden-sipp-darurat`, `feat/darurat-tentang`.

### Cara Cepat Melanjutkan Pekerjaan PIC 1 di Sesi AI Berikutnya
Cukup berikan perintah singkat ini ke AI agent mana pun:
> *"Baca `AGENTS.md`, `SKILL.md`, `Handsoffai.md`, `DESIGN.md` (atau `REKOMENDASI-DESIGN-MD.md`), dan `Jobdesk.md`. Saya adalah **Eko (PIC 1)**. Lanjutkan tugas PIC 1 pada **Fase [1 / 2 / 3 / 4]** yang belum dicentang, manfaatkan MCP `21st` dan skill `unslop` sesuai `SKILL.md` untuk menjaga kualitas UI, lalu catat progres lengkap beserta tanggal di `Handsoffai.md`."*
