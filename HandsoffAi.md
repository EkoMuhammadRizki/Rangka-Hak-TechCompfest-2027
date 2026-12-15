# Handsoffai.md — Dokumen Estafet Konteks & Log Progres Lintas Model AI (Rangka Hak)

Dokumen ini dibuat agar pengerjaan sistem **Rangka Hak (Techcomfest 2027)** dapat dilanjutkan dengan mulus di **model atau agent AI mana pun** (Claude Code, Google Antigravity, OpenCode, Cursor, Codex, ChatGPT, atau Gemini) tanpa kehilangan konteks, keputusan arsitektur, maupun jejak perubahan file.

> **ATURAN WAJIB UNTUK SETIAP MODEL AI & ANGGOTA TIM:**
> 1. **Baca file ini, `AGENTS.md`, `Jobdesk.md`, dan `SKILL.md` terlebih dahulu** sebelum mengeksekusi tugas baru.
> 2. **Setiap selesai membuat atau mengubah apa pun**, wajib menambahkan catatan progres baru di bagian **"RIWAYAT PROGRES KERJA (LOG KRONOLOGIS)"** (entri terbaru ditaruh paling atas) dengan mencantumkan **Hari, Tanggal, Bulan, Tahun, Jam, Nama Model AI, Nama PIC, Rincian File yang Dibuat/Diubah, dan Langkah Selanjutnya** secara jelas dan rinci.
> 3. Sinkronkan juga ringkasan sesi ke `.ai/HANDOFF.md` agar kompatibel dengan protokol global mesin lokal.

---

## 1. Snapshot Konteks Proyek Saat Ini

- **Nama Proyek:** Rangka Hak (*"Peta hak dalam 60 detik untuk warga yang tidak tahu cara mulai"*)
- **Kompetisi & Sub-Tema:** Techcomfest 2027 — Sub-Tema 1: *Smart Governance & Public Service* (SDG 16 Target 16.3: Akses Keadilan)
- **Dokumen Sumber Utama:** `Rangka-Hak-Brief-PRD-Techcomfest-2027.md` (konversi lengkap dari PDF PRD 44 halaman)
- **Tim Pengembang:**
  - **PIC 1 — Eko** (Role A): UI/UX Designer & Frontend Lead (`DESIGN.md`, Figma, Next.js Pages, `components/ui/`, React Flow `PetaHak`, `NodeDetail`, Framer Motion, audit `/unslop`).
  - **PIC 2 — Aldilah** (Role B): Backend, AI/RAG Engine & PDF Document Builder Lead (`/api/diagnose`, `/api/kasus/[id]`, `/api/surat/[id]/generate`, Gemini 1.5 Flash + Zod + fallback, `rag.ts`, `decision-tree.ts`, `pdf.ts`, konten JSON `phk-sepihak` & `kerja-tak-dibayar`).
  - **PIC 3 — Ihya** (Role C): Legal Data Researcher, Fullstack Support, DevOps & Demo Producer (GitHub + Vercel CI/CD, konten JSON `kos-gusur`, `order-online`, `hutang-teman`, seed `preseden-sipp.json`, `darurat.json`, halaman `/darurat` & `/tentang` + `<Disclaimer />`, survei 30 responden, video demo 3.5 menit).
- **Status Codebase Saat Ini (per 15 Desember 2026 — 18:12 WIB):**
  - Fase **Inisialisasi Pondasi Dokumentasi, Aturan AI, & Anti-Slop Tooling SELESAI**.
  - **SELURUH TUGAS FRONTEND & DESIGN SYSTEM PIC 1 (Eko — Fase 1 s.d. Fase 4) SELESAI 100%!**
  - Aplikasi **Next.js 14.2.35 App Router + TypeScript strict + Tailwind CSS 3** telah ter-scaffold, lulus `tsc --noEmit` (0 error, 0 tipe `any`) dan `next build` (7 halaman produksi berhasil terbangun tanpa warning ESLint).
  - File **`DESIGN.md`** resmi sudah terpasang di root workspace (berbasis struktur editorial gelap `resend` + token Dark Editorial Amber `#F59E0B` & komponen Rangka Hak).
  - Seluruh 6 route UI (`/`, `/mulai`, `/kasus/[id]`, `/surat/[kasusId]/[suratId]`, `/darurat`, `/tentang`) sudah berfungsi interaktif penuh *end-to-end* untuk 5 kasus + 5 template surat + 3 situasi Mode Darurat menggunakan mekanisme **API-first + deterministic fallback** (begitu PIC 2 selesai membuat `/api/diagnose`, `/api/kasus/[id]`, dan `/api/surat/[id]/generate`, UI PIC 1 otomatis memakainya tanpa perlu rombak kode!).

---

## 2. Checklist Urutan Langkah Berikutnya (Untuk Dilanjutkan Model AI Selanjutnya — Fokus PIC 2 & PIC 3)

