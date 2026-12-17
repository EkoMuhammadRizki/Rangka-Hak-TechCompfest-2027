# AGENTS.md — Batasan Sistem, Arsitektur & Protokol AI (Rangka Hak)

Dokumen ini adalah **sumber kebenaran mutlak (Single Source of Truth)** bagi seluruh AI coding agent (Claude Code, Google Antigravity, OpenCode, Cursor, Codex, dll.) yang bekerja di repositori **Rangka Hak** (Techcomfest 2027 — Sub-Tema 1: Smart Governance & Public Service / SDG 16).

Setiap agent **WAJIB** membaca file ini, `Handsoffai.md`, `.ai/HANDOFF.md`, `Jobdesk.md`, `SKILL.md`, dan `DESIGN.md` (jika sudah tersedia) sebelum menulis atau mengubah satu baris kode pun.

---

## 1. Identitas & Posisi Produk (Non-Negotiable)

- **Nama Sistem:** Rangka Hak (*"Google Maps untuk masalah hukum harian"*).
- **Posisi Hukum:** **Alat Literasi Hukum (*Legal Literacy / Legal First Aid*)**, **BUKAN** pemberi nasihat hukum (*Legal Advice*) dan bukan pengganti pengacara/LBH.
- **Konsep UX:** Sistem navigasi hukum visual berbasis pohon keputusan (*Directed Acyclic Graph* / Flowchart Interaktif) + generator surat hukum PDF A4 + simulator preseden SIPP MA. **DILARANG** membuat UI berbentuk ruang chat / bubble chatbot.
- **Bahasa:** Bahasa Indonesia sepenuhnya (sederhana, manusiawi, tenang, tidak menakut-nakuti, tanpa istilah pasal mentah yang tidak diterjemahkan).

---

## 2. Batasan Cakupan Keras (Hard Scope & Scope Freeze)

### 2.1 Hanya 5 Kasus Utama (DILARANG Menambah Kasus Baru)
MVP dikunci ketat pada **5 slug kategori kasus** berikut:
1. `kos-gusur` — Kos atau kontrakan digusur paksa tanpa pemberitahuan sesuai kontrak.
2. `phk-sepihak` — PHK sepihak / pemutusan kontrak kerja mendadak / pesangon bermasalah.
3. `order-online` — Pembelian online bermasalah (barang tak sampai, rusak, beda deskripsi, penipuan).
4. `hutang-teman` — Hutang pribadi (teman/kerabat/rekan) tidak dibayar.
5. `kerja-tak-dibayar` — Magang, freelance, atau proyek selesai tapi tidak dibayar.

*(Jika input user di luar 5 kategori ini, API wajib mengembalikan `kategori: "lain"` dan mengarahkan user ke LBH terdekat).*

### 2.2 Jalur Paralel Mode Darurat (Hanya 3 Situasi)
Hanya mencakup 3 kartu aksi cepat 60 detik:
1. Ditangkap polisi (hak pendampingan & surat perintah).
2. Kecelakaan di jalan raya.
3. Kehilangan dokumen penting.

### 2.3 Daftar FITUR TERLARANG (Scope Freeze)
Agent **DILARANG KERAS** menginisiasi, menginstal dependency, atau menulis kode untuk fitur berikut:
- Autentikasi / User Account / Login / Signup / NextAuth / Clerk / Supabase Auth.
- Database SQL / NoSQL eksternal (PostgreSQL, MySQL, MongoDB, Prisma, Supabase, Firebase).
- Penyimpanan riwayat kasus user di server (gunakan `localStorage['rangka-hak:sesi']` di sisi client saja).
- Integrasi notifikasi Email atau WhatsApp.
- Live chat dengan pengacara manusia.
- Internasionalisasi (`i18n`) bahasa Inggris atau bahasa daerah.
- Payment gateway / monetisasi berbayar.
- Admin panel / CMS dashboard.
- Scraping real-time ke website SIPP Mahkamah Agung (wajib gunakan seed statis `data/preseden-sipp.json`).
- Custom ML fine-tuning.

---

## 3. Batasan Arsitektur & Tech Stack

Gunakan stack yang telah dikunci berikut tanpa mengganti library inti kecuali atas instruksi eksplisit user:

