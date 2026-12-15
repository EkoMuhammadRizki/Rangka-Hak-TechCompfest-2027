# Rangka Hak

> **Peta hak dalam 60 detik untuk warga yang tidak tahu cara mulai.**
>
> Karya Kompetisi **Techcomfest 2027** — **Sub-Tema 1: Smart Governance & Public Service** (*SDG 16: Peace, Justice, and Strong Institutions — Target 16.3 Equal Access to Justice*).

---

## 1. Penjelasan Sistem

**Rangka Hak** adalah aplikasi web navigasi literasi hukum (*"Google Maps untuk masalah hukum harian"*) yang membantu warga biasa—khususnya mahasiswa, pekerja muda, dan pelaku UMKM pemula—memahami posisi hak hukum serta langkah tindakan konkret saat menghadapi masalah hukum sehari-hari tanpa perlu login atau biaya konsultasi awal.

Berbeda dari chatbot AI generik yang hanya memuntahkan teks panjang, Rangka Hak mengubah cerita masalah pengguna dalam bahasa sehari-hari menjadi:
1. **Diagnosa Situasi & Klarifikasi Terarah (Modul 1 — AI Intake):** Mengidentifikasi masalah pengguna ke dalam 5 kategori kasus harian paling umum beserta 3–5 kartu pertanyaan klarifikasi singkat.
2. **Peta Hak Visual Interaktif (Modul 2 — Interactive Decision Tree):** Pohon keputusan (*Directed Acyclic Graph*) interaktif berbasis React Flow di mana setiap titik langkah (*node*) menjelaskan alasan tindakan, terjemahan dasar hukum (UU/Pasal Indonesia dalam bahasa awam), dokumen bukti yang perlu disiapkan, dan estimasi waktu tahapan.
3. **Generator Surat Hukum Siap Cetak (Modul 3 — Document Builder):** Pembuat dokumen resmi otomatis dalam format PDF A4 standar hukum Indonesia (Surat Somasi, Teguran, Pengaduan Disnaker/BPSK, Surat Kuasa, dan Permohonan Mediasi).
4. **Simulator Hasil Berbasis Preseden:** Gambaran peluang penyelesaian (menang, kalah, atau mediasi berhasil) beserta estimasi durasi berdasarkan sampel terkurasi arsip putusan **SIPP Mahkamah Agung**.
5. **Mode Darurat 60 Detik (Modul 4 — Emergency Action Cards):** Jalur cepat satu klik untuk 3 situasi kritis mendesak (*Ditangkap Polisi*, *Kecelakaan di Jalan Raya*, dan *Kehilangan Dokumen Penting*) lengkap dengan tombol panggil cepat LBH.

### 5 Cakupan Kasus Utama (MVP Terfokus)
1. **Kos / Kontrakan Digusur Paksa** (`kos-gusur`) — Pemilik meminta pindah mendadak tanpa pemberitahuan sesuai perjanjian sewa.
2. **PHK Sepihak / Pemutusan Kontrak Mendadak** (`phk-sepihak`) — Pemutusan hubungan kerja tanpa prosedur atau hak pesangon yang semestinya.
3. **Pembelian Online Bermasalah** (`order-online`) — Barang tidak sampai, rusak, tidak sesuai deskripsi, atau indikasi penipuan transaksi.
4. **Hutang Pribadi Tidak Dibayar** (`hutang-teman`) — Pinjaman uang ke teman/rekan yang jatuh tempo dan pihak peminjam menghilang/menolak bayar.
5. **Pekerjaan / Magang / Freelance Tidak Dibayar** (`kerja-tak-dibayar`) — Kewajiban kerja atau proyek telah selesai tetapi upah/fee ditahan klien/pemberi kerja.

---

## 2. Tujuan & Masalah yang Diselesaikan

### Masalah Nyata di Lapangan
Sekitar **80% penduduk Indonesia belum pernah mengakses bantuan hukum formal** (data BPHN). Ketika mahasiswa atau pekerja muda mengalami kerugian Rp 500.000 hingga Rp 10.000.000, mayoritas memilih pasrah karena lima hambatan struktural:

| Hambatan Utama | Realitas yang Dihadapi Warga Awam | Bagaimana Rangka Hak Menyelesaikannya |
|---|---|---|
| **Bahasa Hukum Sulit Dicerna** | Membaca teks Pasal UU, PP, atau Perma terasa seperti membaca bahasa asing. | Setiap dasar hukum wajib diterjemahkan ke bahasa Indonesia sehari-hari yang ramah dan jelas intinya. |
| **Biaya Konsultasi Awal Mahal** | Sesi konsultasi pertama pengacara berkisar Rp 500.000 – Rp 2.000.000 (sering lebih mahal dari nilai kerugian). | Pertolongan pertama literasi hukum (*Legal First Aid*) 100% gratis dan tanpa registrasi akun. |
| **LBH Fokus pada Kasus Besar** | Lembaga Bantuan Hukum memiliki keterbatasan kapasitas dan memprioritaskan kasus pidana berat/struktural. | Menangani kasus perdata/konsumen/ketenagakerjaan skala harian lewat jalur damai (somasi, mediasi, BPSK, Disnaker, Gugatan Sederhana). |
| **Bingung Harus Mulai dari Mana** | Warga tidak tahu apakah harus ke polisi, kelurahan, Disnaker, atau Pengadilan Negeri. | Menyajikan **Peta Hak visual dari hulu ke hilir** layaknya rute navigasi peta lengkap dengan urutan waktu. |
| **Takut Salah Membuat Dokumen** | Tidak tahu format surat somasi atau surat pengaduan resmi yang sah secara administratif. | Menyediakan **Generator Surat PDF A4** siap cetak sesuai struktur baku surat hukum Indonesia. |