- [x] **Langkah 1 — Pasang `DESIGN.md` (`PIC 1`):** Selesai dipasang & dikustomisasi di `DESIGN.md`.
- [x] **Langkah 2 — Scaffold Next.js 14 & Seluruh Halaman UI (`PIC 1`):** Selesai (`next@14.2.35`, Tailwind tokens, React Flow `PetaHak`, `NodeDetail`, `FormSurat` Live Preview A4, `EmergencyButton`, `Disclaimer`, lulus `21st check` + `unslop` + `next build`).
- [ ] **Langkah 3 — Backend AI, RAG & PDF Server Engine (`PIC 2 — Aldilah`):**
  - Instal `@google/generative-ai`, `zod`, dan `@react-pdf/renderer` (atau `pdf-lib`).
  - Bangun `lib/schema.ts`, `lib/ai.ts`, `lib/rag.ts`, `lib/decision-tree.ts`, dan `lib/pdf.ts`.
  - Bangun 3 API Routes sesuai kontrak di `Jobdesk.md` Bagian 3: `POST /api/diagnose`, `GET /api/kasus/[id]`, dan `POST /api/surat/[id]/generate` (binary `application/pdf`), ditambah middleware rate-limit `10 req/menit/IP`.
- [ ] **Langkah 4 — File JSON Hukum Statis, Seed SIPP MA & DevOps (`PIC 3 — Ihya` & `PIC 2`):**
  - Ekstrak & perkaya data kurasi ke folder `data/kasus/*.json` (5 kasus), `data/surat/*.json` (5 surat), `data/preseden-sipp.json` (30–50 putusan SIPP MA), `data/darurat.json`, dan `data/sample-personas.json`.
  - Git dan GitHub sudah siap. Sisanya: hubungkan Vercel auto-deploy, rekap hasil survei 30 responden, dan produksi video demo 3.5 menit.

---

## 3. Template Entri Baru (Copy-Paste untuk Sesi Berikutnya)

```markdown
### [Hari, DD Bulan YYYY — HH:MM WIB] — [Nama Model/Agent AI] — [PIC: Eko / Aldilah / Ihya]
**Judul Sesi:** <Ringkasan singkat pekerjaan>

1. **Konteks & Permintaan User:**
   - ...
2. **Rincian Apa Saja yang Dibuat / Diubah / Diinstal:**
   - `path/ke/file` — <penjelasan rinci isi dan perubahan>
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - ...
4. **Status & Verifikasi:**
   - ...
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - ...
```

---

## 4. RIWAYAT PROGRES KERJA (LOG KRONOLOGIS)

### [Selasa, 15 Desember 2026 — 22:14 WIB] — Claude Code (Opus 5.5) — [PIC 1: Eko]
**Judul Sesi:** Push repo ke GitHub dan serah terima ke PIC 2 dan PIC 3

1. **Konteks & Permintaan User:**
   - Pekerjaan PIC 1 selesai. Eko meminta kode dan semua dokumen `.md` di-push sebagai pedoman PIC 2 dan PIC 3.
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - Remote `origin` diarahkan ke https://github.com/EkoMuhammadRizki/Rangka-Hak-TechCompfest-2027 (branch `main`).
   - `HandsoffAi.md` — entri ini dan status Git di Langkah 4.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - `.ai/` tetap lokal di mesin Eko. Di hasil clone, `HandsoffAi.md` menjadi catatan serah terima utama.
4. **Status & Verifikasi:**
   - Tidak ada perubahan kode. Pencarian pola API key umum di file yang ter-track tidak menemukan apa pun.
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - PIC 2 (Aldilah): mulai dari `PANDUAN-PIC-2.md`.
   - PIC 3 (Ihya): mulai dari `Jobdesk.md` bagian 4.2. Vercel belum dihubungkan; pasal, angka preseden, dan nomor telepon LBH/darurat belum diverifikasi.

---

### [Selasa, 15 Desember 2026 — 19:48 WIB] — Claude Code (Opus 5.5) — [PIC 1: Eko]
**Judul Sesi:** Blok warna per kasus, latar denah, splash screen, dan persiapan repo GitHub

1. **Konteks & Permintaan User:**
   - Latar hitam polos dinilai terlalu gelap dan datar. User meminta warna yang beragam, splash screen, lalu push ke GitHub beserta dokumen agar PIC 2 bisa melanjutkan.
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - **Dibuat:** `app/tema.css` (9 tema warna dan animasi splash), `components/LatarPeta.tsx` (denah jalan), `components/SplashScreen.tsx`, `PANDUAN-PIC-2.md` (kontrak API dan urutan kerja PIC 2).
   - **Diubah:** `tailwind.config.ts` dan `app/globals.css` (token kini berupa variabel CSS), `app/layout.tsx`, semua halaman di `app/`, komponen landing, `PetaHak`, `NodeDetail`, `RuteMini`, `FormSurat`, `EmergencyButton`, `Footer`, `RangkaHakLogo`, `ui/Button`.
   - **Dokumen:** `DESIGN.md` v3, `AGENTS.md` bagian 5.2, tautan di `README.md`.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Dark mode `#0A0A0B` diganti blok warna atas permintaan Eko. Satu kasus satu warna di semua halaman.
   - Halaman Mulai berganti warna mengikuti kasus yang terbaca dari cerita.
   - Splash muncul sekali per sesi dan dilewati di `/darurat`.
   - `.ai/` tidak ikut repo karena ada di gitignore global mesin ini.
4. **Status & Verifikasi:**
   - `tsc --noEmit` dan `next build` lolos. Enam route dicek di 1440px dan 375px tanpa geser horizontal.
   - Kontras teks utama, sekunder, redup, dan aksen dihitung minimal 4,5:1 di tiap tema.
   - Lighthouse belum diukur.
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - PIC 2: ikuti `PANDUAN-PIC-2.md`.
   - PIC 3: verifikasi pasal, angka preseden, dan nomor telepon LBH/darurat.

---

### [Selasa, 15 Desember 2026 — 19:16 WIB] — Claude Code (Opus 5.5) — [PIC 1: Eko]
**Judul Sesi:** Redesain UI "Berkas yang distabilo" untuk menghapus kesan AI slop

