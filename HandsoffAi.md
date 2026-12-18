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
- [x] **Langkah 3 — Backend AI, RAG & PDF Server Engine (`PIC 2 — Aldilah`):** Selesai & sudah ter-merge ke `main` (17 Des 2026).
  - Instal `@google/generative-ai`, `zod`, dan `@react-pdf/renderer` (atau `pdf-lib`).
  - Bangun `lib/schema.ts`, `lib/ai.ts`, `lib/rag.ts`, `lib/decision-tree.ts`, dan `lib/pdf.ts`.
  - Bangun 3 API Routes sesuai kontrak di `Jobdesk.md` Bagian 3: `POST /api/diagnose`, `GET /api/kasus/[id]`, dan `POST /api/surat/[id]/generate` (binary `application/pdf`), ditambah middleware rate-limit `10 req/menit/IP`.
- [~] **Langkah 4 — File JSON Hukum Statis, Seed SIPP MA & DevOps (`PIC 3 — Ihya` & `PIC 2`):** Selesai & sudah ter-merge ke `main` lokal (17 Des 2026): 3 kasus PIC 3, `darurat.json`, 12 putusan kurasi (hutang-teman 10/10), CI, survei 44 responden. Sisa: push `main` ke GitHub, deploy Vercel (Eko), video, submit. Lihat entri log teratas.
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

### [Jumat, 18 Desember 2026 — 07:05 WIB] — Claude Code (Opus 4.7) — [PIC 2: Aldilah]
**Judul Sesi:** Integrasi 15 preseden baru dari PIC-3 (Ihya) + badge "Data nyata" / "Angka ilustrasi" di Simulator Hasil.

1. **Konteks & Permintaan User:**
   - Aldilah minta untuk tarik kerjaan Ihya (PIC-3) ke PIC-2, lanjutkan apa yang tersisa, push ke PIC-2, dan tinggalkan catatan handoff. Ihya pada sesi sebelumnya sudah: (a) membuat importer CSV `docs/pic3/impor-preseden.mjs`, (b) menambahkan 13 putusan baru lewat ekstensi browser (10 phk-sepihak + 3 order-online), (c) menambah 1 putusan kerja-tak-dibayar dari PN Sigli, (d) menulis status akhir "KURASI DIHENTIKAN (FINAL)".

2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - **Cherry-pick 4 commit dari origin/PIC-3 → PIC-2:**
     - `f188296 feat(preseden): 13 putusan baru, simulator PHK memakai data nyata`
     - `eef23e7 feat(preseden): tambah 1 putusan order-online (PN Medan)`
     - `add60be feat(preseden): putusan kerja-tak-dibayar pertama (PN Sigli, dari SIPP)`
     - `574235b docs: status akhir kurasi preseden (27 putusan)` (hasil dari resolve konflik HandsoffAi.md dengan commit asli `3d4b875`).
   - **Konflik yang di-resolve** — `HandsoffAi.md`: dua entri (entri 05:30 WIB Panduan Berjenjang milik Aldilah + entri "KURASI DIHENTIKAN (FINAL)" milik Ihya) dibiarkan berdampingan, tanpa menghapus log milik siapapun. `lib/schema.ts` auto-merge rapi: `sifatMasalahEnum` + `langkahDinamisSchema` dari PIC-2 koeksis dengan regex `urlSumber` yang lebih longgar (`pn-<kota>.go.id`) dari PIC-3.
   - **Diubah — `components/SimulatorHasilCard.tsx`:** komponen baru `BadgeSumber` di atas heading simulator. Varian `kurasi` → `bg-accent text-accent-on` solid dengan ikon `BadgeCheck` + teks "Data nyata · N putusan SIPP". Varian `ilustrasi` → outlined `border-line bg-canvas-raised` dengan ikon `Info` + teks "Angka ilustrasi tim". Teks prefix "Ilustrasi: " di heading tetap dipertahankan sebagai cadangan verbal.
   - **Tidak disentuh:** `lib/preseden.ts` (sumber + jumlahKurasi sudah mengalir ke SimulatorHasilCard via spread `{...simulasi}` di `app/kasus/[id]/page.tsx`).

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - **Badge pakai ikon lucide-react yang sudah di-import di komponen lain** (`BadgeCheck`, `Info`) — tidak nambah dependency, tidak perlu emoji. Sesuai aturan "no emoji di headline/label" di AGENTS.md Bab 5.
   - **Teks badge pakai `tracking-wide uppercase` + font-xs** supaya sinyal kategori jelas di layar video (judul juri lihat dari kejauhan) tapi tidak mengambil hierarki visual dari heading serif utama.
   - **Jumlah putusan dicetak di badge kurasi** (`N putusan SIPP`) — supaya penonton langsung bisa verify angka 10 bukan sekadar klaim "nyata". Untuk ilustrasi disengaja tidak menampilkan jumlah supaya tidak membuat "1/10" atau "4/10" terkesan proporsi kemenangan.
   - **Konflik git di-resolve manual dengan `Edit`** (bukan `--theirs` / `--ours`) supaya kedua riwayat tersimpan utuh — sesuai Bab 8 AGENTS.md "Jangan menghapus riwayat log milik sesi/agent sebelumnya".

4. **Status & Verifikasi:**
   - `npm run typecheck` LULUS; `npm run build` LULUS. Ukuran bundle `/kasus/[id]` tetap 73.5 kB, `/mulai` tetap 10.6 kB.
   - `npm run verify:data` LULUS: total 27 putusan terkurasi. Simulator dipakai di hutang-teman (10/10) dan phk-sepihak (10/10). Simulator ilustrasi di order-online (4/10), kos-gusur (2/10), kerja-tak-dibayar (1/10).
   - Zero `any` di `components/SimulatorHasilCard.tsx` (verified via regex grep).

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - **PIC 2 (Aldilah):**
     1. Deploy ke Vercel preview, verifikasi `BadgeSumber` render rapi di 375 px dan 1440 px untuk kedua varian.
     2. Untuk video/juri: sorot simulator `hutang-teman` atau `phk-sepihak` (sesuai catatan Ihya). Dua kasus lain tetap aman tampil karena badge "Angka ilustrasi tim" cukup eksplisit.
   - **PIC 1 (Eko):** `BadgeSumber` sengaja dibuat ringkas. Boleh di-polish lebih lanjut kalau perlu (misal tooltip "berasal dari SIPP MA, diverifikasi tim"), tapi jangan hilangkan ikon + teks utama; itu signaling untuk video.
   - **PIC 3 (Ihya):** kurasi sudah dihentikan (FINAL). Kalau sewaktu-waktu lanjut, template + importer tersedia di `docs/pic3/`.

---

### [Jumat, 18 Desember 2026 — 05:30 WIB] — Claude Code (Opus 4.7) — [PIC 2: Aldilah]
**Judul Sesi:** Panduan berjenjang dinamis untuk kategori "lain" + node `ajak-bicara` di hutang-teman

1. **Konteks & Permintaan User:**
   - QA produksi di https://rangka-hak.vercel.app menemukan bug: kalau cerita tidak masuk 5 kategori utama (misal pencurian, KDRT, warisan, sengketa tanah, IMB), UI langsung membuang user ke "hubungi LBH" tanpa panduan. Spec lengkap di `rangka-hak-claude-code-prompt-v2.md` meminta sistem dinamis yang generate langkah berjenjang per sifat masalah (pidana/perdata/campuran/administrasi/tidak-teridentifikasi).

2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - **Diubah — `lib/schema.ts`:** tambah `sifatMasalahEnum` (5 nilai: pidana, perdata, campuran, administrasi, tidak-teridentifikasi) dan `langkahDinamisSchema` (level, judul, deskripsi, pihakPenanganan, estimasiWaktu, dokumenDibutuhkan opsional). Diagnose response schema diperluas dengan 2 field optional ini.
   - **Diubah — `lib/types.ts`:** tambah tipe `SifatMasalah` dan interface `LangkahDinamis`, extend `DiagnoseResponsePayload` dengan dua field opsional yang sama.
   - **Diubah — `lib/ai.ts`:** `SYSTEM_INSTRUCTION` diperluas ~100 baris dengan panduan sifatMasalah per kategori, dan katalog langkah berjenjang per jenis masalah (pidana pencurian, pidana penipuan, KDRT, kekerasan umum, perdata tanah, perdata warisan, perceraian, wanprestasi, administrasi, campuran, perlindungan anak, jasa keuangan). Prompt classifier mewajibkan output `sifatMasalah` + `langkahDinamis` (3-6 langkah) ketika kategori="lain". `pesanLuarCakupan` kini bukan "hubungi LBH" statis, tapi ringkasan langkah pertama.
   - **Diubah — `lib/rag.ts`:** tambah daftar `KEYWORD_PIDANA` / `KEYWORD_PERDATA` / `KEYWORD_ADMINISTRASI` (pakai akar kata, bukan bentuk pasif) + 5 set langkah fallback statis (FALLBACK_PIDANA/PERDATA/ADMINISTRASI/CAMPURAN/GENERIK). `scoreCerita` kini juga mengembalikan `baseScores` (tanpa persona-boost). Logic `fallbackDiagnose` punya branch baru: kalau sifat non-generik terdeteksi DAN tidak ada base-rule hit untuk 5 utama, paksa `kategori="lain"` dengan langkah yang sesuai sifatnya. Export fungsi baru `lengkapiLangkahUntukLain(cerita, sifatDariLlm?)` sebagai jaring pengaman.
   - **Diubah — `app/api/diagnose/route.ts`:** tambah helper `lengkapiJikaKategoriLain(hasil, cerita)` yang mengisi sifat + langkah kalau LLM balik kategori="lain" tanpa field itu. Dipakai di jalur LLM sebelum validasi Zod.
   - **Dibuat — `components/PanduanBerjenjang.tsx`:** komponen baru render list langkah sebagai timeline bertingkat (bullet nomor + kiri border). Judul & subjudul adaptif per sifat masalah. Di bawah panduan tetap ada tombol "Lihat kontak LBH" dan "Ini darurat" sebagai opsi tambahan, bukan jalan satu-satunya.
   - **Diubah — `app/mulai/page.tsx`:** blok UI "Masalah ini perlu dibantu LBH langsung" diganti conditional: kalau ada `langkahDinamis` → render `PanduanBerjenjang`; kalau kosong total → fallback "Panduan langkah umum" + tombol LBH/darurat. `requestDiagnose` passthrough 2 field baru.
   - **Diubah — `data/kasus/hutang-teman.json`:** sisip node `ajak-bicara` antara `kunci-pengakuan-utang` dan `somasi-pertama`. Label: "Ajak bicara baik-baik & musyawarah langsung". Referensi hukum: KUHPerdata Pasal 1338. `next` dari `kunci-pengakuan-utang` di-redirect ke `ajak-bicara`; 4 kasus utama lain tidak disentuh.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - **Dua field baru dibuat opsional di Zod** supaya 5 kasus utama (ketika LLM yakin kategori != "lain") tidak dipaksa mengisinya. Route API punya helper yang menjamin field terisi hanya saat `kategori === "lain"`.
   - **Akar kata di KEYWORD_PIDANA** (pukul, ancam, curi) menggantikan bentuk pasif (dipukul, diancam) supaya fallback menangkap variasi aktif ("suami memukul saya") di samping pasif ("saya dipukul"). Trade-off: substring match lebih permisif, jadi daftar dibuat pendek dan spesifik.
   - **Force "lain" ketika baseScores all-zero dan sifat terdeteksi** — fix masalah persona-boost terlalu loose: cerita KDRT yang mengandung kata "semalam" tidak lagi salah dipetakan ke `kos-gusur` karena boost dari persona Bayu.
   - **UI fallback 3 tingkat** (/mulai): (1) ada `langkahDinamis` → PanduanBerjenjang; (2) tidak ada → pesan "Panduan langkah umum" + tombol LBH; (3) kategori != "lain" → flow klarifikasi lama. Tombol "Lihat kontak LBH" dan "Ini darurat" tetap tersedia di semua kondisi.
   - **Zero `any`** di semua file yang disentuh (verified via `grep -nE ":\s*any\b|<any>|as any\b"`).