### Tujuan Utama Sistem
- **Demokratisasi Akses Keadilan (SDG 16.3):** Memberikan pertolongan hukum pertama dalam waktu **< 90 detik** dari cerita masalah hingga memegang draf surat resmi.
- **Mendorong Penyelesaian Damai & Prosedural:** Mengutamakan langkah persuasif terstruktur (evaluasi bukti → somasi → mediasi) sebelum gugatan sederhana, sehingga membantu menekan penumpukan perkara di pengadilan.
- **Menjaga Batas Etika Hukum:** Memberikan literasi hukum awal yang terverifikasi tanpa menggantikan peran advokat pada kasus berisiko tinggi.

---

## 3. Apa Saja yang Dibutuhkan untuk Membuat Sistem Ini

Untuk membangun, menjalankan, dan men-submit sistem Rangka Hak hingga siap dinilai juri, dibutuhkan 4 pilar komponen berikut:

### 3.1 Prasyarat Tools & Infrastruktur
- **Runtime & Package Manager:** Node.js `v20+` (disarankan LTS / `v24` terpasang) & `npm`.
- **Version Control & Hosting:** Git, repositori GitHub (Public saat submit), dan akun **Vercel** (auto-deploy dari branch `main`).
- **AI API Key:** `GEMINI_API_KEY` dari **Google AI Studio** (model `gemini-1.5-flash` dengan dukungan *Structured JSON Output*).
- **Design & Anti-Slop Workflow:**
  - Figma (shared file tim untuk wireframe & hi-fi).
  - File **`DESIGN.md`** (diambil dari template open-source `getdesign` seperti `resend` / `suno` sesuai panduan di [REKOMENDASI-DESIGN-MD.md](REKOMENDASI-DESIGN-MD.md)).
  - Skill **`unslop`** (`heydamir/unslop` — sudah terinstal di `.agents/skills/unslop` dan plugin Claude Code) untuk audit kualitas visual anti-AI-slop.
- **Produksi Video Demo:** OBS Studio (rekam layar 1080p), perangkat rekam voiceover, dan CapCut / DaVinci Resolve.

### 3.2 Tech Stack & Library Aplikasi (Monorepo Next.js)
- **Core Framework:** `next@14` (App Router) + `react@18` + `typescript` (`strict` mode).
- **UI & Styling:** `tailwindcss@3`, `class-variance-authority` (CVA), `clsx`, `tailwind-merge`, `lucide-react`.
- **Tipografi:** Google Fonts `Playfair Display` (Serif editorial) + `Inter` (Sans UI).
- **Visualisasi Peta Hak:** `reactflow` (React Flow 11) + `@dagrejs/dagre` (auto-layout DAG) + `framer-motion` (transisi stagger & drawer).
- **AI & Schema Validation:** `@google/generative-ai` + `zod` (validasi ketat input/output + retry + fallback persona).
- **PDF Engine:** `@react-pdf/renderer` atau `pdf-lib` (render dokumen surat A4 Times New Roman 12pt di sisi server).
- **Storage & State:** Static JSON di `data/` (tanpa database SQL eksternal agar zero-downtime) + `localStorage['rangka-hak:sesi']` di browser pengguna.

### 3.3 Kebutuhan Data, Konten Hukum & Riset Validasi
1. **5 File JSON Pohon Keputusan Kasus (`data/kasus/*.json`):** Masing-masing berisi daftar `dasarHukumUtama` (diverifikasi dari `peraturan.go.id`), pertanyaan `klarifikasi`, 5–7 `nodes` langkah hukum, dan ringkasan `simulatorHasil`.
2. **5 File JSON Template Surat Resmi (`data/surat/*.json`):** Somasi, Teguran, Pengaduan (Disnaker/BPSK/Marketplace), Surat Kuasa, dan Permohonan Mediasi.
3. **Seed Data Preseden SIPP MA (`data/preseden-sipp.json`):** Kurasi manual 30–50 sampel putusan perkara serupa dari `sipp.mahkamahagung.go.id`.
4. **Data Mode Darurat (`data/darurat.json`) & Fallback Demo (`data/sample-personas.json`):** Instruksi 60 detik untuk 3 kondisi darurat + 3 respons persona pre-cached sebagai jaring pengaman apabila API Gemini mengalami gangguan saat penjurian.
5. **Riset Survei Validasi Lokal:** Kuesioner Google Form (7 pertanyaan) kepada minimal **30 responden** mahasiswa/pekerja muda untuk disajikan pada bagian statistik halaman utama dan pembuka video demo.

