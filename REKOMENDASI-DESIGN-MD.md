# Panduan & Rekomendasi Open-Source `DESIGN.md` untuk Rangka Hak

Dokumen ini disusun khusus agar tim dapat memilih, mengunduh, dan menyesuaikan template **`DESIGN.md` open-source** yang paling selaras dengan filosofi desain Rangka Hak di PRD Bab 8: **"Dark Editorial — Serius tapi Hangat, Hukum tapi Tidak Menakuti"** (gaya jurnalisme visual *The Atlantic* / *NYT* berpadu presisi navigasi satu alur *Linear*).

> **Catatan Penting:** File ini sengaja diberi nama `REKOMENDASI-DESIGN-MD.md` (bukan `DESIGN.md`) supaya ketika kamu menjalankan perintah CLI `npx getdesign add <slug>` untuk mengunduh template open-source pilihanmu, tool tersebut dapat langsung membuat file `DESIGN.md` di root folder tanpa bentrok.

---

## 1. Tempat Mencari & Mengunduh Template Open-Source `DESIGN.md`

Ekosistem standar open-source `DESIGN.md` (kompatibel dengan Claude Code, Antigravity, Cursor, OpenCode, dan Google Stitch) tersedia di repositori komunitas terbesar berikut:

1. **CLI Resmi `getdesign` (`getdesign.md` / `VoltAgent/awesome-design-md`):**
   - Website katalog visual: https://getdesign.md atau https://designmd.directory
   - GitHub Repository (550+ template): https://github.com/VoltAgent/awesome-design-md
   - Perintah cek seluruh daftar di terminal:
     ```powershell
     npx getdesign list
     ```
   - Perintah pasang langsung ke root project sebagai `DESIGN.md`:
     ```powershell
     npx getdesign add <nama-slug>
     ```
2. **Spesifikasi Dasar Google Labs:**
   - GitHub: https://github.com/google-labs-code/design.md

---

## 2. Top 4 Rekomendasi Template Open-Source `DESIGN.md` Paling Cocok

Berdasarkan audit langsung terhadap katalog `getdesign` dan kebutuhan PRD Rangka Hak (kanvas gelap `#0A0A0B`, headline Serif editorial, teks off-white hangat `#F5F5F0`, *hairline borders* tanpa drop shadow berat, dan aksen hangat), berikut **4 kandidat terbaik**:

| Peringkat | Slug Template (`getdesign`) | Karakter Asli Template | Kenapa Sangat Cocok untuk Rangka Hak | Perintah Download |
|---|---|---|---|---|
| **1 (Paling Direkomendasikan)** | **`resend`** | *Near-black canvas, oversized editorial serif headlines, crisp hairline borders, developer-grade clarity.* | **90% langsung cocok dengan PRD!** Sudah menggunakan latar hitam pekat (*near-black*), tipografi Serif besar bergaya editorial untuk judul, struktur border tipis tanpa shadow berlebihan, dan tata letak satu alur yang sangat bersih. Tinggal menyuntikkan aksen Amber `#F59E0B` dan Merah Darurat `#EF4444`. | `npx getdesign add resend` |
| **2 (Alternatif Editorial Hangat)** | **`suno`** | *Near-black room, ivory/off-white surfaces & pills, Editorial New serif headlines.* | Sangat kuat di nuansa **"Serius tapi Hangat"**. Kombinasi kanvas gelap dengan warna teks gading (*ivory* / *warm off-white* `#F5F5F0`) dan font Serif editorial terasa sangat manusiawi dan tidak dingin seperti dashboard korporat. | `npx getdesign add suno` |
| **3 ( Terbaik untuk Kanvas Flowchart & Side Panel)** | **`linear.app`** atau **`raycast`** | *Near-black canvas, ultra-minimal surface stacking, 1px hairline borders, high-precision interactive panels.* | PRD Bab 4 secara eksplisit menyebut *"scroll terarah ala Linear"*. Sangat ideal untuk mengambil aturan **Elevation, Surface Layering, Keyboard/Focus States, dan Side Panel** pada halaman Peta Hak (`/kasus/[id]`). *Catatan: wajib ganti aksen ungu Linear menjadi Amber `#F59E0B` dan ganti H1/H2 menjadi Serif.* | `npx getdesign add linear.app` |
| **4 (Referensi Tone & Ritme Bacaan)** | **`claude`** atau **`anthropic`** | *Warm literary editorial layout, serif + sans pairing, calm trustworthy voice.* | Walau versi aslinya dominan terang (*warm ivory*), struktur **ritme tipografi bacaan hukum/literasi** dan pembawaan yang tenang (tidak mengintimidasi warga awam) adalah referensi terbaik untuk halaman form surat & penjelasan pasal. | `npx getdesign add claude` |