1. **Konteks & Permintaan User:**
   - Desain sebelumnya dinilai masih AI slop dan kaku. User meminta tampilan yang lebih interaktif dan animatif, dengan bantuan unslop, MCP 21st, dan MCP designmd.
2. **Rincian Apa Saja yang Dibuat / Diubah / Dihapus:**
   - **Dibuat:** `components/landing/HeroBerkas.tsx` (tumpukan berkas yang bisa digeser), `AngkaRiset.tsx`, `IndeksKasus.tsx`, `AlurSurat.tsx` (cerita menjadi peta lalu surat saat scroll); `components/RuteMini.tsx`, `components/Garis.tsx` (garis yang tergambar sendiri), `components/MotionProvider.tsx`; `lib/berkas.ts`, `lib/fakta.ts` (deteksi fakta untuk stabilo), `lib/rute.ts`.
   - **Ditulis ulang:** semua halaman di `app/`, `app/layout.tsx`, `components/PetaHak.tsx`, `NodeDetail.tsx`, `SimulatorHasilCard.tsx`, `FormSurat.tsx`, `EmergencyButton.tsx`, `Navbar.tsx`, `Footer.tsx`, `Disclaimer.tsx`, `RangkaHakLogo.tsx`, dan `DESIGN.md` (v2).
   - **Disesuaikan:** `app/globals.css`, `tailwind.config.ts`, `components/ui/Button.tsx` (varian `danger` diganti `light`), `components/ui/Input.tsx`, `lib/utils.ts`, `lib/frontend-data.ts`, `AGENTS.md` (token text-muted), `package.json` (+2 paket `@fontsource-variable`).
   - **Dihapus:** `components/InteractiveHeroStage.tsx`, `components/ui/SpotlightCard.tsx`.
   - **Bug diperbaiki:** font Inter tampil sebagai Arial; warna teks tombol dihapus twMerge; fallback diagnosa salah mengenali cerita toko online; Alt+D membuka dua modal; hasil cetak surat kosong dari tab Form.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Palet, pasangan font, stack, dan 5 kasus tidak berubah. Stabilo amber hanya untuk fakta penting. Aturan lengkap ada di `DESIGN.md`.
   - `text-muted` menjadi `#8F8F89` karena `#6B6B66` gagal kontras AA.
   - Pola scroll mengacu pada https://21st.dev/@boudjadjasamira/components/story-scroll, ditulis ulang dengan framer-motion tanpa GSAP.
   - Desain lama disimpan di `.ai/backup-desain-2026-12-15/`.
4. **Status & Verifikasi:**
   - `tsc --noEmit` lolos. `next build` lolos sebelum perbaikan cetak terakhir (satu kelas CSS). Enam route dicek di 1440px dan 375px.
   - Cetak surat kos/somasi menghasilkan 2 halaman A4 terisi. Empat template lain belum dicetak.
   - `21st check` hanya dijalankan pada cuplikan kode. Lighthouse belum diukur. Belum di-commit (belum ada git).
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - Restart `npm run dev`, lalu ukur Lighthouse.
   - PIC 2: tiga API route belum ada; tombol unduh PDF sementara memakai dialog cetak browser.
   - PIC 3: verifikasi angka preseden dan nomor telepon LBH/darurat di `lib/frontend-data.ts` dan `app/tentang/page.tsx`.
   - `components/ui/Card.tsx` dan `Skeleton.tsx` kini tidak dipakai; putuskan dipakai atau dihapus.

---

### [Selasa, 15 Desember 2026 — 18:12 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Implementasi Penuh Bagian PIC 1 (Eko): `DESIGN.md`, Scaffolding Next.js 14.2.35, Seluruh Komponen UI, Halaman `/`, `/mulai`, Peta Hak React Flow `/kasus/[id]`, Generator Surat Live Preview A4 `/surat/...`, Mode Darurat, serta Audit `21st check` & `unslop`

1. **Konteks & Permintaan User:**
   - Menggarap secara tuntas seluruh porsi pekerjaan **PIC 1 (Eko — UI/UX Designer & Frontend Lead)** sesuai `Jobdesk.md` (Fase 1 s.d. Fase 4), menggunakan `DESIGN.md`, MCP `21st`, MCP `designmd`, dan skill `unslop` agar tampilan berkarakter Dark Editorial dan 100% bebas *AI slop*.