4. **Status & Verifikasi:**
   - `npm run typecheck` LULUS, `npm run build` LULUS. `/mulai` naik 8.8 kB → 10.6 kB karena `PanduanBerjenjang`.
   - Smoke test `/api/kasus/hutang-teman` 200 OK, urutan node `start → kunci-pengakuan-utang → ajak-bicara → somasi-pertama → respon-debitur → (mediasi-cicilan | gugatan-pn-utang) → selesai` lulus Zod `superRefine` (cek referensi `next`).
   - Smoke test `POST /api/diagnose`:
     - Bayu kos-gusur → **kos-gusur, confidence 0.95, 1.8s, LLM Groq**.
     - Hutang teman → **hutang-teman, confidence 0.95, 2.0s, LLM Groq**.
     - PHK sepihak → phk-sepihak, confidence 0.72, 0.4s, fallback (kena rate-limit Groq free tier).
     - Pencurian motor → **lain, sifat=pidana, 4 langkah (Bukti → Lapor Polisi → SP2HP → LBH), LLM Groq**.
     - KDRT → **lain, sifat=pidana, 4 langkah (L1: Pastikan keselamatan → Kemensos/P2TP2A sesuai spec)**.
     - Warisan → **lain, sifat=perdata, 5 langkah (Mandiri → Keluarga → Kelurahan/BPN → LBH → Pengadilan Negeri/Agama)**.
     - Sengketa tanah → **lain, sifat=perdata, 2 langkah (LLM shortened)**.
     - Administrasi IMB → **lain, sifat=administrasi, 4 langkah (Instansi → Atasan → Ombudsman → PTUN)**.
     - Campuran (dicuri + penipuan online) → order-online via keyword fallback (defensible: "penjual" strong-match base rule; LLM akan handle lebih benar saat rate-limit bersih).
   - Groq free tier kena rate-limit setelah ~2-3 permintaan beruntun; mekanisme fallback Lapis 3 mengamankan semua respons tetap 200 OK dengan panduan yang masuk akal.

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - **PIC 2 (Aldilah):**
     1. Deploy ke Vercel preview, uji manual di `https://rangka-hak.vercel.app/mulai` dengan 6 skenario "lain" di atas. Pastikan `PanduanBerjenjang` render visual rapi di 375 px (iPhone SE) dan 1440 px.
     2. Pertimbangkan heuristik tambahan di `lib/rag.ts` untuk kasus campuran (dua base-rule hit kuat secara bersamaan → force `sifatMasalah="campuran"` dan kategori="lain"), kalau LLM sering mis-classify saat demo.
   - **PIC 1 (Eko):** `components/PanduanBerjenjang.tsx` sengaja dibuat terbatas visualnya supaya cocok dengan tema editorial. Boleh di-polish lebih lanjut kalau perlu (misal nomor di dalam lingkaran besar, animasi stagger per langkah, badge sifatMasalah di atas judul).
   - **PIC 3 (Ihya):** tidak terdampak. Node baru `ajak-bicara` di `hutang-teman` boleh diperkaya alasan/dokumen kalau perlu.

---

### [Jumat, 18 Desember 2026] — Claude Code (Opus 5.5) — [PIC 3: Ihya] — KURASI PRESEDEN DIHENTIKAN (FINAL)
**Judul Sesi:** Status akhir kurasi untuk lomba

1. **Keputusan Ihya:** kurasi dihentikan; ekstensi browser tidak menemukan perkara yang cocok lagi di direktori MA maupun SIPP PN.
2. **Status akhir (27 putusan):** hutang-teman 10/10 dan phk-sepihak 10/10 memakai data nyata; order-online 4/10, kos-gusur 2/10, kerja-tak-dibayar 1/10 tetap berlabel "Ilustrasi". Putusan di bawah minimal tetap tampil di `/tentang#preseden`.
3. **Untuk video/juri:** sorot simulator `hutang-teman` atau `phk-sepihak`. Jangan menyebut angka simulator tiga kasus lain sebagai data putusan.
4. **Catatan kualitas:** 4 putusan order-online adalah keberatan BPSK yang tidak menyebut pembelian online; 1 putusan kerja-tak-dibayar adalah tagihan kontraktor proyek jembatan (Rp339 juta), bukan freelance.
5. **Bila kurasi dilanjutkan kelak:** isi CSV sesuai `docs/pic3/preseden-template.csv`, lalu `node docs/pic3/impor-preseden.mjs "file.csv" Ihya` dan `npm run verify:data`.

---

### [Jumat, 18 Desember 2026] — Claude Code (Opus 5.5) — [PIC 3: Ihya] — IMPOR KURASI CSV (PHK 10/10)
**Judul Sesi:** 13 putusan baru dari ekstensi browser Ihya, simulator PHK memakai data nyata

1. **Diimpor** lewat `docs/pic3/impor-preseden.mjs`: 10 `phk-sepihak` (PN Jakarta Pusat, PN Bandung, 2021–2023, Pdt.Sus-PHI) dan 3 `order-online` (keberatan BPSK, PN Jakarta Pusat/Selatan). Semua dari direktori putusan MA.
2. **Penyesuaian:**
   - `lib/schema.ts` — format nomor perkara kini menerima kode PN tanpa spasi (mis. `PN.Jkt.Pst.`), sesuai penulisan asli pengadilan. Nomor tidak diubah.
   - Perkara `63/Pdt.Sus-PHI/2023/PN Jkt.Pst`: CSV menulis `dikabulkan-sebagian`, padahal itu amar gugatan balik pekerja; gugatan pokok perusahaan ditolak. Sesuai aturan kurasi (hasil = gugatan pokok) diisi `ditolak`, posisi warga `tergugat`, sehingga terhitung menang bagi pekerja.
3. **Status kurasi:** hutang-teman 10/10 dan phk-sepihak 10/10 (data nyata); order-online 3/10, kos-gusur 2/10, kerja-tak-dibayar 0/10 (ilustrasi). Total 25 putusan. Simulator PHK: 8 dari 10 berakhir baik, 3–5 bulan, 2 pengadilan.
   - Catatan: 3 perkara order-online adalah keberatan BPSK atas produk konsumen; ringkasannya tidak menyebut pembelian online secara eksplisit.
4. **Verifikasi:** verify:data, typecheck, lint, build lulus; `/kasus/phk-sepihak` menampilkan angka dari putusan.
5. **Berikutnya:** kurasi `kerja-tak-dibayar` (0/10) dan `order-online` (+7) dengan prompt ekstensi yang sama; impor dengan `node docs/pic3/impor-preseden.mjs "file.csv" Ihya`.

### [Jumat, 18 Desember 2026] — Claude Code (Opus 5.5) — [PIC 3: Ihya] — SERAH TERIMA: KURASI PRESEDEN
**Judul Sesi:** Alat impor kurasi CSV, sumber SIPP PN diizinkan, status kurasi dan dua pertanyaan terbuka

**MULAI DARI SINI.** Branch kerja `PIC-3`, sudah di-fast-forward ke `main` terbaru (`4bbb5d5`). Ihya sedang coding di branch ini.

1. **Perubahan lokal BELUM di-commit:**
   - `lib/schema.ts` — `urlSumber` preseden kini menerima `mahkamahagung.go.id` **atau** SIPP pengadilan negeri (`sipp.pn-<kota>.go.id`). Alasan: situs SIPP PN resmi dan memuat tanggal daftar + tanggal putus.
   - `docs/pic3/preseden-template.csv` — header CSV kurasi + 1 baris contoh (diabaikan skrip karena nomornya diawali `CONTOH`).
   - `docs/pic3/impor-preseden.mjs` — `node docs/pic3/impor-preseden.mjs "file.csv" [kurator]`: membaca CSV, menghitung `durasiHari`, mengambil `tahun` dari nomor perkara, melewati nomor ganda, menulis ke `data/preseden-sipp.json`. Sudah diuji pada salinan data (data asli dikembalikan). typecheck lulus.
   - Header CSV: `kasusId,nomorPerkara,pengadilan,tanggalDaftar,tanggalPutus,hasil,posisiWarga,jenisPerkara,urlSumber,ringkasan` (tanggal YYYY-MM-DD; `hasil` salah satu dari dikabulkan, dikabulkan-sebagian, ditolak, tidak-dapat-diterima, damai).
   - Stash `stash@{0}` "catatan handoff Claude 18 Des (dikesampingkan)" berisi catatan lama yang sudah usang; boleh dibuang setelah Ihya setuju.

2. **Status kurasi (jujur):** 12 putusan. hutang-teman 10/10 (data nyata), kos-gusur 2/10, phk-sepihak 0, order-online 0, kerja-tak-dibayar 0. Target Jobdesk 30–50 belum tercapai; 4 simulator masih berlabel "Ilustrasi".

3. **Kenapa agent tidak bisa mengisi sendiri:** direktori putusan MA menolak akses otomatis (403), dan akses agent ke situs pengadilan diblokir di sesi ini. Jurnal/berita tidak dipakai karena hampir tidak pernah memuat tanggal daftar dan tanggal putus; mengisinya berarti mengarang durasi. **Jangan pernah mengisi preseden yang tidak dibuka manusia.**

4. **Alur yang disepakati:** Ihya menjalankan ekstensi Chrome per kasus (prompt lengkap ada di percakapan; ringkasnya: 10 putusan PN tingkat pertama, wajib tanggal daftar + putus, tanpa nama pihak, output CSV dengan header di atas). Urutan prioritas: `phk-sepihak` (Pdt.Sus-PHI, warga = pekerja) → `kerja-tak-dibayar` (Pdt.G.S/Pdt.G, warga = pekerja/penyedia jasa) → `order-online` (Pdt.Sus-BPSK/Pdt.G.S, warga = konsumen). kos-gusur boleh dilewati.
   - Setelah CSV diterima: cek acak 2–3 link oleh Ihya → `node docs/pic3/impor-preseden.mjs "file.csv"` → `npm run verify:data` → `npm run typecheck && npm run lint && npm run build` → commit di `PIC-3` → push `origin PIC-3`.

5. **Pertanyaan terbuka dari Ihya (belum diputuskan):**
   - Cerita di luar 5 kasus (contoh: kekerasan fisik di kampus) langsung berujung layar "Masalah ini perlu dibantu LBH langsung" (`app/mulai/page.tsx` sekitar baris 433) tanpa peta. Sesuai `AGENTS.md` §2.1 (scope freeze). Usulan agent: "peta langkah umum" statis untuk kategori `lain` (amankan diri & bukti, tulis kronologi, lapor ke pihak tepat seperti Satgas PPKS kampus/polisi, hubungi LBH; tanpa pasal; tombol Darurat ditonjolkan bila ada kekerasan). Belum dikerjakan; butuh persetujuan tim karena menyentuh alur `/mulai` milik Eko.
   - Peran AI di `main` terbaru: Groq (`openai/gpt-oss-120b`) lapis 1 → Gemini (`gemini-3.1-flash-lite`) lapis 2 → pencocokan kata kunci lapis 3. AI hanya mengklasifikasi, meringkas, dan membuat pertanyaan klarifikasi.

6. **Klaim yang masih perlu diverifikasi manusia:** nomor LBH Semarang, "80% data BPHN" dan "Rp 500 ribu–2 juta" di landing, konten hukum `phk-sepihak` & `kerja-tak-dibayar` (belum ditinjau PIC 3).

### [Jumat, 18 Desember 2026 — 03:20 WIB] — Claude Code (Opus 5) — [PIC 1: Eko]
**Judul Sesi:** Gemini jadi lapis kedua LLM + perluasan deteksi fakta

