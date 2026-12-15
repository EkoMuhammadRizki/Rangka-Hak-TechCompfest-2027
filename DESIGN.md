---
version: "3.0.0"
name: "Rangka-Hak-Berkas-Berwarna"
base_template: "getdesign/resend (adapted for Rangka Hak PRD Bab 8 & unslop)"
description: |
  Sistem desain resmi Rangka Hak. Blok warna pekat yang hangat, satu warna per
  kasus, dengan kertas putih sebagai objek utama dan denah jalan sebagai latar.
  Nilai token untuk kode ada di app/tema.css.

# Warna latar tiap tema. Token lengkapnya ada di app/tema.css.
colors:
  krem: "#F7EDDA"
  amber: "#F6B23C"
  kos-gusur: "#1E5B45"
  phk-sepihak: "#963A25"
  order-online: "#125C61"
  hutang-teman: "#7A2D48"
  kerja-tak-dibayar: "#5C5B1C"
  darurat: "#8E2020"
  malam: "#22382F"
  ink-terang: "#FFF9EC"
  ink-gelap: "#231A12"
  accent-di-latar-pekat: "#FFC84A"
  accent-di-krem: "#A63C0C"
  paper-a4: "#FAF9F5"
  paper-ink: "#141416"

typography:
  h1-editorial:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  h2-editorial:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  h3-ui:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body-base:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  button-label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
  node-label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  legal-document-a4:
    fontFamily: "'Times New Roman', Times, serif"
    fontSize: "12pt"
    fontWeight: 400
    lineHeight: 1.5

rounded:
  none: "0px"
  xs: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"

spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
  xxxl: "48px"
  section-desktop: "80px"
  section-mobile: "48px"
---

# Rangka Hak — Berkas yang Distabilo (`DESIGN.md` v3)

## 1. Arah

- **Produk:** mengubah cerita masalah harian menjadi rute langkah hukum dan surat resmi A4.
- **Karakter:** tenang, tegas, berpihak.
- **Dunia:** berkas kertas di atas denah kota berwarna. Cerita dibaca, kalimat penting distabilo, lalu jadi surat.
- **Momen:** tumpukan berkas di hero, adegan scroll "Dari cerita jadi surat", dan Peta Hak.
- **Tanda khas:** stabilo amber (`.stabilo`) dan garis rute yang menggambar dirinya (`components/Garis.tsx`). Stabilo hanya menandai fakta cerita atau isian surat yang sedang aktif, bukan hiasan.

## 2. Warna

- Warna diatur per blok dengan kelas `tema-*` dari `app/tema.css`. Satu kelas mengganti latar, teks, garis, dan aksen untuk semua komponen di dalamnya.
- Tiap kasus punya satu warna tetap: kos hijau botol, PHK bata, belanja online teal, utang anggur, freelance zaitun. Pakai `tema-${kasusId}`.
- Krem untuk navbar dan halaman bacaan. Amber untuk splash, angka riset, dan halaman Mulai yang masih kosong. Merah hanya untuk Mode Darurat. Hijau malam untuk footer.
- Jangan menulis hex di komponen. Pakai `canvas`, `line`, `ink`, `accent`, `danger`, atau `success`. Teks di atas tombol aksen memakai `text-accent-on`.
- Setiap tema wajib lulus 4,5:1 untuk teks utama, sekunder, redup, dan aksen. `ink-faint` hanya untuk dekorasi.
- Kertas `#FAF9F5` selalu berarti cerita atau surat.
- `LatarPeta` (denah jalan) dipakai di blok pembuka halaman supaya latar tidak polos. Jangan dipasang di belakang teks bacaan panjang.

## 3. Tipografi

- Playfair Display berat 500 untuk judul. Inter untuk antarmuka. Times New Roman untuk isi kertas.
- Font dipasang lokal lewat `@fontsource-variable`, bukan Google Fonts, supaya demo aman tanpa internet.
- Teks bacaan minimal 15px, keterangan minimal 13px. Sentence case, tanpa titik di label.

## 4. Komponen

- **HeroBerkas:** kertas digeser untuk ganti kasus. Arahkan ke kalimat berstabilo untuk melihat pasalnya.
- **SplashScreen:** logo tergambar di atas amber, lalu lima lembar warna kasus menyapu ke atas. Durasi 2,3 detik, sekali per sesi, bisa dilewati dengan klik atau tombol apa pun. Tidak muncul di `/darurat` dan saat pengguna memilih gerak minimal.
- **PetaHak:** bentuk menunjukkan jenis langkah. Kertas = surat, kapsul = persimpangan, kotak = tindakan, tepi hijau = akhir. Stagger 150ms. Kamera mengikuti langkah aktif.
- **NodeDetail:** menempel di kanan peta pada desktop, `LembarBawah` pada layar kecil. Di persimpangan pengguna memilih jalur.
- **RuteMini:** rute ringkas, dipakai di landing dan sebagai navigasi di bawah peta.
- **FormSurat:** kolom yang difokus distabilo di kertas, dan bagian kertas yang diklik memfokuskan kolomnya.
- **Mode darurat:** satu layar penuh, langkah bisa dicentang, nomor telepon paling mudah dijangkau.

## 5. Gerak

- Satu kurva `cubic-bezier(0.22, 1, 0.36, 1)`. Umpan balik 150 sampai 200ms, perpindahan 300 sampai 650ms.
- Gerak harus menjelaskan sesuatu: urutan, hubungan, atau posisi. Tidak ada loop.
- `prefers-reduced-motion` wajib dihormati. Jangan merender DOM berbeda berdasarkan `useReducedMotion`, karena memicu error hydration.

## 6. Larangan

- Kotak di dalam kotak. Pisahkan dengan jarak dan garis hairline dulu.
- Label amber kecil di atas setiap judul, garis kiri tebal pada kartu, navigasi berbentuk pil, badge status hiasan.
- Gradient warna, glow, glassmorphism, emoji, ilustrasi stok, gelembung chat, `transition-all`.