2. **Rincian Apa Saja yang Dibuat / Diubah / Diinstal (15 Desember 2026):**
   - **Dibuat & Dikustomisasi — `DESIGN.md` (Root Project):**
     - Diunduh dari template open-source `getdesign` (`resend`) lalu dikustomisasi penuh ke sistem desain **Rangka Hak Dark Editorial** (`#0A0A0B` canvas, `#141418` raised, `#1C1C22` overlay, `#2B2B33` / `#3F3F4A` hairline borders, `#F5F5F0` off-white ink, `#F59E0B` Amber accent, `#EF4444` Merah Darurat, `#FAF9F5` lembar kertas A4, pasangan font `Playfair Display` + `Inter` + `Times New Roman` untuk surat, serta spesifikasi `PetaHak`, `NodeDetail`, `EmergencyButton`, dan `FormSurat`).
   - **Dibuat — Konfigurasi Proyek Next.js 14 (`package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`, `.eslintrc.json`, `.env.example`):**
     - Menggunakan **`next@14.2.35`** (rilis patch keamanan terbaru Next.js 14 agar lolos validasi deploy Vercel), `typescript` (`strict: true`, nol tipe `any`), `tailwindcss@3`, `reactflow@11`, `@dagrejs/dagre`, `framer-motion@11`, `lucide-react`, `class-variance-authority`, `clsx`, dan `tailwind-merge`.
     - Menetapkan skala token warna dan ukuran tipografi (`text-display-lg` 56px, `text-display-md` 42px, `text-display-sm` 36px, `text-btn` 15px, `text-caption` 13px) di `tailwind.config.ts`.
   - **Dibuat — Layer Kontrak Tipe, Session Storage & Data Kurasi Frontend (`lib/utils.ts`, `lib/types.ts`, `lib/session.ts`, `lib/frontend-data.ts`):**
     - Menyusun interface TypeScript ketat untuk 5 kasus, 5 template surat, payload diagnosa, sesi `localStorage['rangka-hak:sesi']`, dan 3 skenario darurat.
     - Menyediakan data terkurasi lengkap untuk **5 kasus utama** (`kos-gusur`, `phk-sepihak`, `order-online`, `hutang-teman`, `kerja-tak-dibayar`), **5 template surat resmi** (`somasi`, `teguran`, `pengaduan`, `kuasa`, `mediasi`), **3 contoh cepat persona** (Bayu, Nadira, Dimas), **3 panduan Mode Darurat 60 Detik**, serta fungsi `fallbackDiagnoseClient` sehingga UI sudah berjalan 100% interaktif dan otomatis tersambung ke endpoint API PIC 2 begitu tersedia.
   - **Dibuat — Komponen UI Primitif & Global (`app/globals.css`, `app/layout.tsx`, `components/ui/Button.tsx`, `components/ui/Card.tsx`, `components/ui/Input.tsx`, `components/ui/Skeleton.tsx`, `components/Navbar.tsx`, `components/Footer.tsx`, `components/Disclaimer.tsx`, `components/EmergencyButton.tsx`):**
     - Memuat Google Fonts `Playfair Display` + `Inter` (`display: 'swap'`).
     - Menambahkan stylesheet `@media print` A4 (`margin: 2.5cm`) di `app/globals.css` dan dark theme override untuk kontrol/minimap React Flow.
     - Membangun tombol & modal layar penuh **Mode Darurat 60 Detik** (`EmergencyButton.tsx` & `EmergencyGuideView`) dengan dukungan tombol `Escape` dan link panggilan langsung `tel:`.
   - **Dibuat — Halaman Landing (`app/page.tsx`) & Input Masalah (`app/mulai/page.tsx`):**
     - Landing page mengusung *Asymmetric Editorial Split Hero* dengan cuplikan rute Peta Hak nyata di sisi kanan, 3 kartu statistik riset (`tabular-nums`), grid asimetris 5 kasus, 3 langkah cara kerja bernomor `01–03`, dan `<Disclaimer />`.
     - Halaman `/mulai` memiliki 3 tombol persona contoh cepat, textarea 10–1.500 karakter dengan penghitung live, pemanggilan `POST /api/diagnose` + fallback, kartu pertanyaan klarifikasi satu alur (tanpa chat bubble), penanganan kasus luar cakupan ke LBH, dan penyimpanan `localStorage['rangka-hak:sesi']`.
   - **Dibuat — Modul Inti Peta Hak (`components/PetaHak.tsx`, `components/NodeDetail.tsx`, `components/SimulatorHasilCard.tsx`, `app/kasus/[id]/page.tsx`):**
     - Kanvas React Flow + auto-layout `@dagrejs/dagre` (`LR` horizontal di desktop, otomatis `TB` vertikal di layar `< 768px`) + animasi masuk Framer Motion stagger **150ms per node** + bar tombol langkah cepat untuk aksesibilitas keyboard & layar `375px`.
     - Side panel slide-in `NodeDetail.tsx` (`420px`) menampilkan alasan langkah, kartu terjemahan UU/Pasal bergaris kiri Amber, daftar bukti yang perlu disiapkan, serta CTA ke halaman pembuat surat.
     - Kartu `SimulatorHasilCard.tsx` menampilkan stacked bar proporsi preseden SIPP MA beserta keterangan transparansi sampel kurasi.
   - **Dibuat — Generator Surat & Halaman Pendukung (`components/FormSurat.tsx`, `app/surat/[kasusId]/[suratId]/page.tsx`, `app/darurat/page.tsx`, `app/tentang/page.tsx`):**
     - Split-screen form dinamis di kiri + **Pratinjau Kertas A4 Fisik (`#FAF9F5`, Times New Roman 12pt)** secara real-time di kanan (dilengkapi tab switcher di mobile dan tombol *"Isi contoh cepat"*).
     - Memanggil `POST /api/surat/[id]/generate` (siap untuk binary PDF dari PIC 2) dengan fallback cetak/simpan PDF A4 browser bernama `surat-[suratId]-[kasusId]-[tanggal].pdf`.
   - **Diubah — `Jobdesk.md`:**
     - Menandai selesai (`[x]`) seluruh butir pekerjaan PIC 1 (Eko) pada Fase 1, Fase 2, Fase 3, dan Fase 4.1–4.2.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Menerapkan pola **API-first with graceful fallback** pada `/mulai`, `/kasus/[id]`, dan `/surat/[kasusId]/[suratId]` sehingga aplikasi sudah bisa didemokan penuh hari ini juga, sekaligus **tidak menyentuh folder `app/api/`** agar PIC 2 (Aldilah) bebas bekerja tanpa konflik Git.
   - Meng-upgrade Next.js dari `14.2.15` ke `14.2.35` untuk menutup peringatan kerentanan keamanan Next.js 14 sebelum deploy ke Vercel.
   - Menjalankan *Double Audit* MCP `21st check` (0 error, memperbaiki skala token tipografi di `tailwind.config.ts`) dan aturan 9-pass `unslop` (menghapus animasi `width` pada bar chart dan menjaga *quiet chrome* dengan satu titik fokus per layar).