### Strategi Kombinasi Terbaik (Hybrid Recommendation)
Unduh **`resend`** sebagai pondasi utama `DESIGN.md` kamu:
```powershell
npx getdesign add resend
```
Lalu ambil bagian *Interactive Panel / Surface Layering* dari `linear.app` (bisa diintip dengan `npx getdesign add linear.app --out ./referensi-linear-design.md`), kemudian sesuaikan token warnanya dengan tabel spesifikasi PRD Rangka Hak di Bagian 3 di bawah ini.

---

## 3. Wajib Disesuaikan (Token Override Map) Setelah Download Template

Template open-source mana pun yang kamu pilih **WAJIB** disesuaikan beberapa token utamanya di dalam `DESIGN.md` agar 100% patuh pada **PRD Rangka Hak Bab 8**:

### 3.1 Palet Warna Wajib (Dark Mode Only — Tanpa Light Mode Toggle)
Ganti blok warna di `DESIGN.md` hasil unduhan dengan token semantik ini:

```yaml
colors:
  canvas:
    bg-base: "#0A0A0B"        # Latar utama halaman
    bg-raised: "#141418"      # Card, Node Flowchart, Side Panel, Modal
    bg-overlay: "#1C1C22"     # Hover state pada card, secondary button, & input
  border:
    border-subtle: "#2B2B33"  # Garis pemisah tipis & card default
    border-default: "#3F3F4A" # Border input aktif, node flowchart, & secondary button
  text:
    text-primary: "#F5F5F0"   # Off-white hangat (JANGAN gunakan #FFFFFF murni)
    text-secondary: "#A8A8A3" # Deskripsi, penjelasan pasal, subjudul
    text-muted: "#6B6B66"     # Label kecil, placeholder, metadata waktu
  brand:
    accent: "#F59E0B"         # Amber hangat — Primary CTA, Node Aktif, Highlight Surat
    accent-soft: "#F59E0B33"  # Focus ring & latar highlight lembut (20% opacity)
    danger: "#EF4444"         # KHUSUS Tombol Mode Darurat & peringatan risiko tinggi
    success: "#10B981"        # Badge selesai, node hasil/keputusan positif
```

### 3.2 Pasangan Font Wajib
Pastikan bagian `Typography` di `DESIGN.md` memakai tepat dua keluarga font ini (plus Times New Roman khusus render dokumen PDF):
- **Display / Editorial Headings (H1 56px Bold 700, H2 36px Bold 700):** `'Playfair Display', Georgia, serif` (`font-display: swap`).
- **UI & Body Text (H3 24px SemiBold 600, BodyLarge 18px, Body 16px, Node Label 14px SemiBold, Caption 13px):** `'Inter', system-ui, sans-serif`.
- **Dokumen Surat Resmi (Hanya di Generator PDF A4):** `'Times New Roman', Times, serif` (12pt, line-height 1.5, margin 2.5 cm).

---

## 4. Blok Tambahan Khusus Rangka Hak (Copy-Paste ke Bagian Bawah `DESIGN.md`)

Template open-source umum belum memiliki aturan untuk **Node Flowchart Hukum (React Flow)**, **Side Panel Pasal**, dan **Tombol Mode Darurat**. Setelah kamu mendapatkan file `DESIGN.md`, tempelkan bagian berikut di bagian komponen/aturan khususnya:

```markdown
## Rangka Hak Specific Components & Anti-Slop Rules

### 1. Flowchart Node (`PetaHak` — React Flow Custom Node)
- **Container:** `background: #141418` (`bg-raised`), `border: 1px solid #3F3F4A` (`border-default`), `border-radius: 12px`, `padding: 16px`.
- **Active / Selected / Hover State:** `border-color: #F59E0B` (`accent`), `box-shadow: 0 0 0 3px #F59E0B33` (`accent-soft`).
- **Node Anatomy:** 16px Lucide line icon on the left + 14px SemiBold Inter label.
- **Semantic Icon Colors by Node Type:**
  - `aksi`: `#A8A8A3` (`text-secondary`)
  - `surat`: `#F59E0B` (`accent`)
  - `keputusan`: `#10B981` (`success`)
  - `hasil`: `#10B981` (`success`)
- **Motion:** Stagger 150ms per node left-to-right (`opacity 0 -> 1`, `translateX(-8px -> 0)`).

### 2. Legal Detail Side Panel (`NodeDetail`)
- **Layout:** Slide-in drawer from right (`width: 420px` desktop, bottom sheet / full width on `375px` mobile), `background: #141418`, `1px solid #2B2B33` left border.
- **Backdrop:** `rgba(10, 10, 11, 0.6)` with subtle `backdrop-filter: blur(4px)`.
- **Strict Content Order:** Node Title -> Plain-Indonesian Reason ("Kenapa langkah ini penting") -> Translated Legal Basis (`UU` & `Pasal` cards) -> Required Documents -> Primary Action CTA ("Buat & Download Surat" if `deliverable.type === 'surat'`).

### 3. Emergency Mode Trigger (`EmergencyButton`)
- **Placement:** Fixed top-right (`min 48x48px` touch target), `background: #EF4444` (`danger`), `color: #F5F5F0`.
- **Behavior:** Opens full-screen emergency action modal (60-second scannable steps + direct `tel:` dialer button to LBH), never buried inside a sub-menu.

### 4. Strict Anti-Slop Ban List (Enforced with `unslop`)
- NEVER use blue/indigo/violet gradients, glowing neon blobs, or glassmorphism cards.
- NEVER design a chat-bubble / messaging interface; Rangka Hak is a visual legal navigation map.
- NEVER put emojis in headings, badges, buttons, or flowchart nodes (use `lucide-react` 1.5px stroke icons only).
- NEVER use `Montserrat`, `Poppins`, `Comic Sans`, stock vector illustrations (unDraw/Humaaans), or heavy drop shadows (`blur > 4px`).
- NEVER display raw legal articles ("Pasal 1238 KUHPerdata") without an immediate plain-language explanation underneath.
```

---

## 5. Cara Menggabungkan `DESIGN.md` + Skill `unslop` yang Sudah Terinstal

Repositori **`unslop`** (`heydamir/unslop`) sudah terinstal di workspace ini (`.agents/skills/unslop`), di global Antigravity (`~/.gemini/config/skills/unslop`), dan sebagai plugin di Claude Code (`unslop@heydamir`).

Urutan kerja setiap kali PIC 1 (Eko) membuat atau merapikan halaman UI:
1. Pasang `DESIGN.md` pilihanmu di root project (`npx getdesign add resend` lalu sesuaikan token Bagian 3 & 4 di atas).
2. Minta AI agent membangun halaman dengan prompt:
   > *"Baca `AGENTS.md` dan `DESIGN.md`, lalu bangun halaman `/` (atau `/kasus/[id]`) sesuai token dan aturan komponen Rangka Hak."*
3. Setelah halaman tampil di localhost, jalankan **`unslop`** untuk melakukan *redline review* layaknya desainer senior:
   - Di **Claude Code**: ketik `/unslop audit dan rapikan halaman ini agar 100% bebas AI slop dan patuh pada DESIGN.md`
   - Di **Antigravity / OpenCode / Codex**: ketik `Gunakan skill unslop untuk mengaudit dan memperbaiki halaman ini berdasarkan DESIGN.md`