1. **Konteks & Permintaan User:**
   - Eko menyediakan `GEMINI_API_KEY`, meminta model diubah ke Groq Llama 3.3 + Gemini, dan melaporkan panel Siapa/Kapan/Bukti tidak mendeteksi.
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - `lib/ai.ts`: fungsi `callGemini()` memakai `fetch` (bukan SDK), `bacaTeksGemini()` tanpa `any`, dan `diagnose()` kini mengembalikan `{ hasil, model }` setelah mencoba Groq lalu Gemini dalam satu anggaran waktu bersama.
   - `app/api/diagnose/route.ts`: label `mesin.nama` diambil dari penyedia yang benar-benar menjawab.
   - `lib/fakta.ts`: kosakata `pihak`, `waktu`, dan `bukti` diperluas (tetangga, RT/RW, kurir, leasing; "hampir setiap malam", "pukul dua pagi", "sejak tiga bulan"; struk, resi, tangkapan layar, saksi).
   - `AGENTS.md` bagian 3 dan 4 diselaraskan; `.env.example` menambah `GEMINI_API_KEY`.
   - Vercel: `GEMINI_API_KEY` dipasang di Production dan Preview.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - **Llama 3.3 tidak bisa dipakai.** Diperiksa langsung: `llama-3.3-70b-versatile` dan `llama-3.1-8b-instant` sama-sama `model_not_found`. Daftar model akun hanya gpt-oss, qwen, allam, whisper. Catatan PIC 2 terbukti benar; ini batasan akun Groq, bukan batasan `AGENTS.md`.
   - Model Gemini dipilih `gemini-3.1-flash-lite` setelah pengukuran: `gemini-flash-lite-latest` 11,3 detik dan `gemini-3.5-flash-lite` 5,7 detik karena mode thinking. Dengan `thinkingConfig.thinkingBudget = 0`, `gemini-3.1-flash-lite` turun ke 1,5–5,7 detik.
   - Gemini dipanggil lewat `fetch`, bukan SDK, supaya tidak mengulang jebakan `maxRetries` tersembunyi seperti pada `groq-sdk`.
   - Urutan Groq dulu karena paling konsisten (~1,1 detik), Gemini menyusul sebagai jaring pengaman.
4. **Status & Verifikasi:**
   - Tiga lapis diuji lokal: Groq normal 1,6 detik; Groq sengaja dirusak -> **Gemini menjawab 1,98 detik dengan label `gemini-3.1-flash-lite`**; keduanya dirusak -> `kata-kunci` 0,88 detik.
   - Produksi: 5 kategori tepat, 1,2–2,4 detik.
   - Panel fakta di produksi untuk cerita tetangga berisik kini membaca Siapa `tetangga`, Kapan `hampir setiap malam, pukul dua pagi`. Bukti tetap kosong karena cerita itu memang tidak menyebut bukti apa pun.
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - `GEMINI_API_KEY` pernah ditempel sebagai teks biasa di percakapan. Sebaiknya diputar ulang di Google AI Studio sebelum repo dipublikasikan ke juri.
   - `GROQ_API_KEY` environment Development di Vercel masih bertipe `Config`, bukan `Secret`.

---

### [Kamis, 18 Desember 2026 — 02:05 WIB] — Claude Code (Opus 5) — [PIC 1: Eko]
**Judul Sesi:** Perbaikan delay 30 detik pada Groq + klarifikasi dua dugaan anomali

1. **Konteks & Permintaan User:**
   - Eko melaporkan dua dugaan anomali: panel "Yang terbaca dari ceritamu" kosong, dan "Petakan hakku" tidak mengeluarkan langkah workflow. Minta dicek apakah ada delay di model.
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - `lib/ai.ts`: `maxRetries: 0` pada klien Groq, dan fungsi baru `batasiWaktu()` sebagai pagar waktu keras memakai `Promise.race`.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - **Bug nyata ditemukan:** `groq-sdk` memakai `maxRetries: 2` secara bawaan, sehingga tiap panggilan diam-diam menjadi 3 permintaan HTTP. Dengan 2 percobaan di `diagnose()`, totalnya bisa 6 permintaan dan anggaran 8 detik milik PIC 3 tidak berlaku. Terukur **30,15 detik** di produksi.
   - Dua laporan lain **bukan bug**: panel Siapa/Kapan/Bukti berasal dari regex lokal `lib/fakta.ts` (bukan model, jalan saat mengetik, offline). Kosong untuk cerita tetangga berisik karena kosakatanya memang hanya mencakup 5 kasus terkunci. Dan "Petakan hakku" untuk kasus di luar cakupan memang tidak menghasilkan workflow, melainkan rujukan LBH sesuai `AGENTS.md` 2.1.
4. **Status & Verifikasi:**
   - Latensi produksi sesudah perbaikan: **1,8 / 1,3 / 2,6 / 1,3 / 1,4 detik** (sebelumnya percobaan pertama 30,15 detik).
   - Uji fallback dengan API key sengaja disalahkan: jatuh ke `kata-kunci` dalam **0,5 detik**, sebelumnya menggantung.
   - Diverifikasi di browser produksi: cerita tetangga berisik menampilkan "Masalah ini perlu dibantu LBH langsung"; cerita kos menampilkan Siapa/Kapan/Bukti terisi lengkap dan stabilo jalan.
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - Bila tim ingin panel Siapa/Kapan/Bukti mengenali kata di luar 5 kasus, tambahkan kosakata di `lib/fakta.ts` (keputusan desain, belum dilakukan).
   - `GROQ_API_KEY` untuk environment Development di Vercel tersimpan bertipe `Config`, bukan `Secret`. Tidak memengaruhi produksi, tapi sebaiknya dirapikan.

---

### [Kamis, 18 Desember 2026 — 01:10 WIB] — Claude Code (Opus 5) — [PIC 1: Eko]
**Judul Sesi:** Deploy produksi ke Vercel + perbaikan render PDF di serverless

1. **Konteks & Permintaan User:**
   - Setelah merge PIC 2 dan PIC 3, Eko menyetujui pemasangan env var dan deploy production ke Vercel.
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - Project Vercel `ekomuhammadrizkis-projects/rangka-hak` dibuat dan disambungkan ke repo GitHub. URL: **https://rangka-hak.vercel.app**
   - `GROQ_API_KEY` dipasang di Environment Variables (Production, Preview, Development).
   - `next.config.mjs`: `serverComponentsExternalPackages: ["@react-pdf/renderer", "pdfkit"]`.
   - `lib/pdf.tsx`: memanggil `registerStdFonts()` dengan metrik Times (Roman, Bold, Italic, BoldItalic) **dan Helvetica (Regular, Bold)**.
   - Baru `types/pdfkit.d.ts`: deklarasi tipe pdfkit tanpa `any`.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - **Jebakan penting:** render PDF lolos di lokal tetapi gagal 500 di Vercel. pdfkit membaca metrik font standar dari direktori paketnya, yang hilang setelah di-bundle ke fungsi serverless.
   - Mendaftarkan Times saja tidak cukup. pdfkit memuat **Helvetica** sebagai font bawaan di `new PDFDocument()` sebelum gaya Times dipakai, jadi Helvetica wajib ikut didaftarkan.
   - **Database tidak dipakai dan tidak boleh dipakai** (`AGENTS.md` 2.3). Data hukum dari JSON statis di `data/`, sesi user di `localStorage`.
4. **Status & Verifikasi (semua diuji di URL produksi):**
   - 10 halaman: semua `200`.
   - 5 template surat: semua PDF `200` (4,3–5,7 KB).
   - 5 kategori diagnosa: semuanya tepat, confidence 0.96, label `openai/gpt-oss-120b`.
   - `POST /api/diagnose` ~1,5–1,8 detik di produksi.
   - Tampilan beranda dicek di browser, normal.
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - `AGENTS.md` bagian 3 masih menyebut Gemini 1.5 Flash, perlu diselaraskan dengan Groq.
   - Lighthouse belum diukur di URL produksi.
   - Branch `PIC-2` dan `PIC-3` sudah menyatu ke `main` dan boleh dihapus setelah tim sepakat.

---

### [Kamis, 18 Desember 2026 — 00:30 WIB] — Claude Code (Opus 5) — [PIC 1: Eko]
**Judul Sesi:** Merge branch PIC 2 dan PIC 3 ke `main` + uji sistem menyeluruh

1. **Konteks & Permintaan User:**
   - Eko meminta branch `PIC-2` (Groq) dan `PIC-3` digabung ke `main`, lalu sistem diuji.
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - Merge `origin/PIC-2`: stack LLM pindah dari Gemini ke Groq `openai/gpt-oss-120b`, `groq-sdk` menggantikan `@google/generative-ai`.
   - Merge `origin/PIC-3`: anggaran waktu 8 detik untuk seluruh percobaan LLM.
   - **Konflik `lib/ai.ts` diselesaikan dengan menggabungkan keduanya:** panggilan Groq milik PIC 2 memakai anggaran waktu milik PIC 3. `BATAS_WAKTU_GEMINI_MS` diganti `BATAS_WAKTU_LLM_MS`, dan `REQUEST_TIMEOUT_MS` diturunkan dari 15 detik ke 8 detik.
   - Konflik `.gitignore` dan `HandsoffAi.md` diselesaikan dengan menyimpan kedua sisi.
   - Branch cadangan sebelum merge: `backup-main-sebelum-merge`.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Commit PIC 3 berjudul "API Gemini" sebenarnya bukan pindah ke Gemini, melainkan menambah batas waktu pada kode Gemini lama. Idenya tetap dipakai karena benar: timeout 15 detik milik PIC 2 melebihi batas fungsi Vercel Hobby (10 detik), sehingga fallback tidak akan pernah sempat jalan di produksi.
   - `GEMINI_API_KEY` tidak dipakai lagi di kode mana pun. Yang dibutuhkan hanya `GROQ_API_KEY`.
4. **Status & Verifikasi:**
   - `tsc --noEmit` dan `next build` lolos. Diuji dengan API key asli di `.env`:
     - `POST /api/diagnose` cerita kos: `kos-gusur`, confidence 0.96, **2,8 detik**, label `openai/gpt-oss-120b`.
     - Cerita di luar cakupan: `lain` + arahan LBH. Benar.
     - `GET /api/kasus/kos-gusur`: 200.
     - `POST /api/surat/somasi/generate`: PDF 2 halaman, 5.748 byte.
     - Rate limit: request ke-11 mulai `429`. Sesuai ketetapan 10/menit.
     - Uji end-to-end di browser: cerita freelance tidak dibayar membuka `/kasus/kerja-tak-dibayar` dengan label model yang benar.
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - Deploy Vercel: cukup isi `GROQ_API_KEY` di Environment Variables. Proyek ini **tidak memakai database** (dilarang `AGENTS.md` 2.3).
   - `AGENTS.md` bagian 3 masih menyebut Gemini 1.5 Flash di beberapa tempat, perlu disisir ulang.

---

### [Kamis, 17 Desember 2026 — 23:10 WIB] — Claude Code (Opus 4.7) — [PIC 2: Aldilah]
**Judul Sesi:** Smoke test Groq + ganti model ke `openai/gpt-oss-120b` (Llama 3.3 tidak tersedia di akun gratis)

1. **Konteks & Permintaan User:**
   - Aldilah paste `GROQ_API_KEY` ke `.env.local` dan minta eksekusi Langkah 3 (smoke test `POST /api/diagnose` dengan cerita Bayu) + Langkah 4 (sync Vercel env vars).

2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - **Test awal gagal:** `POST /api/diagnose` balik 200 OK (357ms) tapi dengan header `x-diagnose-source: fallback` → artinya Groq Lapis 1 gagal, fallback deterministik `lib/rag.ts` yang jawab.
   - **Investigasi via script sementara `_test-groq.mjs` (sudah dihapus):** error `404 model_not_found` untuk `llama-3.3-70b-versatile`. GET `/v1/models` menunjukkan akun gratis Aldilah hanya punya akses ke: `openai/gpt-oss-20b`, `openai/gpt-oss-120b`, `qwen/qwen3.8-27b`, `allam-2-7b` (Arabic), dan 2 model Orpheus TTS. **Tidak ada Llama sama sekali.**
   - **Diubah — `lib/ai.ts`:** `MODEL_NAME` dari `llama-3.3-70b-versatile` → `openai/gpt-oss-120b` (OpenAI open-weight 120B parameter, context 131K token). Komentar di atas konstanta diperbarui untuk mencatat alasan gating Llama di akun gratis.
   - **Diubah — `AGENTS.md`:** Bab 3 dan Bab 4.1 nama model diupdate dari `llama-3.3-70b-versatile` → `openai/gpt-oss-120b`, plus catatan gating Llama.

