# Kurasi preseden SIPP MA

Untuk: Ihya (PIC 3) atau siapa pun yang mengisi `data/preseden-sipp.json`.

## Kenapa dikerjakan manual

Direktori putusan MA menolak akses otomatis, dan `AGENTS.md` melarang scraping SIPP. Jadi putusan dicari dan dicatat lewat browser biasa. Jangan pernah mengisi nomor perkara yang tidak kamu buka sendiri: juri bisa mengecek tautannya.

Sampai satu kasus punya minimal **10 putusan** (`minimalPerKasus`), Simulator Hasil kasus itu menampilkan angka ilustrasi dengan label "Ilustrasi". Begitu angka minimal tercapai, simulator otomatis menghitung dari putusan yang kamu catat, tanpa perlu mengubah kode.

## Langkah

1. Buka https://putusan3.mahkamahagung.go.id di browser.
2. Cari dengan kata kunci per kasus, filter jenis "Putusan", tahun 2020–2026:

   | kasusId | Kata kunci yang disarankan | Bentuk nomor perkara |
   |---|---|---|
   | `kos-gusur` | `gugatan sederhana wanprestasi sewa kamar`, `sewa kos wanprestasi` | `…/Pdt.G.S/…` atau `…/Pdt.G/…` |
   | `order-online` | `keberatan putusan BPSK jual beli online`, `gugatan sederhana jual beli online` | `…/Pdt.Sus-BPSK/…`, `…/Pdt.G.S/…` |
   | `hutang-teman` | `gugatan sederhana utang piutang perorangan` | `…/Pdt.G.S/…` |
   | `phk-sepihak` | `PHI pemutusan hubungan kerja PKWT sisa kontrak` | `…/Pdt.Sus-PHI/…` |
   | `kerja-tak-dibayar` | `gugatan sederhana wanprestasi pembayaran jasa` | `…/Pdt.G.S/…` |

   Catatan kurasi 16 Des 2026: dari sekitar 40 perkara "sewa" yang dibuka, hanya 2 yang benar-benar sewa rumah tinggal; sisanya sewa tanah, toko, gudang, atau ternyata utang-piutang. Sengketa kos jarang sampai ke direktori ini. Perkara utang-piutang perorangan (`hutang-teman`) diduga lebih banyak.

   Catatan kurasi kedua, 16 Des 2026 (`hutang-teman`): dugaan di atas ternyata terlalu optimis. Sekitar 75–90% gugatan sederhana (Pdt.G.S) diajukan bank, BPR, atau pengembang; di PN Bondowoso 2024–2025, 19 dari ~25 dari lembaga, dan 6 sisanya bukan pinjaman uang. Hanya 1 putusan lolos. Pencarian "wanprestasi pinjaman uang perorangan" memberi perkara antar-perorangan, tetapi bernomor Pdt.G (gugatan biasa). Saring dari nama Penggugat di tabel info (orang, bukan "PT Bank …") sebelum membuka PDF.

3. Buka putusannya, baca bagian amar (bagian "MENGADILI"), lalu catat satu entri.
4. Jalankan `npm run verify:data`. Script menolak nomor perkara yang formatnya salah, tautan di luar `mahkamahagung.go.id`, dan nomor ganda.
5. Buka `/tentang#preseden` untuk melihat jumlah per kasus.

## Isi satu entri

```json
{
  "nomorPerkara": "12/Pdt.G.S/2023/PN Smg",
  "pengadilan": "PN Semarang",
  "tahun": 2023,
  "kasusId": "hutang-teman",
  "jenisPerkara": "Gugatan sederhana wanprestasi utang-piutang",
  "posisiWarga": "penggugat",
  "hasil": "dikabulkan",
  "durasiHari": 24,
  "urlSumber": "https://putusan3.mahkamahagung.go.id/direktori/putusan/....html",
  "ringkasan": "Tergugat meminjam Rp 4 juta lewat transfer dan tidak membayar setelah somasi. Gugatan dikabulkan seluruhnya.",
  "dikurasiOleh": "Ihya",
  "tanggalKurasi": "2026-12-17"
}
```

Contoh di atas hanya menunjukkan format. Nomor dan tautannya bukan putusan sungguhan, jadi jangan disalin ke data.

- `posisiWarga`: kedudukan pihak yang diwakili pengguna Rangka Hak (penyewa, pembeli, pekerja, pemberi pinjaman). `penggugat` bila dia yang menggugat, `tergugat` bila dia yang digugat, misalnya pemilik kos menggugat penyewa.
- `hasil`: amar atas gugatan pokok (bukan gugatan balik): `dikabulkan`, `dikabulkan-sebagian`, `ditolak`, `tidak-dapat-diterima`, atau `damai` (akta perdamaian atau gugatan dicabut karena damai).
- `durasiHari`: dari tanggal register sampai tanggal putusan. Kalau hanya ada tanggal putusan, kosongkan entri itu dan cari putusan lain.
- `ringkasan`: maksimal 300 karakter. Jangan menulis nama para pihak; cukup peran ("Penggugat", "Tergugat").

## Cara simulator menghitung

Hasil dibaca dari sisi warga:

- Warga sebagai penggugat: menang = `dikabulkan` + `dikabulkan-sebagian`, kalah = `ditolak` + `tidak-dapat-diterima`
- Warga sebagai tergugat: kebalikannya
- Mediasi berhasil = `damai`
- Estimasi waktu = rentang persentil 25–75 dari `durasiHari`

Logikanya ada di `lib/preseden.ts`.
