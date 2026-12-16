# Survei validasi (minimal 30 responden)

Untuk: Ihya (PIC 3). Dibuat di Google Form, disebar ke mahasiswa dan pekerja muda.

## Pembuka formulir

> Survei 3 menit tentang masalah hukum sehari-hari yang pernah kamu alami. Jawaban anonim dan hanya dipakai untuk riset lomba Techcomfest 2027 tim Rangka Hak. Tidak ada pertanyaan nama, nomor HP, atau email.

## Tujuh pertanyaan

1. **Dalam 3 tahun terakhir, pernahkah kamu mengalami salah satu masalah ini?** (kotak centang)
   Kos/kontrakan diminta pindah mendadak · PHK atau kontrak kerja diputus sepihak · Belanja online bermasalah atau tertipu · Uang yang dipinjam teman tidak dikembalikan · Kerja, magang, atau freelance tidak dibayar · Tidak pernah
2. **Apa yang pertama kali kamu lakukan?** (pilihan ganda)
   Diam/merelakan · Cerita ke teman atau keluarga · Cari di Google atau media sosial · Menghubungi pihak yang bermasalah · Melapor ke instansi (polisi, Disnaker, BPSK, dll.) · Menghubungi LBH atau pengacara
3. **Saat itu, apakah kamu tahu hak hukummu?** (skala 1–5, 1 = sama sekali tidak tahu)
4. **Apakah kamu tahu ke mana harus mengadu?** Ya · Ragu-ragu · Tidak
5. **Kira-kira berapa kerugianmu?** (opsional) Di bawah Rp 500 ribu · Rp 500 ribu–2 juta · Rp 2–10 juta · Di atas Rp 10 juta · Tidak berupa uang
6. **Apakah masalahnya akhirnya selesai?** Selesai sesuai harapan · Selesai sebagian · Tidak selesai · Masih berjalan
7. **Apa yang paling kamu butuhkan saat itu?** (pilih maksimal 2)
   Tahu langkah pertama · Contoh surat resmi · Penjelasan pasal dengan bahasa sederhana · Kontak bantuan hukum gratis · Teman yang menemani · Lainnya

## Rekap untuk landing page dan video

Isi tabel ini setelah responden ≥ 30, lalu kirim ke Eko (PIC 1) untuk dipasang di `components/landing/AngkaRiset.tsx`:

| Statistik | Rumus | Hasil |
|---|---|---|
| Pernah mengalami minimal satu dari 5 masalah | responden P1 selain "Tidak pernah" ÷ total | 91% (40 dari 44) |
| Tidak tahu harus mengadu ke mana | P4 "Tidak" + "Ragu-ragu" ÷ yang pernah mengalami | 68% (27 dari 40) |
| Masalah tidak selesai | P6 "Tidak selesai" ÷ yang pernah mengalami | 28% (11 dari 40) |

Rekap 16 Desember 2026: 44 responden. Angka 68% dipasang di landing (`AngkaRiset.tsx`).

Cantumkan jumlah responden dan tanggal survei di sumbernya, misalnya "Survei tim, 34 responden, 14–17 Desember 2026". Simpan ekspor CSV di Drive tim, bukan di repo.