4. **Status & Verifikasi:**
   - `npm run typecheck` (`tsc --noEmit`): **LULUS (0 error, 0 tipe `any`)**.
   - `npm run build` (`next build` Next.js 14.2.35): **LULUS (7/7 halaman berhasil dikompilasi, 0 warning/error ESLint)**.
   - Status Git: Belum diinisialisasi / belum di-commit sesuai protokol user.

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - **Untuk PIC 2 (Aldilah):** Bangun backend `app/api/diagnose/route.ts` (Gemini 1.5 Flash + Zod + retry + fallback), `app/api/kasus/[id]/route.ts`, dan `app/api/surat/[id]/generate/route.ts` (`@react-pdf/renderer` / `pdf-lib`) + middleware rate-limit 10 req/menit/IP sesuai kontrak di `Jobdesk.md` Bagian 3.
   - **Untuk PIC 3 (Ihya):** Setup GitHub + Vercel CI/CD, lengkapi file JSON statis di folder `data/` (`data/kasus/*.json`, `data/surat/*.json`, `data/preseden-sipp.json`, `data/darurat.json`), rekap hasil survei 30 responden, dan siapkan rekaman video demo 3.5 menit.

---

### [Selasa, 15 Desember 2026 — 17:47 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Pembuatan `SKILL.md` sebagai Dokumentasi Resmi MCP Servers & GitHub Skills untuk Seluruh Anggota Tim (PIC 1, PIC 2, PIC 3)

1. **Konteks & Permintaan User:**
   - Membuat satu file `SKILL.md` di root proyek yang mendokumentasikan seluruh MCP server (`21st`, `designmd`) dan GitHub repo skills (`heydamir/unslop`, `getdesign` / `awesome-design-md`) supaya PIC selanjutnya (**PIC 2 Aldilah** & **PIC 3 Ihya**) serta model AI yang mereka gunakan mengetahui daftar tool, cara pasang yang aman di mesin masing-masing, dan alur pemakaiannya.

2. **Rincian Apa Saja yang Dibuat / Diubah (15 Desember 2026):**
   - **Dibuat — `SKILL.md` (Root Project):**
     - Menyajikan tabel pemetaan *"Siapa Memakai Apa"* untuk PIC 1 (Eko), PIC 2 (Aldilah), dan PIC 3 (Ihya).
     - Mendokumentasikan GitHub skill **`unslop`** (`https://github.com/heydamir/unslop.git`) yang sudah tersedia di `.agents/skills/unslop/` dalam repo ini, lengkap dengan perintah instalasi plugin Claude Code (`claude plugin install unslop@heydamir`) dan global Antigravity untuk komputer anggota tim lainnya.
     - Mendokumentasikan CLI open-source **`getdesign`** (`VoltAgent/awesome-design-md`).
     - Mendokumentasikan konfigurasi **MCP `21st`** (`find`, `show`, `create`, `check`, `more`) dan **MCP `designmd`** (`search_design_kits`, `list_popular_kits`, `list_tags`, `get_design_kit`, `download_design_kit`) untuk Claude Code & Google Antigravity **menggunakan placeholder API key** (disertai peringatan keamanan agar API key asli hanya dipasang di *user scope* lokal dan tidak pernah masuk ke Git publik).
     - Menetapkan 4 langkah *Standard UI Anti-Slop Workflow* (Baca Konteks → `21st find` → Implementasi Token Rangka Hak → Double Audit `21st check` + `unslop`).
   - **Diubah — `AGENTS.md`, `Jobdesk.md`, `README.md`, `Handsoffai.md`, & `.ai/HANDOFF.md`:**
     - Menambahkan `SKILL.md` ke daftar bacaan wajib AI agent, struktur folder `README.md`, template prompt lanjutan PIC 1 di `Jobdesk.md`, serta mencatat log sesi ini secara rinci.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Menempatkan `SKILL.md` di root folder (sejajar dengan `AGENTS.md`, `Jobdesk.md`, dan `Handsoffai.md`) agar langsung terlihat oleh anggota tim saat membuka repositori GitHub, tanpa menimpa `.agents/skills/unslop/SKILL.md`.

4. **Status & Verifikasi:**
   - `SKILL.md` selesai dibuat dan seluruh referensi antar-dokumen telah tersinkronisasi tanpa kebocoran kredensial.

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya (Fokus PIC 1 — Eko):**
   - Lanjutkan **Fase 1 milik PIC 1 di `Jobdesk.md`**: pasang `DESIGN.md` di root folder, scaffold Next.js 14 App Router + TypeScript + Tailwind CSS 3 beserta token Dark Editorial Amber, dan bangun komponen dasar `components/ui/`.

---

### [Selasa, 15 Desember 2026 — 17:45 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Konfigurasi & Verifikasi MCP Server `21st` (21st.dev UI Components) dan `designmd` (`designmd-mcp`), serta Proteksi `.gitignore`

