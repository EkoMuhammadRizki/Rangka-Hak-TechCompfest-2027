# SKILL.md — Daftar MCP Server & GitHub Skills Tim Rangka Hak

Dokumen ini adalah panduan resmi **AI Tooling, MCP (Model Context Protocol), dan GitHub Agent Skills** yang digunakan dalam pengembangan **Rangka Hak (Techcomfest 2027)**.

Tujuannya adalah agar **PIC 1 (Eko)**, **PIC 2 (Aldilah)**, **PIC 3 (Ihya)**, serta model AI apa pun yang dijalankan di komputer masing-masing mengetahui tool apa saja yang dipakai, fungsinya apa, bagaimana cara memasangnya dengan aman (tanpa membocorkan API key ke repo publik), dan kapan harus menggunakannya.

---

## 1. Ringkasan Cepat: Siapa Memakai Apa?

| Nama Tool / Skill | Jenis | Fungsi Utama di Rangka Hak | Wajib untuk PIC |
|---|---|---|---|
| **`unslop`** (`heydamir/unslop`) | GitHub Agent Skill & Claude Plugin | Mengaudit & menghapus ciri *AI slop* pada UI (warna biru/ungu generik, glow, spasi berantakan, copywriting lebay) agar sesuai estetika Dark Editorial. | **PIC 1 (Eko)** & **PIC 3 (Ihya — `/darurat`, `/tentang`)** |
| **`21st`** (`21st.dev/api/mcp`) | Remote HTTP MCP Server | Mencari referensi komponen React/Tailwind nyata (`find`, `show`) & mengecek kualitas aksesibilitas/responsivitas kode UI (`check`). | **PIC 1 (Eko)** *(Opsional untuk PIC 3)* |
| **`designmd`** (`designmd-mcp`) | Local Stdio MCP Server (`npx`) | Mencari dan mengunduh katalog template sistem desain `DESIGN.md` dari `designmd.ai`. | **PIC 1 (Eko)** |
| **`getdesign`** (`awesome-design-md`) | Open-Source CLI (`npx`) | Mengunduh 550+ template open-source `DESIGN.md` gratis tanpa API key (mis. `npx getdesign add resend`). | **PIC 1 (Eko)** |

---

## 2. GitHub Agent Skills & Open-Source Design CLI

### 2.1 `unslop` — Anti-AI-Slop UI Redline Auditor
- **Repositori Sumber:** https://github.com/heydamir/unslop.git
- **Status di Repo Ini:** **Sudah terpasang di dalam folder proyek** pada path `.agents/skills/unslop/SKILL.md`. Begitu PIC 2 atau PIC 3 melakukan `git clone`, Google Antigravity, OpenCode, dan Codex otomatis mengenali skill ini di level workspace.
- **Instalasi Tambahan di Komputer Masing-Masing PIC:**
  - **Untuk Pengguna Claude Code (Wajib install sebagai plugin):**
    ```powershell
    claude plugin marketplace add heydamir/unslop
    claude plugin install unslop@heydamir
    ```
    *(Lalu jalankan `/reload-plugins` atau buka sesi Claude Code baru).*
  - **Untuk Global Google Antigravity (Opsional agar aktif di luar repo ini juga):**
    ```powershell
    git clone https://github.com/heydamir/unslop.git temp-unslop
    New-Item -ItemType Directory -Force -Path "$HOME\.gemini\config\skills" | Out-Null
    Copy-Item -Path "temp-unslop\skills\unslop" -Destination "$HOME\.gemini\config\skills\unslop" -Recurse -Force
    Remove-Item -Path "temp-unslop" -Recurse -Force
    ```
  - **Opsional (Jika ingin fitur live browser snapshot `unslop`):**
    ```powershell
    npm install -D playwright
    npx playwright install chromium
    ```
- **Cara Memanggil `unslop`:**
  - **Claude Code:** `/unslop audit halaman ini agar sesuai DESIGN.md dan bebas AI slop`
  - **Antigravity / OpenCode / Codex:** *"Gunakan skill `unslop` untuk mengaudit dan merapikan komponen/halaman ini sesuai `DESIGN.md` dan `AGENTS.md`."*

---

### 2.2 `getdesign` (`VoltAgent/awesome-design-md`) — Open-Source `DESIGN.md` CLI
- **Repositori Sumber:** https://github.com/VoltAgent/awesome-design-md (dan spesifikasi https://github.com/google-labs-code/design.md)
- **Fungsi:** Mengambil kerangka dasar `DESIGN.md` open-source tanpa memerlukan API key berbayar.
- **Cara Pakai:**
  ```powershell
  # Melihat seluruh daftar template open-source
  npx getdesign list

  # Mengunduh template rekomendasi Rangka Hak ke root folder sebagai DESIGN.md
  npx getdesign add resend
  ```
  *(Setelah diunduh, wajib terapkan penyesuaian warna Dark Editorial Amber `#F59E0B` & komponen React Flow sesuai panduan di `REKOMENDASI-DESIGN-MD.md`).*

---

## 3. Konfigurasi MCP Servers (Model Context Protocol)