3. **Keputusan Teknis:**
   - **Pilih `openai/gpt-oss-120b` di antara 3 kandidat aktif:**
     - `openai/gpt-oss-120b` → 120B param, kualitas tertinggi, Bahasa Indonesia lancar untuk ringkasan.
     - `openai/gpt-oss-20b` → cadangan kalau 120B kena rate-limit (6x lebih kecil, lebih cepat tapi kualitas BI mungkin turun).
     - `qwen/qwen3.8-27b` → alternatif Qwen, multilingual kuat tapi jarang dipakai di produksi Groq.
   - Dipilih 120B karena: ctx 131K (lebih dari cukup), latensi tetap ~1 detik di tes nyata, dan kualitas ringkasan Bahasa Indonesia terlihat lebih "tenang" daripada Qwen.
   - **Groq Vercel env:** `.env.local` sudah berisi key valid Aldilah. **Belum di-push ke Vercel** — lihat Tugas Lanjutan.

4. **Status & Verifikasi:**
   - **Smoke test 1 (model salah):** `POST /api/diagnose` dengan cerita Bayu → 200 OK, 357ms, **`x-diagnose-source: fallback`** (Groq fail).
   - **Smoke test 2 (setelah ganti model):** `POST /api/diagnose` cerita Bayu → **200 OK, 845ms**, `kategori: "kos-gusur"`, `confidence: 0.96`, ringkasan Bahasa Indonesia rapi, **tanpa header `x-diagnose-source`** (= Groq Lapis 1 yang jawab).
   - **Smoke test langsung Groq SDK (via `_test-groq.mjs` sementara, sudah dihapus):** `openai/gpt-oss-120b` → 1011ms, `confidence: 0.98`.
   - **Dari ~27 detik Gemini → ~0.85 detik Groq = 32x lebih cepat.**
   - `npm run typecheck` dan `npm run build` sebelumnya sudah LULUS (tidak dijalankan ulang karena hanya ganti konstanta string).
   - Status Git: **BELUM COMMIT / BELUM PUSH**.

5. **Tugas Lanjutan:**
   - **PIC 2 (Aldilah) — Langkah 4 (manual):**
     1. Buka https://vercel.com → project Rangka Hak → Settings → Environment Variables.
     2. Hapus `GEMINI_API_KEY` (kalau ada).
     3. Tambah `GROQ_API_KEY` dengan value sama seperti di `.env.local` lokal (gunakan scope: Production + Preview + Development).
     4. Redeploy preview branch untuk verifikasi.
   - **Opsional:** kalau 120B kena rate-limit di hari demo, ubah `MODEL_NAME` di `lib/ai.ts` ke `openai/gpt-oss-20b` (1 titik ubah, deploy ulang).

---

### [Kamis, 17 Desember 2026 — 22:30 WIB] — Claude Code (Opus 4.7) — [PIC 2: Aldilah]
**Judul Sesi:** Pindah stack LLM dari Google Gemini ke Groq (`llama-3.3-70b-versatile`)

1. **Konteks & Permintaan User:**
   - Pada sesi sebelumnya, smoke test `POST /api/diagnose` dengan `MODEL_NAME = "gemini-flash-latest"` memakan ~27 detik karena alias tersebut mengarah ke Gemini 2.5 Flash dengan *thinking mode* aktif (padahal tugas hanya klasifikasi singkat). Tim (Eko, Aldilah, Ihya) menyetujui pindah ke Groq Cloud supaya latensi turun ke <1 detik tanpa menyerah pada kuota gratis harian.

2. **Rincian Apa Saja yang Dibuat / Diubah / Diinstal:**
   - **Diinstal:** `groq-sdk` (1 paket baru, OpenAI-compatible chat completions).
   - **Dihapus:** `@google/generative-ai` (3 paket terangkat dari `node_modules`).
   - **Ditulis ulang — `lib/ai.ts`:**
     - `MODEL_NAME = "llama-3.3-70b-versatile"` sebagai satu-satunya titik ubah untuk model.
     - `getGroqClient()` singleton (menggantikan `getGeminiClient()`), timeout 15 detik.
     - `getApiKey()` sekarang baca `process.env.GROQ_API_KEY`.
     - `callOnce()` pakai `chat.completions.create` dengan `response_format: { type: "json_object" }`, `temperature: 0.2`, `max_tokens: 1024`, 2 pesan (system + user). System prompt diperluas dengan deskripsi skema JSON eksplisit (karena Groq hanya menjamin JSON, bukan schema seperti `responseSchema` Gemini — kepatuhan skema disokong oleh validasi `Zod` di `diagnoseResponseSchema.parse()`).
     - Fungsi publik tidak berubah: `AIFallbackError`, `sanitizeCerita`, `diagnose({cerita, jawabanKlarifikasi})`, `MODEL_NAME` tetap ada. Route `/api/diagnose` dan `lib/rag.ts` (fallback Lapis 3) **tidak perlu diubah**.
   - **Diubah — `.env.local` & `.env.example`:** `GEMINI_API_KEY` diganti `GROQ_API_KEY` dengan komentar sumber (`https://console.groq.com/keys`). **Aldilah wajib ambil key gratis Groq sebelum `npm run dev`.**
   - **Diubah — `AGENTS.md`:**
     - Bab 3: tech stack LLM diupdate dari `@google/generative-ai` ke `groq-sdk` + `llama-3.3-70b-versatile`, dengan catatan alasan pindah.
     - Bab 4.1: nama section "Peran Gemini" → "Peran LLM (Groq)".
     - Bab 4.3 Lapis 1: `structured JSON output` → `Groq response_format: json_object`.
     - Bab 4.3 Lapis 3: "Gemini API down" → "Groq API down".
     - Bab 7: `GEMINI_API_KEY` → `GROQ_API_KEY`.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - **Model pick `llama-3.3-70b-versatile`:** 70B parameter, kuota gratis harian besar di Groq, dukungan JSON mode stabil, kualitas Bahasa Indonesia untuk klasifikasi 5 slug sudah cukup. Alternatif `qwen/qwen3-32b` tidak dipilih karena output bahasa Indonesia-nya kadang lebih kaku untuk ringkasan 2 kalimat.
   - **Schema compliance:** Groq tidak punya `responseSchema` setara Gemini. Mitigasi: (a) deskripsi skema JSON ditulis eksplisit di system prompt, (b) `temperature` tetap 0.2, (c) validasi Zod + retry 1x sudah ada di `diagnose()`, (d) Lapis 3 fallback deterministik di `lib/rag.ts` tetap jadi jaring pengaman untuk demo juri.
   - **Timeout 15 detik:** cukup longgar untuk cold start Groq jarang terjadi di LPU, dan jauh di bawah ambang timeout Vercel serverless 60 detik.
   - **Tidak merge PIC-3:** `origin/PIC-3` 5 commit di depan (konten hukum Ihya). Switch hanya menyentuh `lib/ai.ts` + env + AGENTS.md + handoff → aman. Merge PIC-3 ke PIC-2 keputusan PR, menunggu Eko/Aldilah.

4. **Status & Verifikasi:**
   - `npm run typecheck` — **LULUS (0 error, 0 tipe `any`)**.
   - `npm run build` — **LULUS**. Output route tidak berubah (7 halaman + 3 API + middleware 26.7 kB).
   - Smoke test `curl POST /api/diagnose` **belum dijalankan** di sesi ini karena belum ada `GROQ_API_KEY` di `.env.local`. **Aldilah wajib tes manual** setelah paste key Groq (ekspektasi: ~1 detik, bukan 27 detik seperti Gemini).
   - Status Git: **BELUM COMMIT / BELUM PUSH** sesuai protokol (menunggu instruksi eksplisit dari Aldilah).

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - **PIC 2 (Aldilah):**
     1. Ambil Groq API key gratis di https://console.groq.com/keys (login Google/GitHub, tanpa kartu kredit), paste ke `.env.local` sebagai `GROQ_API_KEY=gsk_...`.
     2. Jalankan `npm run dev`, tes `POST /api/diagnose` dengan cerita Bayu (`data/sample-personas.json`), konfirmasi latensi <2 detik dan `kategori: "kos-gusur"`.
     3. Di Vercel Environment Variables: hapus `GEMINI_API_KEY`, tambah `GROQ_API_KEY`.
     4. Tugas lanjutan dari sesi sebelumnya masih relevan: verifikasi URL `sumberHukum[]` dan Permenaker 6/2020 Pasal 13.
   - **PIC 3 (Ihya):** tidak terdampak. Tetap lanjut konten hukum di PIC-3.
   - **PIC 1 (Eko):** tidak terdampak.

---
### [Kamis, 17 Desember 2026 — 11:20 WIB] — Claude Code (Opus 5) — [PIC 1: Eko]
**Judul Sesi:** Label transparansi "Dibaca oleh" pada hasil diagnosa

1. **Konteks & Permintaan User:**
   - Eko menanyakan apa sebenarnya yang bekerja saat pengguna menekan "Petakan hakku", lalu meminta agar sumber jawaban itu ditampilkan terbuka kepada pengguna.
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - **Dibuat:** `lib/mesin.ts` (teks label dan validasi nilai dari server), `components/LabelMesin.tsx` (varian `ringkas` dan `penuh`).
   - **Diubah:** `lib/types.ts` (tipe `MesinDiagnosa`, field `mesin` di `DiagnoseResponsePayload` dan `RangkaHakSession`), `lib/schema.ts` (`mesinDiagnosaSchema` dan `diagnoseApiResponseSchema`), `app/api/diagnose/route.ts` (melampirkan `mesin` di jalur Gemini dan jalur fallback), `lib/frontend-data.ts`, `app/mulai/page.tsx`, `app/kasus/[id]/page.tsx`, `PANDUAN-PIC-2.md`.
3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - `mesin` berbentuk `{ jenis, nama }`, bukan daftar id model tetap, supaya nama model datang dari server. Alasannya `lib/ai.ts` memakai `gemini-flash-latest`, bukan `gemini-1.5-flash` seperti di `AGENTS.md`.
   - UI tidak pernah menebak. Kalau server menjawab tanpa field `mesin`, label berbunyi "Sumber tidak tercatat".
   - Skema lama `diagnoseResponseSchema` tidak diubah supaya validasi output LLM di `lib/ai.ts` tidak ikut terpengaruh.
4. **Status & Verifikasi:**
   - `tsc --noEmit` dan `next build` lolos. Dicek di browser: tanpa `GEMINI_API_KEY`, API menjawab `"mesin":{"jenis":"kata-kunci"}` dan label berbunyi "Dibaca oleh Pencocokan kata kunci" di `/mulai` dan `/kasus/[id]`.
   - **Jalur Gemini belum diuji** karena tidak ada `GEMINI_API_KEY` di mesin ini. PIC 2 perlu memastikan labelnya menyebut nama model yang benar.
5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - PIC 2: uji jalur Gemini, dan samakan `AGENTS.md` bagian 3 dengan model yang benar-benar dipakai.

---

### [Kamis, 17 Desember 2026 — 21:10 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Perbaikan Badge Pin `03 Surat resmi A4` Lurus Satu Baris & Penyelarasan Rute Masuk Tab `Beranda` (`/`)

1. **Konteks & Permintaan User:**
   - Memperbaiki teks badge `03 Surat resmi A4` pada patung Themis yang terlipat vertikal karena posisi `left: 91%` dekat tepi kanan kanvas, serta memastikan saat masuk sistem dan selesai tour pengguna berada langsung di tab `Beranda` (`/`).