1. **Konteks & Permintaan User:**
   - Menghubungkan MCP client ke **21st.dev** (`https://21st.dev/api/mcp`) beserta autentikasi `x-api-key` dan memverifikasi daftar tools (`find`, `show`, `create`, `check`, `more`) agar pencarian komponen UI rapi dan bebas *AI slop*.
   - Menghubungkan MCP client ke **DESIGN.md** (`npx -y designmd-mcp`) agar agent dapat langsung mencari katalog template `DESIGN.md`.

2. **Rincian Apa Saja yang Dibuat / Diubah / Diinstal (15 Desember 2026):**
   - **Diubah — Konfigurasi Global Google Antigravity (`C:\Users\ekomu\.gemini\config\mcp_config.json`):**
     - Menambahkan server **`21st`** menggunakan bridge Streamable HTTP `npx -y mcp-remote https://21st.dev/api/mcp --header "x-api-key: 21st_sk_ef59...5e1e"` (mengikuti pola resmi `StitchMCP` di Antigravity sehingga custom header `x-api-key` terkirim dengan stabil).
     - Menambahkan server **`designmd`** menggunakan `npx -y designmd-mcp` dengan env `DESIGNMD_API_KEY` (saat ini berisi placeholder `dk_your-key-here`; tools publik `search_design_kits`, `list_popular_kits`, dan `list_tags` sudah langsung berfungsi tanpa key, sedangkan `get_design_kit` & `download_design_kit` dapat dipakai setelah user mengganti key asli dari `designmd.ai`).
     - Mempertahankan konfigurasi `StitchMCP` yang sudah ada sebelumnya tanpa perubahan.
   - **Diubah — Konfigurasi Global Claude Code (`C:\Users\ekomu\.claude.json` via `claude mcp add --scope user`):**
     - Menambahkan HTTP MCP **`21st`** (`https://21st.dev/api/mcp`, status terverifikasi `√ Connected` di `claude mcp list`).
     - Menambahkan Stdio MCP **`designmd`** (`cmd /c npx -y designmd-mcp`).
   - **Diverifikasi — Handshake & `tools/list` Kedua MCP:**
     - **`21st` (`v0.1.1`)** mengembalikan HTTP 200 dengan 5 tools: `find`, `show`, `create`, `check`, dan `more`.
     - **`designmd` (`v0.1.0` / pkg `0.2.1`)** mengembalikan 7 tools: `search_design_kits`, `get_design_kit`, `download_design_kit`, `upload_design_kit`, `delete_design_kit`, `list_popular_kits`, dan `list_tags`.
   - **Dibuat — `.gitignore` (Root Project):**
     - Memblokir `.env*`, `.mcp.json`, `mcp_config.json`, `.claude/settings.local.json`, `node_modules/`, dan `.next/` sejak hari pertama untuk mencegah kebocoran API key ke repositori publik GitHub (mitigasi Risiko R3 PRD). API key asli **tidak** ditulis di file proyek mana pun (hanya di global user config mesin lokal).
   - **Diubah — `Jobdesk.md`:**
     - Menambahkan petunjuk pemanfaatan MCP `designmd` dan MCP `21st` (`find` & `check`) pada Fase 1 milik PIC 1 (Eko).

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Menyimpan kredensial MCP di *user-scope* (`~/.gemini/config/mcp_config.json` & `~/.claude.json`), **bukan** di dalam folder repositori proyek, serta menyensor key di log handoff agar 100% aman saat repo dipublikasikan untuk penilaian juri Techcomfest 2027.
   - *Catatan Pemakaian Antigravity:* Mulai percakapan/reload MCP panel (**Additional Options `...` > MCP Servers**) agar Language Server Antigravity memuat daftar tools `21st` dan `designmd` ke sesi aktif.

4. **Status & Verifikasi:**
   - Kedua MCP server aktif dan terverifikasi; `.gitignore` sudah terpasang di root workspace.

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya (Fokus PIC 1 — Eko):**
   - Mulai sesi baru (atau refresh MCP Servers) agar tools `21st` dan `designmd` langsung muncul di daftar tool aktif agent, lalu kerjakan **Fase 1 di `Jobdesk.md`** (pasang `DESIGN.md`, scaffold Next.js 14 + Tailwind tokens, dan bangun `components/ui/`).

---

### [Selasa, 15 Desember 2026 — 17:41 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Pemisahan Pembagian Jobdesk dari `README.md` ke `Jobdesk.md` & Penyusunan Playbook Eksekusi Bertahap Khusus PIC 1 (Eko)

1. **Konteks & Permintaan User:**
   - Memisahkan seluruh rincian pembagian jobdesk tim keluar dari `README.md` ke dalam file tersendiri bernama `Jobdesk.md`.
   - Merancang `Jobdesk.md` agar memudahkan model AI berikutnya melanjutkan pengerjaan secara bertahap fokus pada porsi **PIC 1 (Eko — UI/UX Designer & Frontend Lead)**.