- **Framework:** Next.js 14 (App Router) + TypeScript (`strict: true`, **DILARANG menggunakan tipe `any`**, gunakan `unknown` + validasi Zod).
- **Styling:** Tailwind CSS 3 + `class-variance-authority` (CVA). Jangan gunakan komponen UI kit berat yang memaksakan tema biru/putih bawaan.
- **Flowchart Engine:** `reactflow` (React Flow 11) + auto-layout `@dagrejs/dagre`.
- **Animasi:** `framer-motion` (Framer Motion 11).
- **AI / LLM:** Dua penyedia berurutan, **hanya dipanggil dari Server Route (`app/api/...`)**. Keputusan Eko 18 Des 2026:
  1. **Groq Cloud** `openai/gpt-oss-120b` (`groq-sdk`) sebagai model utama — paling konsisten, terukur ~1,1 detik.
  2. **Google Gemini** `gemini-3.1-flash-lite` (dipanggil lewat `fetch`, tanpa SDK) sebagai lapis kedua bila Groq gagal atau kuota habis — terukur 1,5–5,7 detik.
  - **Llama 3.3 tidak dapat dipakai.** Diperiksa langsung ke API Groq pada 18 Des 2026: `llama-3.3-70b-versatile` menjawab `model_not_found`, dan daftar model akun hanya memuat keluarga gpt-oss, qwen, allam, dan whisper. Ini batasan akun, bukan pilihan desain. Ganti `MODEL_NAME` di `lib/ai.ts` bila suatu saat aksesnya terbuka.
  - Gemini wajib dipanggil dengan `thinkingConfig: { thinkingBudget: 0 }`. Tanpa itu latensinya menembus 11 detik.
  - `groq-sdk` wajib disetel `maxRetries: 0`. Bawaannya 2, sehingga satu panggilan diam-diam menjadi 3 permintaan HTTP dan pernah membuat latensi produksi mencapai 30 detik.
- **Validasi Schema:** `zod` untuk seluruh request API, output JSON dari LLM, dan struktur file JSON di `data/`.
- **PDF Generator:** `@react-pdf/renderer` atau `pdf-lib` (server-side rendering ke format A4 standar surat hukum Indonesia: Times New Roman 12pt, spasi 1.5, margin 2.5 cm).
- **Icons:** `lucide-react` (ikon garis konsisten, ringan).
- **Data Layer:** File JSON statis terkurasi di dalam folder `data/` (`data/kasus/*.json`, `data/surat/*.json`, `data/preseden-sipp.json`, `data/darurat.json`).

### Struktur Route Wajib
- `/` — Landing page (Hero, 3 statistik riset, grid 5 kasus, 3 langkah cara kerja, disclaimer, tombol Mode Darurat).
- `/mulai` — Input cerita masalah (textarea bebas 10–1.500 karakter + 3 kartu contoh cepat/persona).
- `/kasus/[id]` — Main stage Peta Hak (React Flow + Side Panel `NodeDetail` + timeline estimasi + Simulator Hasil).
- `/surat/[kasusId]/[suratId]` — Form dinamis generator surat + live preview + unduh PDF.
- `/darurat` (serta modal fullscreen dari `EmergencyButton`) — Mode Darurat 60 detik.
- `/tentang` — Penjelasan metodologi, disclaimer hukum lengkap, sumber UU/SIPP, dan kredit tim.
- API Routes:
  - `POST /api/diagnose`
  - `GET /api/kasus/[id]`
  - `POST /api/surat/[id]/generate`

---

## 4. Batasan AI, Anti-Halusinasi & Kepatuhan Hukum

1. **Peran LLM (Groq & Gemini) Dibatasi Ketat:**
   - Kedua model **HANYA** bertugas mengklasifikasikan cerita user ke salah satu dari 5 slug kasus (atau `"lain"`), menghasilkan ringkasan 1–2 kalimat, dan membangkitkan 3–5 pertanyaan klarifikasi jika `confidence < 0.8`.
   - **DILARANG** membiarkan LLM mengarang nomor pasal, ayat, nama UU, atau isi nasihat hukum secara bebas.
2. **Sumber Hukum Hardcoded & Terverifikasi:**
   - Seluruh referensi UU, Pasal, alasan langkah, pohon keputusan (`nodes` & `edges`), dan template surat **WAJIB** berasal dari file JSON kurasi manual di `data/` yang merujuk pada `peraturan.go.id`.