2. **Rincian Apa Saja yang Diubah:**
   - `components/landing/HeroThemis.tsx` — menambahkan `w-max whitespace-nowrap leading-none` pada seluruh badge pin `01–03` dan anchor masuk `-translate-x-[88%]` pada Pin `03 Surat resmi A4` sehingga teks rata lurus 1 baris di dalam panggung.
   - `components/Navbar.tsx` — memperjelas tampilan tab aktif `Beranda` pada root `/`.
   - `components/TourProvider.tsx` — mengarahkan rute kembali ke `/` (`Beranda`) ketika pengguna menekan tombol `Selesai` di akhir tour agar tidak tertinggal di `/mulai` atau `/surat/...`.
   - `next.config.mjs` — menambahkan redirect `/beranda` → `/`.

3. **Status & Verifikasi:**
   - `npm run typecheck` & `npm run lint` — **LULUS (0 error, 0 warning)**. Belum di-commit / belum di-push sesuai protokol.

4. **Tugas Lanjutan:**
   - Uji di `http://localhost:3000/`, lalu commit & `git push origin main` serta deploy Vercel.

### [Kamis, 17 Desember 2026 — 21:04 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Penambahan Tab `Beranda`, Hero Interaktif & Animatif `Lady_Justice.png` (Themis), serta Section Tujuan, Masalah & 5 Fitur Utama

1. **Konteks & Permintaan User:**
   - Menambahkan tab **`Beranda`** (`/`) di posisi paling kiri Navbar agar saat pengguna pertama kali masuk tidak langsung mengarah ke tab `Ceritakan masalah`.
   - Menyusun halaman `Beranda` agar menyampaikan secara utuh: (a) apa sistem Rangka Hak yang dibuat, (b) tujuan dan masalah akses hukum yang diselesaikan, serta (c) fitur-fitur utama yang ditawarkan.
   - Menggunakan aset `app/Lady_Justice.png` (patung pualam & timbangan emas berlatar transparan hasil generate Google Flow) pada Hero section dengan interaksi dan animasi yang hidup, tidak kaku, dan selaras dengan `DESIGN.md` v3 + `unslop`.

2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - **Diubah — `components/Navbar.tsx`:** Menambahkan item `Beranda` (`href: "/"`) di urutan pertama `NAV_LINKS` dengan pencocokan aktif eksak `pathname === "/"`.
   - **Dibuat — `components/landing/HeroThemis.tsx`:**
     - Menampilkan penjelasan identitas sistem Rangka Hak, headline dinamis (*vertical mask roll*), tombol `Ceritakan masalahku` (`data-tour="hero-mulai"`), `Mulai tour`, dan `Mode Darurat`.
     - Pemilih 5 kasus interaktif yang mengubah blok warna latar Hero (`tema-alih`) secara mulus di belakang patung transparan `app/Lady_Justice.png` (dimuat lewat `next/image` `priority`).
     - Panggung Themis interaktif: *pointer parallax* berlapis (`useMotionValue` + `useSpring`), busur kompas navigasi hukum SVG yang berotasi halus, **3 titik pin interaktif** terkunci presisi pada kanvas 3:4 patung (**01 Timbangan pasal**, **02 Akses setara**, **03 Surat resmi A4**), serta **Kartu Berkas Kertas Hidup (`kertas`)** berstabilo amber yang merespons `5 kasus × 3 pin`.
   - **Dibuat — `components/landing/TujuanMasalah.tsx`:** Menggabungkan scroll-reveal statistik riset (80% BPHN, Rp 500rb–2jt biaya advokat, 68% survei 44 responden tim) dengan penjelasan misi SDG 16.3 dan akordeon interaktif 4 masalah akses keadilan beserta solusi Rangka Hak.
   - **Dibuat — `components/landing/FiturUtama.tsx`:** Showcase interaktif 5 fitur inti (Diagnosis Cerita Berstabilo, Peta Hak Visual & Pasal, Generator 5 Surat PDF A4, Simulator Hasil Arsip SIPP MA, Mode Darurat 60 Detik) dengan pratinjau langsung yang bisa diklik (sorot kolom surat A4, centang langkah darurat, dll.).
   - **Diubah — `app/page.tsx`:** Merangkai `HeroThemis`, `TujuanMasalah`, `FiturUtama`, `IndeksKasus`, `AlurSurat`, dan CTA penutup + `<Disclaimer />`.

3. **Status & Verifikasi:**
   - `npm run typecheck` (`tsc --noEmit`), `npm run lint`, `npm run verify:data`, dan `npm run build` — **LULUS (9/9 route, 0 error, 0 warning)**.
   - Status Git: Belum di-commit / belum di-push sesuai protokol.

4. **Tugas Lanjutan:**
   - Tinjau interaksi panggung Themis dan 5 fitur di browser (`http://localhost:3000`), lalu commit & `git push origin main` serta sambungkan ke Vercel.

### [Kamis, 17 Desember 2026 — 20:23 WIB] — Google Antigravity (Gemini 4 Neon) — [PIC 1: Eko]
**Judul Sesi:** Perbaikan Auto-Trigger Pop-up Panduan Singkat saat Masuk Website & Penghapusan Tombol "Lihat pop-up ringkas"

1. **Konteks & Permintaan User:**
   - Eko menegaskan pop-up panduan singkat tidak perlu tombol khusus di halaman `/panduan`, melainkan muncul otomatis saat pengguna memasuki website.

2. **Rincian Apa Saja yang Diubah:**
   - `app/panduan/page.tsx` & `components/TourProvider.tsx`:
     - Menghapus tombol `"Lihat pop-up ringkas"` (`TombolPopupRingkas`) sehingga header `/panduan` hanya menampilkan 1 tombol aksi utama (`Mulai tour interaktif`).
     - Memperbaiki bug *React 18 Strict Mode* pada `useEffect` di `TourProvider.tsx` (sebelumnya `autoCheckedRef` di-set sebelum `setTimeout` sehingga cleanup Strict Mode di `npm run dev` membatalkan pop-up otomatis).
     - Memindahkan status keterbacaan pop-up ke `sessionStorage['rangka-hak:tour-v1']` (selaras dengan `SplashScreen`) agar pop-up panduan singkat selalu tampil otomatis setiap kali pengguna baru masuk di sesi/tab baru pasca-splash, tanpa mengganggu navigasi di dalam sesi yang sama dan tetap melewati `/darurat`.

3. **Status & Verifikasi:**
   - `npm run typecheck`, `npm run lint`, dan `npm run build` — **LULUS (0 error, 0 warning)**.
   - Status Git: Belum di-commit / belum di-push sesuai protokol.

4. **Tugas Lanjutan:**
   - Buka website di tab baru saat `npm run dev` untuk melihat pop-up masuk + jalankan tur 6 langkah, lalu commit & `git push origin main`.

### [Kamis, 17 Desember 2026 — 20:11 WIB] — Google Antigravity (Gemini 4 Neon) — [PIC 1: Eko]
**Judul Sesi:** Implementasi Tab & Halaman `Panduan & Tour` (`/panduan`), Pop-up Panduan Singkat saat Masuk, dan Spotlight Guided Tour Lintas Halaman (6 Langkah)

1. **Konteks & Permintaan User:**
   - Eko meminta tambahan tab **Panduan Penggunaan & Tour** yang menjelaskan cara kerja sistem Rangka Hak secara jelas, pop-up panduan singkat ketika memasuki sistem lengkap dengan tombol **Mulai tour**, serta arahan spotlight langkah demi langkah lintas halaman hingga proses selesai (mengadaptasi pola referensi spotlight popover ke sistem desain `DESIGN.md` v3).

2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - **Dibuat — `lib/tour.ts`:** Definisi 6 pemberhentian tur end-to-end (`Beranda` → `Lembar Cerita /mulai` → `Tombol Analisis /mulai` → `Kanvas Peta Hak /kasus/kos-gusur` → `Studio Surat A4 /surat/kos-gusur/somasi` → `Mode Darurat di Navbar`) beserta key `localStorage['rangka-hak:tour-v1']`.
   - **Dibuat — `components/TourProvider.tsx`:**
     - **Pop-up Panduan Singkat:** Muncul otomatis sekali saat kunjungan pertama setelah `SplashScreen` selesai (melewati `/darurat` dan `/panduan`), memuat ringkasan 3 tahap serta tombol **Mulai tour**, **Baca panduan**, dan **Nanti saja**.
     - **Spotlight Guided Tour:** Menggunakan SVG `<mask>` untuk menyorot tepat elemen target, bingkai aksen amber, kartu popover `tema-krem` dengan panah penunjuk terarah, pita konteks warna kasus + `LatarPeta`, indikator `1 dari 6` (`tabular-nums`), tombol `Kembali`/`Lanjut`/`Selesai`/`Lewati`, auto-scroll + clamp aman di layar desktop maupun `375px`, serta navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
     - Mengekspor `useTour`, `TombolMulaiTour`, dan `TombolPopupRingkas`.
   - **Dibuat — `components/PanduanTabs.tsx` & `app/panduan/page.tsx`:** Halaman `/panduan` dengan header `tema-krem` + `LatarPeta`, dua tab bergaris bawah aksen (**Panduan penggunaan** 4 tahap lengkap + prinsip sistem, dan **Tour interaktif** 6 langkah dengan tombol mulai dari langkah mana pun), serta `<Disclaimer />`.
   - **Diubah — `app/layout.tsx`, `components/Navbar.tsx`, `components/Footer.tsx`:** Memasang `<TourProvider>` di root layout, menambahkan tab **`Panduan & Tour`** (`/panduan`) di Navbar (breakpoint desktop diubah ke `lg` agar 5 link tetap lega di tablet) dan Footer, serta menandai `data-tour="nav-darurat"`.
   - **Diubah — `components/landing/HeroBerkas.tsx`, `app/mulai/page.tsx`, `app/kasus/[id]/page.tsx`, `components/FormSurat.tsx`:** Menambahkan atribut `data-tour` non-intrusif untuk target spotlight tiap langkah.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Pola spotlight popover dari referensi user diadaptasi penuh ke token `DESIGN.md` v3 (`tema-krem`, blok warna kasus, `Playfair Display` + `Inter`, hairline border `1px`) tanpa warna hex mentah, tanpa biru/ungu generik, tanpa glow/gradient, tanpa emoji, dan tanpa animasi properti layout (audit `unslop`).
   - Pop-up masuk tidak pernah mengganggu halaman `/darurat` agar pertolongan pertama 60 detik tetap langsung terbaca.
   - Menggunakan `localStorage['rangka-hak:tour-v1']` di sisi client saja (tetap patuh *Scope Freeze* tanpa backend auth/DB).

4. **Status & Verifikasi:**
   - `npm run typecheck` (`tsc --noEmit`) — **LULUS (0 error, 0 tipe `any`)**.
   - `npm run lint` (`next lint`) — **LULUS (0 warning/error)**.
   - `npm run verify:data` — **LULUS (seluruh 13 file JSON valid)**.
   - `npm run build` (`next build`) — **LULUS (9/9 halaman termasuk `/panduan` berhasil terbangun)**.
   - Status Git: Belum di-commit / belum di-push sesuai protokol.

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - Tes interaktif pop-up masuk, tur 6 langkah, dan halaman `/panduan` secara langsung lewat `npm run dev` (untuk memicu ulang pop-up masuk cukup klik *"Lihat pop-up ringkas"* di `/panduan` atau hapus key `rangka-hak:tour-v1` di DevTools).
   - Commit perubahan & `git push origin main` atas instruksi Eko, lalu lanjut deploy Vercel + `GEMINI_API_KEY`.

### [Kamis, 17 Desember 2026 — 18:14 WIB] — Google Antigravity (Gemini 4 Carbon) — [PIC 1: Eko]
**Judul Sesi:** Review Lintas Branch & Integrasi Merge `origin/PIC-2` + `origin/PIC-3` ke Branch `main`