2. **Rincian Apa Saja yang Dibuat / Diubah (15 Desember 2026):**
   - **Dibuat — `Jobdesk.md` (Root Project):**
     - Memuat tabel pembagian peran 3 anggota tim (**PIC 1 Eko**, **PIC 2 Aldilah**, **PIC 3 Ihya**) beserta pemegang keputusan akhir masing-masing.
     - Menyusun **Playbook Eksekusi Bertahap — Khusus PIC 1 (Eko)** dalam 4 fase berurutan (Fase 1: `DESIGN.md`, Tailwind Tokens, Font `Playfair Display` + `Inter`, `components/ui/`; Fase 2: Halaman `/` & `/mulai` + audit `/unslop`; Fase 3: Visualisasi React Flow `PetaHak.tsx`, Dagre layout, animasi stagger 150ms, `NodeDetail.tsx`, & halaman `/kasus/[id]`; Fase 4: Form & Live Preview A4 `FormSurat.tsx` di `/surat/[kasusId]/[suratId]`, uji `375px`, & audit `/unslop` final).
     - Menyediakan **Kontrak Data & Integrasi Antar-PIC** (`DiagnoseResponse`, schema `GET /api/kasus/[id]`, dan payload PDF `POST /api/surat/[id]/generate`) sehingga PIC 1 dapat membangun seluruh UI dengan mock data tanpa menunggu backend PIC 2 selesai.
     - Menyertakan checklist koordinasi PIC 2 & PIC 3, konvensi branch Git per PIC, serta template prompt cepat untuk melanjutkan pekerjaan PIC 1 di sesi AI berikutnya.
   - **Diubah — `README.md`:**
     - Menghapus seluruh rincian pembagian jobdesk per PIC dari `README.md` agar `README.md` tetap bersih sebagai dokumentasi publik repositori (penjelasan sistem, masalah & tujuan, kebutuhan pembangunan sistem, cara menjalankan proyek, daftar singkat tim pengembang + tautan ke `Jobdesk.md`, dan disclaimer hukum).
   - **Diubah — `AGENTS.md`, `Handsoffai.md`, & `.ai/HANDOFF.md`:**
     - Menambahkan `Jobdesk.md` ke daftar dokumen bacaan wajib agent sebelum mulai mengoding serta mencatat log perubahan sesi ini secara rinci.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Menetapkan kontrak TypeScript interface sementara di `Jobdesk.md` Bagian 3 agar pengerjaan frontend PIC 1 bersifat *non-blocking* terhadap backend PIC 2 dan riset JSON PIC 3.

4. **Status & Verifikasi:**
   - `Jobdesk.md` telah dibuat dan `README.md` telah dirapikan. Belum ada git commit (menunggu inisialisasi repo sesuai instruksi user).

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya (Fokus PIC 1 — Eko):**
   - Mulai **Fase 1 di `Jobdesk.md`**: pasang `DESIGN.md` (`npx getdesign add resend` + token override dari `REKOMENDASI-DESIGN-MD.md`), scaffold Next.js 14 + Tailwind tokens, dan bangun `components/ui/`, `<EmergencyButton />`, serta `<Disclaimer />`.

---

### [Selasa, 15 Desember 2026 — 17:26 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Pembacaan Penuh PRD Techcomfest 2027, Pembuatan Dokumen Pondasi (`AGENTS.md`, `REKOMENDASI-DESIGN-MD.md`, `README.md`, `Handsoffai.md`, `.ai/HANDOFF.md`), dan Instalasi Repositori Anti-Slop `unslop`

1. **Konteks & Permintaan User:**
   - Membaca dan memahami secara menyeluruh dokumen PRD `Rangka-Hak-Brief-PRD-Techcomfest-2027.md` (864 baris) untuk persiapan penggarapan sistem **Rangka Hak**.
   - Membuat `AGENTS.md` sebagai batasan keras sistem, arsitektur, dan aturan kerja AI agent.
   - Membuat `Handsoffai.md` (beserta sinkronisasi `.ai/HANDOFF.md`) agar konteks pekerjaan mudah dioper ke model AI lain dengan pencatatan progres rinci lengkap beserta tanggal, bulan, dan tahun.
   - Memberikan rekomendasi `DESIGN.md` open-source yang paling cocok dengan sistem Rangka Hak agar mudah dicari dan dipasang dari katalog open-source template `DESIGN.md`.
   - Membuat `README.md` komprehensif yang menjelaskan sistem Rangka Hak, tujuan, masalah yang diselesaikan, seluruh kebutuhan teknis/data untuk membangun sistem, serta pembagian jobdesk untuk 3 orang: **Eko (PIC 1)**, **Aldilah (PIC 2)**, dan **Ihya (PIC 3)**.
   - Menginstal repositori **`unslop`** (`https://github.com/heydamir/unslop.git`) agar saat `DESIGN.md` dipasang dan fitur UI dibangun tidak menghasilkan tampilan *AI slop*.

