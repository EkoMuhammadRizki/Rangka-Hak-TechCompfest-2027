export interface TourStep {
  id: string;
  nomor: string;
  route: string;
  target: string;
  halamanLabel: string;
  tema: string;
  judul: string;
  deskripsi: string;
  poin: string[];
  posisiPreferensi: "bottom" | "top";
}

export const TOUR_STORAGE_KEY = "rangka-hak:tour-v1";

export const TOUR_STEPS: TourStep[] = [
  {
    id: "beranda-mulai",
    nomor: "01",
    route: "/",
    target: '[data-tour="hero-mulai"]',
    halamanLabel: "Beranda",
    tema: "tema-kos-gusur",
    judul: "Mulai dari satu cerita",
    deskripsi:
      "Dari beranda, kamu bisa menggeser berkas contoh di samping atau langsung menekan tombol ini untuk menuliskan masalahmu dengan bahasa sehari-hari.",
    poin: [
      "Tulis seperti bercerita ke teman, tidak perlu hafal istilah hukum",
      "Tanpa akun atau login; catatan tersimpan di perangkatmu sendiri",
    ],
    posisiPreferensi: "bottom",
  },
  {
    id: "mulai-cerita",
    nomor: "02",
    route: "/mulai",
    target: '[data-tour="mulai-cerita"]',
    halamanLabel: "Ceritakan masalah",
    tema: "tema-amber",
    judul: "Tulis kronologi di lembar berkas",
    deskripsi:
      "Saat kamu mengetik, fakta penting seperti pihak lawan, waktu kejadian, dan bukti otomatis distabilo sementara warna halaman mengikuti jenis masalahmu.",
    poin: [
      "Belum sempat mengetik? Pinjam cerita contoh di atas lembar kertas",
      "Gunakan tombol tambah fakta di bawah kertas untuk melengkapi bukti",
    ],
    posisiPreferensi: "bottom",
  },
  {
    id: "mulai-submit",
    nomor: "03",
    route: "/mulai",
    target: '[data-tour="mulai-submit"]',
    halamanLabel: "Analisis cerita",
    tema: "tema-order-online",
    judul: "Petakan hak dalam satu klik",
    deskripsi:
      "Sistem mencocokkan ceritamu ke lima masalah harian yang dipetakan dan menyiapkan pertanyaan klarifikasi singkat bila masih ada detail yang perlu dipastikan.",
    poin: [
      "AI hanya membantu klasifikasi dan tidak pernah mengarang nomor pasal",
      "Semua dasar hukum berasal dari data terkurasi yang merujuk peraturan resmi",
    ],
    posisiPreferensi: "top",
  },
  {
    id: "peta-hak",
    nomor: "04",
    route: "/kasus/kos-gusur",
    target: '[data-tour="peta-kanvas"]',
    halamanLabel: "Peta hak",
    tema: "tema-kos-gusur",
    judul: "Telusuri Peta Hak langkah demi langkah",
    deskripsi:
      "Setiap bentuk di peta punya arti: kotak adalah tindakan, kapsul adalah persimpangan pilihan, dan bentuk kertas menandakan surat resmi yang bisa dibuat.",
    poin: [
      "Klik tiap langkah untuk melihat alasan, terjemahan pasal, dan ceklis bukti",
      "Gulir ke bawah untuk melihat Simulator Hasil dari kurasi arsip SIPP MA",
    ],
    posisiPreferensi: "top",
  },
  {
    id: "surat-resmi",
    nomor: "05",
    route: "/surat/kos-gusur/somasi",
    target: '[data-tour="surat-studio"]',
    halamanLabel: "Pembuat surat A4",
    tema: "tema-phk-sepihak",
    judul: "Lengkapi surat dan unduh PDF A4",
    deskripsi:
      "Kolom yang sedang diisi langsung distabilo pada pratinjau kertas A4 di sebelahnya. Kamu juga bisa mengklik bagian surat untuk melompat ke kolom isiannya.",
    poin: [
      "Klik Isi dengan contoh untuk melihat bentuk surat resmi yang utuh",
      "Tekan Unduh PDF atau Cetak untuk menyimpan berkas A4 siap kirim",
    ],
    posisiPreferensi: "top",
  },
  {
    id: "mode-darurat",
    nomor: "06",
    route: "/surat/kos-gusur/somasi",
    target: '[data-tour="nav-darurat"]',
    halamanLabel: "Mode darurat & selesai",
    tema: "tema-darurat",
    judul: "Akses Mode Darurat kapan saja",
    deskripsi:
      "Bila menghadapi situasi mendesak seperti ditangkap polisi, kecelakaan, atau kehilangan dokumen, tombol merah ini membuka panduan 60 detik dan kontak penting seketika.",
    poin: [
      "Pintasan cepat Alt + D membuka Mode Darurat dari halaman mana pun",
      "Kamu bisa mengulang tur ini kapan saja lewat tab Panduan & Tour",
    ],
    posisiPreferensi: "bottom",
  },
];