3. **3 Lapis Ketahanan API (`/api/diagnose`):**
   - Lapis 1: System prompt tegas + keluaran JSON terstruktur (Groq `response_format: json_object`, Gemini `responseMimeType: application/json`) + sanitasi input (strip HTML tags, maks 1.500 karakter, anti-prompt-injection).
   - Lapis 2: Validasi `Zod`. Jika output LLM gagal validasi, lakukan **retry maksimal 1 kali**.
   - Lapis 2b: bila Groq gagal, **Gemini** dicoba dalam anggaran waktu yang sama (total 8 detik untuk seluruh percobaan, agar fallback tetap sempat jalan sebelum fungsi Vercel diputus).
   - Lapis 3: **Fallback Pre-cached Persona** (`sample.json` / fallback deterministik) agar demo ke juri **100% tetap berjalan** meskipun kedua penyedia down atau kuota habis.
   - **Transparansi wajib:** respons `/api/diagnose` menyertakan field `mesin` berisi nama penyedia yang benar-benar menjawab, dan ditampilkan ke pengguna lewat `components/LabelMesin.tsx`.
4. **Disclaimer Wajib:**
   - Komponen `<Disclaimer />` wajib tampil secara eksplisit di setiap halaman aplikasi (`/mulai`, `/kasus/[id]`, `/surat/...`, `/darurat`, `/tentang`, serta section khusus di `/`):
     > *"Rangka Hak adalah tool literasi hukum untuk membantu Anda memahami hak dan langkah awal. Rangka Hak bukan pengganti nasihat hukum dari pengacara. Untuk kasus dengan risiko tinggi (ancaman fisik, penjara, kerugian > Rp 10 juta), konsultasikan dengan LBH terdekat atau pengacara berlisensi."*
5. **Kejujuran Data Simulator:**
   - Komponen Simulator Hasil wajib mencantumkan keterangan eksplisit: *"Data preseden adalah sampel kurasi tim dari arsip SIPP MA, bukan penarikan data real-time."*

---

## 5. Batasan UI/UX, Design System & Anti-AI-Slop (`unslop`)

1. **Wajib Baca `DESIGN.md` & Jalankan Audit `unslop`:**
   - Sebelum membuat atau memodifikasi komponen UI, baca `DESIGN.md` (atau panduan token di `REKOMENDASI-DESIGN-MD.md` bila `DESIGN.md` belum dipasang).
   - Gunakan skill **`unslop`** (tersedia di `.agents/skills/unslop` untuk Antigravity/Codex/OpenCode dan plugin `/unslop` di Claude Code) untuk mengaudit dan membersihkan tanda-tanda *AI slop* pada setiap layar.
2. **Identitas Visual Kunci ("Berkas di atas blok warna — Serius tapi Hangat"):**
   - **Blok warna per kasus (keputusan Eko, 15 Desember 2026, menggantikan dark mode `#0A0A0B`):**
     - Latar hitam polos tidak dipakai lagi. Setiap bagian memakai kelas `tema-*` dari `app/tema.css`.
     - Kasus: `kos-gusur` `#1E5B45`, `phk-sepihak` `#963A25`, `order-online` `#125C61`, `hutang-teman` `#7A2D48`, `kerja-tak-dibayar` `#5C5B1C`.
     - Umum: krem `#F7EDDA`, amber `#F6B23C`, malam `#22382F` (footer), darurat `#8E2020` (khusus Mode Darurat).
     - Dilarang menulis hex langsung di komponen. Aturan lengkap ada di `DESIGN.md`.
   - **Tipografi:** `Playfair Display` (Serif editorial untuk H1 56px & H2 36px) + `Inter` (Sans-serif untuk H3, body, label node, dan tombol). Gunakan `font-display: swap`.
   - **Kontras & Responsivitas:** Semua teks wajib lulus WCAG AA (rasio kontras ≥ 4.5:1). Layout wajib rapi dari layar `375px` (iPhone SE) hingga `1200px+`.