> **PERINGATAN KEAMANAN KERAS (Mitigasi Risiko R3 PRD):**
> **JANGAN PERNAH** menyimpan API key asli (`21st_sk_...` atau `dk_...`) di dalam file yang di-commit ke GitHub publik! Selalu pasang konfigurasi MCP di **User/Global Config** komputer masing-masing (`~/.gemini/config/mcp_config.json` atau `claude mcp add --scope user`). File `.mcp.json` dan `mcp_config.json` lokal sudah diblokir di `.gitignore`.

---

### 3.1 MCP `21st` (21st.dev UI Library & Code Checker)
- **Endpoint:** `https://21st.dev/api/mcp` (Streamable HTTP dengan header `x-api-key`)
- **Daftar Tools yang Tersedia:**
  1. `find` — Mencari komponen React/Tailwind, section landing page nyata, atau tema berdasarkan fungsi (mis. `"hero section"`, `"step timeline"`, `"document preview card"`).
  2. `show` — Menampilkan galeri pilihan komponen hasil pencarian.
  3. `create` — Membuat variasi komponen baru dengan AI 21st (memakai kredit akun 21st).
  4. `check` — Mengaudit file `.tsx` yang baru ditulis terhadap aturan kontras, tipografi, animasi, responsivitas, dan aksesibilitas (gratis & read-only).
  5. `more` — Cek kuota/usage (`get_usage`), bookmark, dan profil.
- **Aturan Pemakaian di Rangka Hak:**
  - Ambil **struktur kode, tata letak, dan perilaku interaksinya saja** dari `21st`.
  - **DILARANG** membawa masuk palet biru/ungu atau font bawaan komponen luar; wajib tetap memakai token warna (`#0A0A0B`, `#141418`, `#F5F5F0`, `#F59E0B`, `#EF4444`) dan font (`Playfair Display` + `Inter`) dari `AGENTS.md` & `DESIGN.md`.

#### Cara Pasang MCP `21st`:
- **Di Claude Code (Terminal):**
  ```powershell
  claude mcp add --scope user --transport http 21st https://21st.dev/api/mcp --header "x-api-key: ISI_API_KEY_21ST_KAMU"
  claude mcp list
  ```
- **Di Google Antigravity (`~/.gemini/config/mcp_config.json`):**
  Gunakan bridge `mcp-remote` agar header `x-api-key` diteruskan secara stabil:
  ```json
  {
    "mcpServers": {
      "21st": {
        "command": "npx",
        "args": [
          "-y",
          "mcp-remote",
          "https://21st.dev/api/mcp",
          "--header",
          "x-api-key: ISI_API_KEY_21ST_KAMU"
        ],
        "env": {}
      }
    }
  }
  ```

---

### 3.2 MCP `designmd` (`designmd-mcp`)
- **Package NPM:** `designmd-mcp` (dijalankan via `npx -y designmd-mcp`)
- **Daftar Tools yang Tersedia:**
  - **Gratis Tanpa API Key:** `search_design_kits`, `list_popular_kits`, `list_tags` (mencari inspirasi sistem desain di `designmd.ai`).
  - **Membutuhkan `DESIGNMD_API_KEY`:** `get_design_kit`, `download_design_kit`, `upload_design_kit`, `delete_design_kit`.

#### Cara Pasang MCP `designmd`:
- **Di Claude Code (Terminal Windows):**
  ```powershell
  claude mcp add --scope user designmd -e DESIGNMD_API_KEY=dk_your-key-here -- cmd /c npx -y designmd-mcp
  ```
- **Di Google Antigravity (`~/.gemini/config/mcp_config.json`):**
  Tambahkan objek `"designmd"` di dalam `"mcpServers"`:
  ```json
  {
    "mcpServers": {
      "designmd": {
        "command": "npx",
        "args": [
          "-y",
          "designmd-mcp"
        ],
        "env": {
          "DESIGNMD_API_KEY": "dk_your-key-here"
        }
      }
    }
  }
  ```
  *(Setelah mengedit `~/.gemini/config/mcp_config.json` di Antigravity, buka menu `...` > **MCP Servers** lalu klik Refresh atau mulai sesi chat baru).*

---

## 4. Alur Kerja Standar (Workflow) Saat Membangun UI Rangka Hak

Setiap kali **PIC 1 (Eko)** atau **PIC 3 (Ihya)** membangun komponen/halaman baru bersama AI agent, ikuti urutan 4 langkah ini:

1. **Baca Konteks & Aturan:** Agent membaca `AGENTS.md`, `DESIGN.md`, `Jobdesk.md`, dan `Handsoffai.md`.
2. **Cari Struktur Komponen (MCP `21st` — `find`):** Cari referensi tata letak komponen yang bersih (misalnya hero editorial, timeline vertikal, drawer detail, atau split-pane form).
3. **Implementasi dengan Token Rangka Hak:** Tulis kode Next.js + TypeScript + Tailwind menggunakan token warna Dark Editorial Amber (`#0A0A0B` / `#141418` / `#F59E0B`) dan konten Bahasa Indonesia yang manusiawi.
4. **Double Audit (`21st check` + `unslop`):**
   - Jalankan tool `check` dari MCP `21st` untuk memvalidasi kode UI (aksesibilitas, kontras, interaksi).
   - Jalankan skill **`unslop`** untuk melakukan *redline review* akhir agar 100% bebas dari tampilan generik AI sebelum dicatat ke `Handsoffai.md`.