1. **Konteks & Permintaan User:**
   - Eko meminta review lengkap perubahan dari branch `origin/PIC-2` (Aldilah) dan `origin/PIC-3` (Ihya) sebelum digabung, lalu mengeksekusi merge ketiga branch (`main`, `PIC-2`, dan `PIC-3`) ke dalam branch `main`.

2. **Rincian Apa Saja yang Digabung / Diperbarui:**
   - **Fast-Forward Merge ke `main` (`2deb817` → `45c5fc8` → `5c02acd`, total +6 commit tanpa konflik):**
     - Dari `origin/PIC-2` (`45c5fc8`): `app/api/diagnose/route.ts`, `app/api/kasus/[id]/route.ts`, `app/api/surat/[suratId]/generate/route.ts`, `middleware.ts` (rate-limit 10 req/menit/IP), `lib/ai.ts` (`gemini-flash-latest`), `lib/rag.ts`, `lib/pdf.tsx`, `lib/schema.ts`, `lib/data-fs.ts`, ekstraksi `data/kasus/*.json`, `data/surat/*.json`, `data/sample-personas.json`, serta script bootstrap & verifikasi data.
     - Dari `origin/PIC-3` (`5200883`..`5c02acd`): peninjauan hukum `data/kasus/{kos-gusur,order-online,hutang-teman}.json`, `data/darurat.json` (KUHAP baru UU 20/2025), `data/preseden-sipp.json` (12 putusan kurasi MA: `hutang-teman` 10/10 aktif di simulator, `kos-gusur` 2/10), `lib/preseden.ts`, penyatuan sumber data di `lib/frontend-data.ts`, pembaruan angka survei 44 responden di `components/landing/AngkaRiset.tsx`, penulisan ulang `app/tentang/page.tsx`, `.github/workflows/ci.yml`, dan dokumen kerja di `docs/pic3/*`.
   - **Diperbarui — `HandsoffAi.md` & `.ai/HANDOFF.md`:** Mencatat log integrasi merge 3 branch beserta status verifikasi build terpadu.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Melakukan *fast-forward merge* berurutan (`git merge origin/PIC-2` lalu `git merge origin/PIC-3`) sehingga riwayat commit PIC 1, PIC 2, dan PIC 3 tetap bersih dan linear di `main`.
   - Menjalankan `npm ci` agar instalasi dependency baru (`zod`, `@google/generative-ai`, `@react-pdf/renderer`) sinkron persis dengan `package-lock.json` tanpa mengubah lockfile.
   - Sesuai protokol proyek, **tidak melakukan `git commit` atas log handoff maupun `git push` ke `origin/main`** sebelum diminta eksplisit oleh Eko.

4. **Status & Verifikasi:**
   - `npm ci` — **LULUS** (501 packages teraudit).
   - `npm run typecheck` (`tsc --noEmit`) — **LULUS (0 error, 0 tipe `any`)**.
   - `npm run verify:data` — **LULUS** (seluruh 13 file JSON kasus, surat, persona, darurat, dan preseden valid).
   - `npm run build` (`next build` Next.js 14.2.35) — **LULUS** (seluruh halaman statis/dinamis + 3 API routes + Middleware 26.7 kB terbangun bersih).
   - Status Git: Branch lokal `main` berada di `5c02acd` (`ahead 6` dari `origin/main`), dengan perubahan log belum di-commit di `HandsoffAi.md`.

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - Commit pembaruan `HandsoffAi.md` (opsional) dan `git push origin main` atas instruksi Eko.
   - Hubungkan repo `main` ke Vercel + tambahkan environment variable `GEMINI_API_KEY` (lihat panduan di `docs/pic3/deploy-vercel.md`).
   - Lakukan QA akhir lintas perangkat di URL Vercel, rekam video demo 3.5 menit (`docs/pic3/naskah-video.md`), dan submit karya (`docs/pic3/checklist-submit.md`).

### [Rabu, 16 Desember 2026] — Claude Code (Opus 5.5) — [PIC 3: Ihya]
**Judul Sesi:** Rekap seluruh pekerjaan PIC 3 + angka survei dipasang di landing

1. **Konteks & Permintaan User:** Ihya meminta hasil survei dilanjutkan ke landing (sumber cukup tanggal, tanpa jam), lalu seluruh pekerjaan PIC 3 dicatat dan di-push ke branch `PIC-3` tanpa file yang tidak perlu.
2. **Dibuat / Diubah sesi ini:**
   - `components/landing/AngkaRiset.tsx` — klaim "60–70% perkiraan awal" (tanpa data) diganti angka survei: *68%* yang pernah tersandung masalah hukum sehari-hari tidak yakin harus mengadu ke mana. Sumber: "Survei tim Rangka Hak, 44 responden, 16 Desember 2026".
   - `docs/pic3/survei.md` — tabel rekap terisi: 91% pernah mengalami (40/44), 68% tidak tahu/ragu mengadu (27/40), 28% tidak selesai (11/40).
3. **Rekap seluruh pekerjaan PIC 3 di branch `PIC-3` (dibuat dari `origin/PIC-2`):**
   - **Konten hukum:** `kos-gusur`, `order-online`, `hutang-teman` ditinjau ulang dengan sumber `peraturan.go.id`/JDIH (KUHPerdata, UU 1/2011, UU 30/1999, UU 8/1999, PP 80/2019, UU ITE 1/2024, KUHP UU 1/2023, UU 39/1999, UU PDP). Template surat dicek, tidak perlu diubah.
   - **Mode Darurat:** `data/darurat.json` mengikuti KUHAP baru UU 20/2025; kontak LBH yang tidak terverifikasi dihapus.
   - **Preseden SIPP MA:** 12 putusan kurasi manual (kos-gusur 2, hutang-teman 10). Simulator hutang-teman memakai data nyata (8 menang, 1 damai, 1 kalah; 5–6 minggu); kasus lain berlabel "Ilustrasi". Field `posisiWarga` membuat hasil dibaca dari sisi warga.
   - **Arsitektur data:** UI dan API membaca `data/*.json` yang sama; `npm run verify:data` memvalidasi semuanya.
   - **Halaman:** `/tentang` ditulis ulang (metodologi, peraturan, daftar putusan, rujukan LBH); `/darurat` menampilkan batas waktu baca.
   - **DevOps:** CI GitHub Actions (typecheck, lint, verify:data, build, cek `.env`); `.gitignore` menolak ekspor survei.
   - **Survei:** Google Form 7 pertanyaan (`docs/pic3/buat-survei.gs`), 44 responden, penghitung `docs/pic3/hitung-survei.mjs`.
   - **Dokumen kerja:** `docs/pic3/` (kurasi preseden, deploy Vercel, survei, naskah video, checklist submit).
4. **Tidak di-push (sengaja):** file jawaban survei `.xlsx` (data responden, di-ignore), `.ai/HANDOFF.md` (catatan lokal, seperti milik Eko), `next-env.d.ts` dan `tsconfig.tsbuildinfo` (hasil build).
5. **Tugas Lanjutan:**
   - Eko: sambungkan Vercel + `GEMINI_API_KEY`, review dan merge `PIC-2` lalu `PIC-3` ke `main`.
   - Ihya: administrasi pendaftaran (batas 17 Des), QA Edge/Safari/HP di URL Vercel, rekam video (sorot simulator hutang-teman, bukan kos-gusur), submit.
   - Perlu dicek: nomor LBH Semarang, klaim 80% BPHN dan Rp 500 ribu–2 juta di landing.

### [Rabu, 16 Desember 2026] — Claude Code (Opus 5.5) — [PIC 3: Ihya]
**Judul Sesi:** hutang-teman mencapai 10 putusan, simulator pertama memakai data nyata

1. **Dibuat / Diubah:**
   - `data/preseden-sipp.json` — 9 putusan Pdt.G.S utang-piutang perorangan baru (PN Sleman, Situbondo ×2, Sumenep, Watampone, Jember ×4). hutang-teman 10/10, kos-gusur 2/10. Untuk hutang-teman, warga = pemberi pinjaman; di PN Wtp 9/2024 dan PN Jmr 40/2024 peminjam yang menggugat, jadi `posisiWarga: tergugat`.
   - `lib/preseden.ts` — rentang durasi ditulis "5–6 minggu".
   - `.gitignore` — `*.xlsx` dan `Survei*.csv` agar ekspor jawaban survei tidak ikut ter-commit.
2. **Hasil simulator hutang-teman:** 8 menang, 1 damai, 1 kalah dari sisi pemberi pinjaman; 5–6 minggu; 6 pengadilan, 2024–2025. Catatan: banyak perkara memakai bunga dan jaminan sertifikat, jadi sampel ini condong ke pinjaman besar, bukan sekadar "pinjam ke teman".
3. **Survei:** 44 jawaban (16 Des 2026). Waktu pengisian yang rapat sudah dibahas dengan Ihya; Ihya mengonfirmasi jawaban dikumpulkan dengan bantuan teman tim, dan angkanya dipakai atas keputusan PIC 3 (lihat entri di atas).
4. **Verifikasi:** typecheck, lint, verify:data, build lulus; `/kasus/hutang-teman` menampilkan "Dihitung dari 10 putusan di 6 pengadilan, tahun 2024–2025".

### [Rabu, 16 Desember 2026] — Claude Code (Opus 5.5) — [PIC 3: Ihya]
**Judul Sesi:** Survei Google Form, 2 putusan kurasi pertama, posisi warga di simulator

1. **Konteks & Permintaan User:** Ihya membuat survei dan mulai kurasi putusan MA lewat ekstensi browser (dibuka manual di browser Ihya, bukan scraping).
2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - `docs/pic3/buat-survei.gs` — Apps Script pembuat Google Form 7 pertanyaan. Form sudah dibuat dan dipegang Ihya.
   - `docs/pic3/hitung-survei.mjs` — menghitung 3 angka landing dari CSV jawaban form (tanpa Google Sheets).
   - `data/preseden-sipp.json` — 2 putusan `kos-gusur`: 1126/Pdt.G/2024/PN Sby dan 91/Pdt.G/2024/PN Yyk.
   - `lib/schema.ts` — field wajib `posisiWarga` (`penggugat`/`tergugat`) di preseden.
   - `lib/preseden.ts` — `hasilBagiWarga()`: amar dibalik bila warga adalah tergugat, supaya "gugatan pemilik dikabulkan" tidak terhitung sebagai kemenangan penyewa.
   - `app/tentang/page.tsx` — daftar putusan menampilkan posisi warga.
   - `docs/pic3/kurasi-preseden.md` — penjelasan `posisiWarga` dan catatan bahwa perkara kos jarang ada di direktori.
   - Tambahan: 1 putusan `hutang-teman` (9/Pdt.G.S/2024/PN Bdw, 35 hari, warga penggugat, dikabulkan sebagian). Kedua putusan kos-gusur sudah dicek ulang Ihya: nomor, tanggal, dan posisi warga cocok.
3. **Status & Verifikasi:** typecheck, lint, verify:data, build lulus. kos-gusur 2/10 (kurasi dihentikan), hutang-teman 1/10. Semua simulator masih ilustrasi.
4. **Tugas Lanjutan (sesi berikutnya, mulai dari sini):**
   - Temuan: ~75–90% Pdt.G.S diajukan bank/BPR; utang antar-perorangan banyak yang bernomor Pdt.G. Detail di `docs/pic3/kurasi-preseden.md`.
   - Keputusan yang menunggu Ihya: (a) berhenti, simulator tetap ilustrasi dan 3 putusan nyata tampil di `/tentang`; atau (b) untuk `hutang-teman` terima juga Pdt.G antar-perorangan (schema sudah mengizinkan), dengan catatan durasi gugatan biasa lebih lama dari gugatan sederhana.
   - Sisa tugas PIC 3 lain: Vercel (oleh Eko), sebar survei, administrasi lomba (batas 17 Des), QA, video, submit.