2. **Rincian Apa Saja yang Dibuat / Diubah / Diinstal (15 Desember 2026):**
   - **Dibuat — `AGENTS.md` (Root Project):**
     - Mengunci posisi produk sebagai *Legal Literacy / Legal First Aid* (bukan *Legal Advice* dan bukan UI chatbot bubble).
     - Mengunci *Hard Scope* hanya pada 5 kasus (`kos-gusur`, `phk-sepihak`, `order-online`, `hutang-teman`, `kerja-tak-dibayar`) dan 3 skenario Mode Darurat.
     - Menetapkan daftar *Scope Freeze* (larangan membuat login/auth, SQL/NoSQL DB eksternal, chat live pengacara, i18n, payment gateway, admin panel, atau scraping SIPP real-time).
     - Mengunci tech stack (Next.js 14 App Router, TypeScript strict tanpa `any`, Tailwind CSS 3 + CVA, React Flow 11 + Dagre, Framer Motion 11, Gemini 1.5 Flash server-only + Zod + retry 1x + fallback persona, `@react-pdf/renderer` / `pdf-lib`, Lucide React, static JSON + `localStorage`).
     - Menetapkan 3 lapis anti-halusinasi pasal hukum (Gemini hanya klasifikasi + klarifikasi; seluruh pasal/UU wajib berasal dari JSON terkurasi) dan kewajiban komponen `<Disclaimer />`.
     - Menetapkan palet warna Dark Editorial (`#0A0A0B`, `#141418`, `#F5F5F0`, aksen Amber `#F59E0B`, merah Darurat `#EF4444`), tipografi `Playfair Display` + `Inter`, daftar haram visual, dan kewajiban audit skill `unslop`.
     - Menyelesaikan 5 inkonsistensi di dokumen PRD asli menjadi ketetapan tunggal (Rate limit 10 req/menit/IP, stagger node 150ms, target Lighthouse Performance ≥ 90 / min 85, target survei min 30 responden, dan pemetaan PIC 1–3).
   - **Dibuat — `REKOMENDASI-DESIGN-MD.md` (Root Project):**
     - Memverifikasi langsung katalog open-source `getdesign` (`npx getdesign list` / `VoltAgent/awesome-design-md` / `getdesign.md` / `designmd.directory`).
     - Merekomendasikan Top 4 slug template open-source: **`resend`** (peringkat 1 — *near-black canvas + oversized editorial serif headlines*), **`suno`** (peringkat 2 — *near-black + warm ivory + editorial serif*), **`linear.app` / `raycast`** (peringkat 3 — *hairline surface layering & side panel*), dan **`claude` / `anthropic`** (peringkat 4 — *editorial reading rhythm*).
     - Menyediakan *Token Override Map* lengkap sesuai PRD Bab 8 serta blok markdown siap copy-paste untuk komponen khusus Rangka Hak (`PetaHak` React Flow Node, `NodeDetail` Side Panel, `EmergencyButton`, dan aturan anti-slop).
     - Sengaja dinamai `REKOMENDASI-DESIGN-MD.md` agar tidak bentrok saat user menjalankan `npx getdesign add resend` yang otomatis menulis `DESIGN.md` di root folder.
   - **Dibuat — `README.md` (Root Project):**
     - Berisi penjelasan lengkap sistem Rangka Hak, korelasi Sub-Tema 1 & SDG 16.3, 4 modul inti + Simulator Hasil, dan 5 kasus MVP.
     - Menjelaskan tujuan sistem serta 5 masalah struktural akses hukum yang diselesaikan (data 80% warga belum akses bantuan hukum, mahalnya biaya konsultasi awal, bahasa pasal yang rumit, keterbatasan LBH, dan ketakutan salah prosedur/dokumen).
     - Merinci semua kebutuhan pembuatan sistem (prasyarat software, library Next.js monorepo, kebutuhan 5 JSON kasus + 5 JSON surat + seed SIPP MA + survei 30 responden, serta alur `DESIGN.md` + `unslop`).
     - Memetakan pembagian jobdesk rinci 3 anggota tim: **PIC 1 Eko** (Role A — UI/UX & Frontend Lead), **PIC 2 Aldilah** (Role B — Backend, AI/RAG & PDF Builder Lead), dan **PIC 3 Ihya** (Role C — Legal Data Researcher, Fullstack Support, DevOps & Video Demo Lead), lengkap dengan disclaimer hukum resmi.
   - **Diinstal — Repositori `unslop` (`https://github.com/heydamir/unslop.git`):**
     - Dipasang ke level project di `.agents/skills/unslop/` (termasuk `SKILL.md`, `references/`, `scripts/`, dan `agents/openai.yaml`) sehingga otomatis terbaca oleh Google Antigravity, Codex, dan OpenCode di workspace ini.
     - Dipasang ke level global Antigravity di `C:\Users\ekomu\.gemini\config\skills\unslop\`.
     - Dipasang sebagai plugin resmi di **Claude Code** melalui marketplace `heydamir/unslop` (`unslop@heydamir`, scope `user`).
     - Folder clone sementara `unslop/` (yang mengandung nested `.git`) telah dibersihkan agar tidak mengganggu `git init` repositori utama nantinya.
   - **Dibuat — `Handsoffai.md` & `.ai/HANDOFF.md`:**
     - Menyimpan dokumentasi estafet konteks dan log rinci bertanggal **15 Desember 2026** sesuai permintaan user dan protokol global mesin.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Memisahkan panduan pemilihan template ke `REKOMENDASI-DESIGN-MD.md` sehingga user bebas mengeksekusi `npx getdesign add <slug>` langsung ke `DESIGN.md`.
   - Menetapkan standar tunggal atas angka-angka PRD yang bervariasi di bagian 6 `AGENTS.md` supaya model AI berikutnya tidak bingung saat menulis middleware rate-limit maupun animasi Framer Motion.
   - Tidak melakukan `git init` atau `git commit` tanpa perintah eksplisit sesuai protokol global komputer user.

4. **Status & Verifikasi:**
   - Seluruh file dokumentasi dan skill telah terverifikasi ada di workspace `c:\File Eko\TechCompfest 2027\`.
   - Status Git: Belum diinisialisasi (`Not a git repository`).

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - Unduh dan sesuaikan `DESIGN.md` di root project menggunakan panduan di `REKOMENDASI-DESIGN-MD.md` (contoh: `npx getdesign add resend`).
   - Scaffold project Next.js 14 App Router + TypeScript + Tailwind CSS 3, pasang dependencies, dan buat struktur folder `app/`, `components/`, `lib/`, serta `data/` sesuai `AGENTS.md`.
