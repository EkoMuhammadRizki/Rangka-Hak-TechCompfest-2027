# Deploy ke Vercel dan CI

Untuk: Ihya (PIC 3), dengan akses admin ke repo GitHub milik Eko.

## Yang sudah ada di repo

- `.github/workflows/ci.yml` menjalankan typecheck, lint, `npm run verify:data`, dan `npm run build` di setiap push dan pull request. CI juga gagal kalau ada berkas `.env` yang ter-commit.
- `.gitignore` memblokir `.env*`, `.mcp.json`, dan konfigurasi MCP lokal.
- Build tidak butuh `GEMINI_API_KEY`. Kunci hanya dibaca saat runtime di `lib/ai.ts`, dan tanpa kunci `/api/diagnose` otomatis memakai fallback kata kunci.

## Menghubungkan Vercel (sekali saja)

1. Masuk ke https://vercel.com dengan akun GitHub yang punya akses ke repo `Rangka-Hak-TechCompfest-2027`. Kalau repo milik Eko, minta Eko menambahkan akunmu sebagai collaborator, atau Eko yang melakukan langkah ini.
2. Add New → Project → pilih repo. Framework terdeteksi sebagai Next.js; biarkan build command dan output bawaan.
3. Settings → Environment Variables:
   - `GEMINI_API_KEY` = kunci dari Google AI Studio, centang Production dan Preview.
   - Jangan pernah memakai awalan `NEXT_PUBLIC_` untuk kunci ini.
4. Settings → Git → Production Branch = `main`. Branch lain (`PIC-2`, `PIC-3`) otomatis mendapat URL preview.
5. Settings → Domains: ganti nama project menjadi `rangkahak` supaya URL-nya `rangkahak.vercel.app` (kalau masih tersedia).
6. Deploy. Cek dari jendela incognito: `/`, `/mulai`, `/kasus/kos-gusur`, unduh satu PDF surat, `/darurat`, `/tentang`.

## Kalau API key bocor

1. Cabut kuncinya di Google AI Studio saat itu juga.
2. Buat kunci baru dan ganti di Vercel, lalu redeploy.
3. Hapus berkas yang bocor dari repo. Riwayat git tetap menyimpan kunci lama, jadi pencabutan di langkah 1 adalah yang terpenting.

## Catatan batas rate

`middleware.ts` membatasi 10 request per menit per IP dengan memori di dalam proses. Di Vercel, setiap instance punya hitungan sendiri, jadi batasnya longgar saat trafik tinggi. Untuk penjurian ini cukup.