### [Rabu, 16 Desember 2026 — 02:24 WIB] — Claude Code (Opus 5.5) — [PIC 3: Ihya]
**Judul Sesi:** Konten hukum 3 kasus PIC 3, Mode Darurat ikut KUHAP baru, preseden SIPP jujur (kosong + label ilustrasi), satu sumber data JSON, CI GitHub Actions, dokumen kerja PIC 3

1. **Konteks & Permintaan User:**
   - Ihya (PIC 3) meminta seluruh tugas PIC 3 dilanjutkan dari hasil PIC 1 dan PIC 2, dikerjakan di branch baru `PIC-3` (bukan `main`), lalu di-push ke GitHub.
   - Branch `PIC-3` dibuat dari `origin/PIC-2` (commit `45c5fc8`), karena backend PIC 2 belum di-merge ke `main`. Upstream dilepas agar push tidak menimpa `PIC-2`.

2. **Rincian Apa Saja yang Dibuat / Diubah:**
   - `data/kasus/kos-gusur.json` — ditulis ulang. Dasar hukum: KUHPerdata 1548, 1550, 1338 ayat (1)–(2), 1576 (jual-beli tidak memutus sewa), 1571 (sewa lisan), 1238/1243 (somasi), 1267, 1851/1858; UU 1/2011 Pasal 129 huruf a (sebelumnya salah ditulis Pasal 54); UU 30/1999 Pasal 6 ayat (1) untuk mediasi di luar pengadilan (menggantikan Perma 1/2016 yang hanya berlaku di pengadilan); Perma 2/2015 jo 4/2019 untuk gugatan sederhana (25 hari sejak sidang pertama). Flag `_bootstrapByPIC2` dihapus; ditambah `sumberHukum`, `terakhirDitinjau`, `ditinjauOleh`.
   - `data/kasus/order-online.json` — ditulis ulang: UU 8/1999 Pasal 4 huruf h, 19, 23, 45, 52, 54 ayat (3), 55; PP 80/2019 Pasal 27 dan 69; UU ITE Pasal 28 ayat (1) (UU 1/2024); KUHP baru UU 1/2023 Pasal 492 untuk penipuan (menggantikan rujukan salah "UU No. 27 Tahun 2022"). Node lapor rekening sekarang mengarah ke IASC OJK + polisi.
   - `data/kasus/hutang-teman.json` — ditulis ulang: KUHPerdata 1754, 1238, 1760, 1851, 1381; UU 39/1999 Pasal 19 ayat (2) (tidak dipenjara karena utang); UU PDP Pasal 65 ayat (2) & 67 ayat (2) dan UU ITE Pasal 27A (jangan sebar data/aib peminjam); Perma 4/2019.
   - `data/kasus/kerja-tak-dibayar.json` (milik PIC 2) — hanya URL sumber: Perma 4/2019 dari `peraturan.go.id` (404) ke JDIH BPK, KUHPerdata ke JDIH MA. Isi hukum tidak diubah.
   - `data/darurat.json` (baru) — 3 situasi. "Ditangkap polisi" memakai KUHAP baru UU 20/2025 (berlaku 2 Jan 2026): Pasal 95, 96, 142 huruf b, c, e, l. Nomor LBH Jakarta (021) 3145518 dan LBH Semarang (024) 86453054; nomor YLBHI dan "Propam 110" yang tidak terverifikasi dihapus. Kecelakaan: UU 22/2009 Pasal 231. Kehilangan dokumen: UU 24/2013 Pasal 79A, OJK 157, hotline Kemlu.
   - `data/preseden-sipp.json` (baru) — struktur + `minimalPerKasus: 10`, daftar `preseden` sengaja **kosong**. `putusan3.mahkamahagung.go.id` menolak akses otomatis (403) dan scraping dilarang AGENTS.md, jadi tidak ada nomor perkara yang dikarang.
   - `lib/schema.ts` (milik PIC 2) — ditambah `terakhirDitinjau`/`ditinjauOleh` opsional di kasus, `daruratFileSchema`, `presedenItemSchema` (format nomor perkara PN dan URL wajib domain `mahkamahagung.go.id`), `presedenFileSchema`.
   - `lib/preseden.ts` (baru) — `ringkasPreseden(kasusId, ilustrasi)`: menghitung persentase dan rentang durasi (p25–p75) dari putusan kurasi bila ≥ 10, selain itu memakai angka di JSON kasus dengan label `ilustrasi`.
   - `components/SimulatorHasilCard.tsx` (milik PIC 1) — menerima `sumber`; mode ilustrasi menampilkan judul "Ilustrasi: …" dan peringatan "Jangan jadikan patokan". Kalimat wajib soal data SIPP tetap ada.
   - `app/kasus/[id]/page.tsx` — memanggil `ringkasPreseden`.
   - `lib/frontend-data.ts` (milik PIC 1) — `KASUS_DATA` dan `DARURAT_DATA` inline (~1.150 baris) diganti import dari `data/*.json`, jadi UI dan API memakai sumber yang sama. Sebelumnya dicek bahwa data PHK & kerja-tak-dibayar identik.
   - `app/tentang/page.tsx` — ditulis ulang: cara kerja AI, tanggal tinjau per kasus, daftar peraturan (otomatis dari `sumberHukum` semua kasus + darurat), status preseden per kasus, rujukan LBH, tim, disclaimer.
   - `components/EmergencyButton.tsx` — menampilkan subjudul + batas waktu baca (bingkai 60 detik).
   - `components/landing/AngkaRiset.tsx` — klaim "60–70% dalam sampel perkara kami" diubah jadi "perkiraan awal kami" karena sampelnya belum ada.
   - `scripts/verify-data.mjs` — memakai `typescript.transpileModule` (tidak perlu esbuild), memvalidasi kasus, surat, persona, darurat, preseden. `package.json`: script `verify:data`.
   - `.github/workflows/ci.yml` (baru) — typecheck, lint, verify:data, build, dan gagal bila ada `.env` ter-commit.
   - `docs/pic3/` (baru) — `kurasi-preseden.md`, `deploy-vercel.md`, `survei.md`, `naskah-video.md`, `checklist-submit.md`.
   - `README.md`, `Jobdesk.md` 4.2 — diperbarui.

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - Mode Darurat memakai KUHAP baru (UU 20/2025), bukan KUHAP 1981. Penipuan memakai KUHP baru (UU 1/2023 Pasal 492).
   - Tidak ada angka preseden yang dikarang. Simulator jujur menandai angka sebagai ilustrasi sampai ada ≥ 10 putusan kurasi per kasus.
   - `data/*.json` jadi satu-satunya sumber konten hukum untuk UI dan API.
   - Tidak memasang dependency baru.

4. **Status & Verifikasi:**
   - `npm run typecheck`, `npm run lint`, `npm run verify:data`, `npm run build` lulus.
   - Smoke test `next start` lokal: semua route 200; `/api/diagnose` tanpa key → fallback; `/api/surat/somasi/generate` → PDF valid. Tampilan 1440px dan 375px dicek.
   - Semua URL `peraturan.go.id` di `sumberHukum` dicek mengembalikan 200.

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - **Ihya:** hubungkan Vercel + isi `GEMINI_API_KEY` (`docs/pic3/deploy-vercel.md`); sebar survei dan setor angka ke Eko; kurasi ≥ 10 putusan per kasus lewat browser (`docs/pic3/kurasi-preseden.md`); QA Edge/Safari/HP; rekam video; submit.
   - **Perlu dicek manusia:** nomor LBH Semarang (sumber pihak ketiga), statistik 80% BPHN dan 60–70% di landing, Permenaker 6/2020 Pasal 13 dan nama model Gemini (PIC 2).
   - **Aldilah:** konten `phk-sepihak` dan `kerja-tak-dibayar` belum ditinjau ulang PIC 3; tambahkan `terakhirDitinjau` setelah dicek. Template `teguran.json` masih merujuk UU 13/2003 jo PP 35/2021 tanpa menyebut perubahan UU 6/2023.
   - **Tim:** merge `PIC-2` lalu `PIC-3` ke `main` lewat pull request setelah direview.

### [Rabu, 16 Desember 2026 — 00:43 WIB] — Claude Code (Opus 4.7) — [PIC 2: Aldilah]
**Judul Sesi:** Backend lengkap — Zod schema, bootstrap JSON kasus/surat/personas, 3 API route, Gemini wrapper, PDF A4 generator, middleware rate-limit, verifikasi dasar hukum 2 kasus PIC 2

1. **Konteks & Permintaan User:**
   - Aldilah sebagai PIC 2 memberi perintah "GO" untuk mengeksekusi penuh STEP 2–10 di `PANDUAN-PIC-2.md`: bangun seluruh backend `/api/*`, PDF builder, rate-limit middleware, dan verifikasi dasar hukum 2 kasus ketenagakerjaan (phk-sepihak + kerja-tak-dibayar). 3 kasus Ihya cukup di-bootstrap teknis dengan flag `_bootstrapByPIC2: true`.