3. **DAFTAR HARAM VISUAL (Dilarang Keras Muncul di Kode):**
   - Palet dominan biru / ungu / indigo khas SaaS AI generik.
   - Gradient warna-warni ("unicorn gradient" / glowing orbs / neon mesh).
   - Emoji di dalam headline, judul section, label tombol, atau node flowchart.
   - Ilustrasi vektor stok generik (unDraw, Humaaans, Storyset, 3D glossy blobs).
   - Font `Comic Sans`, `Montserrat`, atau `Poppins`.
   - UI gelembung percakapan (*chat bubbles*).
   - Drop shadow tebal/kabur (`blur > 4px`); gunakan *surface layering* dan *hairline border* `1px`.

---

## 6. Standarisasi atas Inkonsistensi Dokumen PRD Asli

Dokumen PDF PRD asli memiliki beberapa perbedaan angka antar-bab. Seluruh AI agent **wajib mengacu pada keputusan standar berikut**:

| Parameter | Ketetapan Resmi di Repo Ini | Alasan |
|---|---|---|
| Rate Limit API | **10 req / menit / IP** (semua endpoint `/api/*`) | Mengikuti mitigasi R15 agar juri yang menguji berulang dari 1 jaringan tidak terblokir |
| Animasi Stagger Node | **150ms per node** (fade + slide 8px kiri ke kanan, durasi transisi 250ms) | Mengikuti spesifikasi teknis Design System Bab 8.6; terasa responsif (< 1.5 detik total) |
| Target Lighthouse | **Performance ≥ 90** (batas minimal lulus pra-submit ≥ 85), **Accessibility ≥ 95** | Menjaga standar kompetisi sejak awal development |
| Target Responden Survei | **Minimal 30 responden** | Konsisten dengan klaim di halaman Landing & Naskah Video Demo |
| Pembagian PIC Tim | **PIC 1: Eko** (Role A), **PIC 2: Aldilah** (Role B), **PIC 3: Ihya** (Role C, termasuk konten `hutang-teman`) | Sesuai penugasan resmi tim & Bab 9.3 PRD |

---

## 7. Keamanan & Kontrak Kualitas Kode

- **Rahasia & Env:** `GROQ_API_KEY` dan `GEMINI_API_KEY` hanya boleh dibaca lewat `process.env` di server. Pastikan `.env.local` terdaftar di `.gitignore`. Jangan pernah menaruh API key di kode client (`NEXT_PUBLIC_*` dilarang untuk key rahasia).
- **Privasi Data:** Dilarang mencatat (*log*) isi cerita masalah atau nama/alamat surat user ke console produksi maupun layanan eksternal (tanpa PII di log).
- **Kebersihan Kode Sebelum Selesai Tugas:**
  - Nol `lorem ipsum` atau teks dummy asal.
  - Nol `console.log` debugging yang tertinggal di kode produksi.
  - Nol tipe `any` dan nol error dari `tsc --noEmit` / `next build`.
  - Nol dependency tak terpakai di `package.json`.

---

## 8. Protokol Handoff Lintas AI Agent (WAJIB DIPATUHI)

Workspace ini dikerjakan secara bergantian oleh berbagai model/agent AI (Antigravity, Claude Code, OpenCode, dll.) dan 3 anggota tim (Eko, Aldilah, Ihya).

1. **Sebelum Mulai Kerja:**
   - Baca `AGENTS.md`, `Handsoffai.md`, dan `.ai/HANDOFF.md`.
   - Cek `git status` dan `git log --oneline -10` (jika git sudah diinisialisasi). Jika ada perubahan belum di-commit yang tidak tercatat di handoff, tanyakan ke user sebelum menimpa.
2. **Setelah Menyelesaikan Tugas / Sebelum Menutup Sesi:**
   - **WAJIB memperbarui `Handsoffai.md`** di root project dengan rincian lengkap: **hari, tanggal, bulan, dan tahun**, nama agent/model AI, PIC yang menjalankan, file apa saja yang dibuat/diubah/dihapus beserta fungsinya, keputusan teknis yang diambil, dan daftar tugas selanjutnya.
   - **WAJIB menambahkan ringkasan entri terbaru di bagian paling atas `.ai/HANDOFF.md`** sesuai format Protokol Agent Bersama mesin lokal.
   - Jangan menghapus riwayat log milik sesi/agent sebelumnya.
   - Jangan melakukan `git commit` atau `git push` kecuali diminta secara eksplisit oleh user.