### 3.4 Struktur Direktori Target
```text
rangka-hak/
├─ app/
│  ├─ page.tsx                        # Landing page editorial
│  ├─ mulai/page.tsx                  # Input cerita masalah + contoh cepat
│  ├─ kasus/[id]/page.tsx             # Main stage: Peta Hak + Side Panel + Simulator
│  ├─ surat/[kasusId]/[suratId]/page.tsx # Form dinamis & preview PDF surat
│  ├─ darurat/page.tsx                # Mode Darurat 60 detik
│  ├─ tentang/page.tsx                # Metodologi, sumber hukum, disclaimer, tim
│  └─ api/
│     ├─ diagnose/route.ts            # POST: klasifikasi AI + Zod + fallback
│     ├─ kasus/[id]/route.ts          # GET: pohon keputusan kasus
│     └─ surat/[id]/generate/route.ts # POST: render PDF A4 standar hukum
├─ components/                        # PetaHak, NodeDetail, FormSurat, EmergencyButton, Disclaimer, ui/
├─ lib/                               # ai.ts, rag.ts, decision-tree.ts, pdf.ts, schema.ts, constants.ts
├─ data/                              # kasus/*.json, surat/*.json, preseden-sipp.json, darurat.json
├─ .agents/skills/unslop/             # Skill anti-AI-slop UI auditor
├─ AGENTS.md                          # Aturan & batasan keras untuk AI coding agents
├─ DESIGN.md                          # Spesifikasi Design System (dipasang via getdesign + token PRD)
├─ Jobdesk.md                         # Pembagian tugas tim & playbook eksekusi bertahap
├─ SKILL.md                           # Daftar MCP server (21st, designmd) & GitHub skills (unslop)
└─ Handsoffai.md                      # Log progres lintas model AI & anggota tim
```

---

## 4. Panduan Menjalankan Proyek secara Lokal

Frontend, API (`/api/diagnose`, `/api/kasus/[id]`, `/api/surat/[id]/generate`), dan data hukum sudah tersambung. Tanpa `GEMINI_API_KEY`, `/api/diagnose` tetap menjawab dari fallback deterministik.

```powershell
# 1. Install seluruh dependencies
npm install

# 2. Salin template environment variable dan isi GEMINI_API_KEY milikmu
Copy-Item .env.example .env.local

# 3. Jalankan server development
npm run dev
```

Buka `http://localhost:3000` di browser untuk melihat aplikasi.

### Pemeriksaan sebelum push

```powershell
npm run typecheck    # tsc --noEmit
npm run lint         # next lint
npm run verify:data  # validasi seluruh data/*.json dengan schema Zod di lib/schema.ts
npm run build
```

Keempatnya juga dijalankan otomatis oleh GitHub Actions ([.github/workflows/ci.yml](.github/workflows/ci.yml)) di setiap push dan pull request, ditambah cek bahwa tidak ada file `.env` yang ter-commit.

### Data hukum

- Halaman aplikasi membaca langsung dari `data/kasus/*.json` dan `data/darurat.json`, jadi perubahan konten cukup dilakukan di file JSON.
- Simulator Hasil memakai `data/preseden-sipp.json`. Selama sebuah kasus punya kurang dari 10 putusan kurasi, angkanya ditampilkan sebagai **ilustrasi**. Cara mengisinya ada di [docs/pic3/kurasi-preseden.md](docs/pic3/kurasi-preseden.md).
- Deploy Vercel: [docs/pic3/deploy-vercel.md](docs/pic3/deploy-vercel.md). Survei, naskah video, dan checklist submit juga ada di [docs/pic3/](docs/pic3/).

---

## 5. Tim Pengembang

Proyek ini dikembangkan oleh tim **Rangka Hak** (Eko, Aldilah, dan Ihya) untuk **Techcomfest 2027**. Rincian pembagian tanggung jawab teknis dan daftar tugas eksekusi per anggota dipisahkan di dokumen [Jobdesk.md](Jobdesk.md).

---

## 6. Disclaimer Hukum

> **Rangka Hak** adalah alat bantu literasi hukum (*legal literacy tool*) untuk membantu warga memahami hak dasar dan langkah prosedural awal berdasarkan peraturan perundang-undangan di Indonesia. **Rangka Hak bukan pengganti nasihat hukum profesional dari advokat/pengacara berlisensi.** Untuk perkara dengan risiko tinggi (ancaman keselamatan fisik, tuntutan pidana/penjara, atau nilai sengketa besar), pengguna sangat disarankan berkonsultasi langsung dengan Lembaga Bantuan Hukum (LBH) terdekat atau advokat resmi.