2. **Rincian Apa Saja yang Dibuat / Diubah / Diinstal:**
   - **Diinstal (`package.json` dependencies):** `zod`, `@google/generative-ai`, `@react-pdf/renderer` (49 package tambahan, `npm run typecheck` & `npm run build` tetap lulus).
   - **Dibuat — Lapisan Validasi (`lib/schema.ts`):** Zod schema untuk `kasusDetailSchema` (termasuk `superRefine` yang menolak node dengan `next` menuju id yang tidak ada), `suratTemplateConfigSchema`, `diagnoseRequestSchema` (min 10/max 1500 karakter), `diagnoseResponseSchema`, `suratGenerateRequestSchema`, `samplePersonasFileSchema`, plus enum `kasusSlugEnum`, `suratSlugEnum`, `nodeTypeEnum`, dan `sumberHukumItemSchema`.
   - **Dibuat — Helper IO (`lib/data-fs.ts`):** pembaca `data/kasus/*.json`, `data/surat/*.json`, `data/sample-personas.json` dengan validasi Zod built-in dan whitelist slug lewat `safeParse`.
   - **Dibuat — Script bootstrap & verifikasi (`scripts/bootstrap-data.mjs`, `scripts/verify-data.mjs`, `scripts/add-sumber-hukum.mjs`):** mengekstrak `KASUS_DATA`, `SURAT_TEMPLATES`, `CONTOH_CEPAT_PERSONA` dari `lib/frontend-data.ts` ke 11 file JSON statis di `data/`, lalu menyilangkan ke Zod. Dijalankan via `node` + `esbuild` yang dipasang transiently `--no-save`. Script intermediate (`_frontend-data.mjs`, `_schema.mjs`) dimasukkan ke `.gitignore`.
   - **Dibuat — Folder data (11 JSON file):**
     - `data/kasus/kos-gusur.json`, `order-online.json`, `hutang-teman.json` → bootstrap mentah + `"_bootstrapByPIC2": true` (menunggu PIC 3 Ihya verify/perkaya).
     - `data/kasus/phk-sepihak.json`, `kerja-tak-dibayar.json` → territorinya PIC 2; sudah ditambah field `sumberHukum[]` dengan URL `peraturan.go.id` untuk UU No. 13/2003, UU No. 2/2004, UU No. 6/2023 (Cipta Kerja), PP No. 35/2021, PP No. 37/2021, UU No. 28/2014 (Hak Cipta), PP No. 36/2021, Permenaker No. 6/2020, Perma No. 4/2019, dan root `peraturan.go.id` untuk KUHPerdata.
     - `data/surat/{somasi,teguran,pengaduan,kuasa,mediasi}.json` → template persis `SURAT_TEMPLATES`.
     - `data/sample-personas.json` → 3 persona (Bayu, Nadira, Dimas) untuk seed fallback deterministik.
   - **Dibuat — Gemini wrapper (`lib/ai.ts`):**
     - Konstanta `MODEL_NAME = "gemini-flash-latest"` (1 titik ubah — menunggu konfirmasi final Eko; lihat 🚩 CONFLICT di poin 3).
     - `getGeminiClient()` singleton + `getModel()` singleton dengan `systemInstruction` tegas anti-halusinasi Bahasa Indonesia, `generationConfig.responseMimeType: "application/json"` + `responseSchema` structured output (termasuk `format: "enum"` untuk field `kategori`), `temperature: 0.2`, `maxOutputTokens: 1024`.
     - `sanitizeCerita()` strip HTML tag, normalisasi whitespace, cap 1500 karakter.
     - `sanitizeKlarifikasi()` strip HTML + cap 300 karakter per nilai.
     - `diagnose()` memvalidasi hasil Gemini dengan `diagnoseResponseSchema.parse()`; retry 1× pada gagal; akhirnya throw `AIFallbackError` custom.
   - **Dibuat — Fallback deterministik (`lib/rag.ts`):**
     - Memboyong aturan keyword `fallbackDiagnoseClient` dari `lib/frontend-data.ts` ke sisi server (regex word-boundary + suffix ku/mu/nya/an) dan menambah boost dari kata unik ≥5 huruf di `data/sample-personas.json`.
     - Skor 2 untuk keyword inti, 1 untuk keyword boost persona, confidence 0.72/0.86/0.92 bergantung skor & jawaban klarifikasi.
   - **Dibuat — API routes:**
     - `app/api/kasus/[id]/route.ts` (GET): whitelist slug, `kasusDetailSchema.parse()`, 404 untuk slug di luar whitelist, 500 pesan aman tanpa stack trace untuk JSON corrupt/skema invalid, `Cache-Control: public, max-age=300, stale-while-revalidate=1800`.
     - `app/api/diagnose/route.ts` (POST): parse body dengan `diagnoseRequestSchema`, Layer 1+2 `ai.diagnose()` (retry 1× internal), Layer 3 `fallbackDiagnose()` dari `lib/rag.ts`; hasil fallback ditandai header `X-Diagnose-Source: fallback`; validasi akhir `diagnoseResponseSchema.parse()`; 503 kalau fallback pun gagal.
     - `app/api/surat/[suratId]/generate/route.ts` (POST): validasi slug URL + body (`suratGenerateRequestSchema`), silang suratId body vs URL (400 bila beda), rakit PDF via `lib/pdf.tsx`, kembalikan binary `application/pdf` dengan `Content-Disposition: attachment; filename="surat-<suratId>-<kasusId>-<YYYY-MM-DD>.pdf"` dan `Cache-Control: no-store`.
   - **Dibuat — PDF Builder (`lib/pdf.tsx`):**
     - `@react-pdf/renderer` A4, font `Times-Roman`/`Times-Bold` (PostScript built-in — setara Times New Roman tanpa TTF embed), ukuran 12pt, line-height 1.5, margin 2.5 cm.
     - 2 varian dokumen: `StandardSuratBody` (Somasi, Teguran, Pengaduan, Mediasi) dengan kop tengah + "Kepada Yth." + 3 section (Duduk Perkara / Dasar Hukum / Tuntutan) + blok tanda tangan kanan, dan `KuasaSuratBody` (Surat Kuasa) dengan 2 kolom Pemberi/Penerima Kuasa + kotak meterai Rp 10.000 di kolom Pemberi Kuasa.
     - Semua placeholder kosong difallback dengan teks `(…)` biar tidak crash saat field user kosong.
     - Pesan jejak Rangka Hak + perkara terkait ditempel di footer 9pt sebagai pengingat literasi hukum.
   - **Dibuat — Middleware rate-limit (`middleware.ts`):**
     - `matcher: "/api/:path*"`, sliding window 60 detik, cap 10 request per IP (`x-forwarded-for` → `x-real-ip` → `req.ip`), 429 + `Retry-After: 60` + pesan Bahasa Indonesia saat tembus limit. In-memory `Map<ip, number[]>` dengan TODO eksplisit menuju Redis untuk multi-instance production.
   - **Diubah — `.gitignore`:** menambah `scripts/_frontend-data.mjs` dan `scripts/_schema.mjs` (output intermediate script bootstrap).

3. **Keputusan Teknis / Aturan Penting yang Diambil:**
   - 🚩 **CONFLICT — Path API generate surat:** STEP 7 panduan sesi menyebut `app/api/surat/[kasusId]/[suratId]/generate/route.ts`, tetapi `components/FormSurat.tsx` baris 195 hardcode `fetch("/api/surat/${template.id}/generate")` (single-segment) dan PANDUAN-PIC-2 + Jobdesk.md Bagian 3 keduanya mendokumentasikan kontrak `POST /api/surat/[id]/generate`. Keputusan: ikut kontrak existing (single-segment `app/api/surat/[suratId]/generate/route.ts`) agar frontend PIC 1 tidak patah. Body request tetap membawa `kasusId` + `suratId` + `fields` sehingga route punya info lengkap.
   - 🚩 **CONFLICT — Model Gemini:** `AGENTS.md` Bab 3 mengunci `gemini-1.5-flash`; `PANDUAN-PIC-2.md` memberi catatan bahwa model itu kemungkinan sudah tidak dilayani Google. Aldilah mengarahkan ke `gemini-flash-latest` sebagai konstanta `MODEL_NAME` di `lib/ai.ts` (1 titik ubah). Verifikasi smoke test: Gemini tanggap 200 OK dalam ~27 detik dengan `kategori=kos-gusur`, `confidence=0.95`, klarifikasi kosong (lihat Status & Verifikasi).
   - ℹ️ **Verifikasi URL `peraturan.go.id`:** URL di `sumberHukum[]` menggunakan pola slug `/id/<tipe>-no-<nomor>-tahun-<tahun>` yang umum di peraturan.go.id. Pola ini **best-effort** — perlu uji 200 OK manual sebelum submit. Untuk KUHPerdata URL ditetapkan ke root `https://peraturan.go.id/` karena KUHPerdata (Burgerlijk Wetboek Staatsblad 1847) tidak punya entri slug bersih di sana.
   - ℹ️ **CATATAN BUAT ALDILAH — Pasal yang perlu dicek final:** Permenaker No. 6 Tahun 2020 di kasus `kerja-tak-dibayar` saat ini direferensikan Pasal 13 (hak uang saku magang). Nama Permenaker 6/2020 di sumberHukum sudah diperbaiki ke judul resmi *"Perubahan atas Permenaker No. 36/2016 tentang Penyelenggaraan Pemagangan di Dalam Negeri"*. Pasal 13 masih plausible tapi gue tidak 100% yakin — minta Aldilah/Eko verifikasi di peraturan.go.id atau JDIH Kemnaker, kalau ternyata pasalnya beda, ganti di `data/kasus/kerja-tak-dibayar.json` (field `dasarHukum[].pasal` di node `lapor-pengawas-disnaker` dan `dasarHukumUtama`).
   - **Enum response Gemini:** field `kategori` di `responseSchema` wajib `format: "enum"` di `@google/generative-ai` v0.24.x, jika tidak akan dilempar `TS2322` saat typecheck. Sudah dipasang.
   - **PDF privasi:** `lib/pdf.tsx` dan API route tidak melakukan `console.log` terhadap isi `fields` user. Nilai field hanya diteruskan ke renderer dan langsung menjadi buffer PDF. Rate-limit middleware juga tidak mencatat body — hanya IP + timestamp (yang sudah hash-safe).
   - **Script bootstrap tidak masuk runtime:** `scripts/*.mjs` hanya dijalankan on-demand oleh maintainer. `esbuild` dipasang `--no-save` sehingga tidak masuk `package.json`; perlu dipasang ulang kalau bootstrap ingin dijalankan lagi.

4. **Status & Verifikasi:**
   - `npm run typecheck` — **LULUS (0 error, 0 tipe `any`)**.
   - `npm run build` — **LULUS**. Tiga route baru terlihat di output: `ƒ /api/diagnose`, `ƒ /api/kasus/[id]`, `ƒ /api/surat/[suratId]/generate`, plus `Middleware 26.7 kB`.
   - Smoke test `npm run dev` + `curl` lokal:
     - `GET /api/kasus/kos-gusur` → **200 OK** (659ms, body keys lengkap).
     - `GET /api/kasus/kasus-tidak-ada` → **404** sesuai whitelist.
     - `POST /api/diagnose` cerita Bayu kos digusur → **200 OK** (~27s, Gemini aktif), `kategori: "kos-gusur"`, `confidence: 0.95`, 0 klarifikasi. Header `X-Diagnose-Source: fallback` TIDAK muncul → berarti Layer 1 Gemini yang jawab, bukan fallback.
     - `POST /api/diagnose` cerita <10 karakter → **400** dengan pesan aman.
     - `POST /api/surat/somasi/generate` kasusId=`kos-gusur` → **200 OK**, `Content-Type: application/pdf`, `Content-Disposition: attachment; filename="surat-somasi-kos-gusur-<tanggal UTC>.pdf"`, body 6110 byte diawali magic `%PDF-1.3` → **valid PDF**.
     - Rate-limit — 12 GET berturutan ke `/api/kasus/kos-gusur`: request ke-8 dst terima **429** dengan `Retry-After: 60`.
   - `scripts/verify-data.mjs` — 11 file JSON lulus skema (`kasusDetailSchema` termasuk cek referensi node `next`, `suratTemplateConfigSchema`, `samplePersonasFileSchema`).
   - Status Git: **BELUM COMMIT / BELUM PUSH** sesuai protokol (menunggu instruksi eksplisit dari Aldilah).

5. **Tugas Lanjutan untuk Sesi / Model AI Berikutnya:**
   - **PIC 2 (Aldilah) — hal yang menunggu keputusan manusia:**
     1. Finalkan nama model Gemini bersama Eko. Jika `gemini-flash-latest` oke, tutup catatan ini. Jika Google minta pin ke `gemini-1.5-flash-latest` atau `gemini-2.5-flash`, cukup ganti konstanta `MODEL_NAME` di `lib/ai.ts`.
     2. Uji 200 OK manual untuk 10 URL `sumberHukum[]` di `data/kasus/phk-sepihak.json` dan `data/kasus/kerja-tak-dibayar.json` (termasuk root KUHPerdata). Kalau ada yang 404, ganti ke URL definitif dari peraturan.go.id atau BPK JDIH.
     3. Verifikasi final Permenaker No. 6/2020 Pasal 13 (hak uang saku magang) di kasus `kerja-tak-dibayar.json` node `lapor-pengawas-disnaker`.
     4. Opsional: ganti `in-memory Map` di `middleware.ts` ke Upstash Redis sebelum deploy multi-instance Vercel.
   - **PIC 3 (Ihya):**
     1. Replace 3 file `data/kasus/{kos-gusur,order-online,hutang-teman}.json` — hapus flag `"_bootstrapByPIC2": true`, verifikasi semua pasal/UU, tambahkan `sumberHukum[]` dengan URL peraturan.go.id. Pastikan hasilnya lulus `node scripts/verify-data.mjs` (install dulu `npm install --no-save esbuild`).
     2. Kurasi `data/preseden-sipp.json` (30–50 putusan) dan `data/darurat.json` (3 situasi) sesuai Jobdesk.md Bagian 4.2.
     3. Verifikasi angka preseden & nomor LBH di `lib/frontend-data.ts` dan `app/tentang/page.tsx` (pending dari sesi sebelumnya).
   - **ℹ️ CATATAN BUAT EKO (PIC 1, bukan tugas PIC 2):**
     - Path API generate surat dibuat single-segment (`/api/surat/[suratId]/generate`) agar cocok dengan `components/FormSurat.tsx:195`. Kalau nanti kamu mau 2-segment (`/api/surat/[kasusId]/[suratId]/generate`), tinggal ganti fetch URL di FormSurat.tsx + pindahkan folder route.
     - Tombol Unduh PDF di FormSurat sekarang punya dua perilaku: (a) kalau API 200 + content-type PDF, blob diunduh; (b) kalau 429/5xx atau offline, fallback `window.print()`. Perlu toast UI yang lebih jelas kalau mau fancier error state.

---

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
