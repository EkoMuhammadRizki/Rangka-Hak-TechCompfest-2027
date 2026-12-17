import type {
  DiagnoseResponsePayload,
  KasusDetail,
  KasusSlug,
  SituasiDarurat,
  SuratSlug,
  SuratTemplateConfig,
} from "@/lib/types";
import kosGusurJson from "@/data/kasus/kos-gusur.json";
import phkSepihakJson from "@/data/kasus/phk-sepihak.json";
import orderOnlineJson from "@/data/kasus/order-online.json";
import hutangTemanJson from "@/data/kasus/hutang-teman.json";
import kerjaTakDibayarJson from "@/data/kasus/kerja-tak-dibayar.json";
import daruratJson from "@/data/darurat.json";

export interface PersonaContoh {
  id: string;
  labelSingkat: string;
  peran: string;
  kasusId: KasusSlug;
  cerita: string;
}

export const CONTOH_CEPAT_PERSONA: PersonaContoh[] = [
  {
    id: "bayu-kos",
    labelSingkat: "Kos diminta pindah mendadak",
    peran: "Bayu, 22 tahun — Mahasiswa rantau",
    kasusId: "kos-gusur",
    cerita:
      "Saya mahasiswa rantau. Semalam pemilik kos mengirim pesan WhatsApp bahwa kamar kos saya mau dipakai keluarganya dan saya diminta mengosongkan kamar besok sore, padahal uang sewa sudah saya bayar lunas sampai akhir bulan depan.",
  },
  {
    id: "nadira-phk",
    labelSingkat: "PHK sepihak tanpa uang pesangon",
    peran: "Nadira, 25 tahun — Staf operasional kontrak",
    kasusId: "phk-sepihak",
    cerita:
      "Saya bekerja dengan kontrak PKWT selama 12 bulan. Baru berjalan 7 bulan, HRD memanggil saya hari Jumat dan mengatakan mulai Senin saya tidak perlu masuk lagi karena efisiensi tanpa kompensasi sisa kontrak.",
  },
  {
    id: "dimas-freelance",
    labelSingkat: "Proyek selesai tapi klien tidak bayar",
    peran: "Dimas, 24 tahun — Desainer lepas",
    kasusId: "kerja-tak-dibayar",
    cerita:
      "Saya mengerjakan desain identitas visual dan website untuk sebuah usaha kuliner senilai Rp 4.500.000. Semua file final sudah disetujui dan dipakai di Instagram mereka sejak tiga minggu lalu, tetapi invoice pelunasan tidak dibayar dan pesan saya diabaikan.",
  },
];

// Sumber tunggal konten hukum ada di data/kasus/*.json (dikurasi PIC 2 & PIC 3,
// divalidasi kasusDetailSchema lewat `npm run verify:data`). Frontend dan API membaca file yang sama.
export const KASUS_DATA: Record<KasusSlug, KasusDetail> = {
  "kos-gusur": kosGusurJson as KasusDetail,
  "phk-sepihak": phkSepihakJson as KasusDetail,
  "order-online": orderOnlineJson as KasusDetail,
  "hutang-teman": hutangTemanJson as KasusDetail,
  "kerja-tak-dibayar": kerjaTakDibayarJson as KasusDetail,
};

export const KASUS_LIST: KasusDetail[] = [
  KASUS_DATA["kos-gusur"],
  KASUS_DATA["phk-sepihak"],
  KASUS_DATA["order-online"],
  KASUS_DATA["hutang-teman"],
  KASUS_DATA["kerja-tak-dibayar"],
];

export const SURAT_TEMPLATES: Record<SuratSlug, SuratTemplateConfig> = {
  somasi: {
    id: "somasi",
    nama: "Surat Somasi (Peringatan Hukum Resmi)",
    perihalResmi: "SOMASI / TEGURAN HUKUM PEMENUHAN KEWAJIBAN",
    deskripsi:
      "Peringatan tertulis resmi yang menetapkan tenggat waktu penyelesaian sebelum menempuh jalur mediasi atau gugatan pengadilan.",
    tujuanInstansi: "Pihak Lawan (Pemilik Kos / Klien / Peminjam / Penjual)",
    fieldsRequired: [
      {
        id: "kotaTanggal",
        label: "Kota Pembuatan Surat",
        type: "text",
        placeholder: "Contoh: Semarang",
        required: true,
      },
      {
        id: "namaPengirim",
        label: "Nama Lengkap Kamu",
        type: "text",
        placeholder: "Contoh: Bayu Pratama",
        required: true,
      },
      {
        id: "alamatPengirim",
        label: "Alamat & Kontak Kamu",
        type: "textarea",
        placeholder: "Alamat lengkap beserta nomor telepon/email aktif",
        required: true,
      },
      {
        id: "namaPenerima",
        label: "Nama Pihak yang Dituju",
        type: "text",
        placeholder: "Nama pemilik kos, nama perusahaan/klien, atau nama peminjam",
        required: true,
      },
      {
        id: "alamatPenerima",
        label: "Alamat Pihak yang Dituju",
        type: "textarea",
        placeholder: "Alamat lengkap tujuan pengiriman surat",
        required: true,
      },
      {
        id: "tanggalKejadian",
        label: "Tanggal Kejadian atau Jatuh Tempo",
        type: "date",
        placeholder: "",
        required: true,
      },
      {
        id: "isiMasalah",
        label: "Kronologi Singkat & Bukti Kesepakatan",
        type: "textarea",
        placeholder:
          "Jelaskan kapan kesepakatan dibuat, berapa nilai uang/sewa yang sudah dibayar, dan pelanggaran apa yang terjadi",
        required: true,
      },
      {
        id: "tuntutan",
        label: "Penyelesaian yang Kamu Minta (Tenggat 7 Hari)",
        type: "textarea",
        placeholder:
          "Contoh: Mengembalikan sisa uang sewa sebesar Rp 1.500.000 secara penuh atau memberikan hak tinggal sampai masa sewa berakhir",
        required: true,
      },
    ],
    pembuka:
      "Dengan hormat, melalui surat ini saya menyampaikan peringatan hukum resmi (Somasi) sehubungan dengan belum dipenuhinya kewajiban hukum Saudara/i berdasarkan kesepakatan yang telah berjalan.",
    dasarPernyataan:
      "Berdasarkan Pasal 1338 dan Pasal 1238 Kitab Undang-Undang Hukum Perdata (KUHPerdata), setiap kesepakatan yang dibuat secara sah mengikat kedua belah pihak dan kelalaian dalam memenuhi kewajiban tersebut merupakan bentuk wanprestasi.",
    penutup:
      "Oleh karena itu, saya memberikan waktu paling lambat 7 (tujuh) hari kalender sejak tanggal surat ini diterima bagi Saudara/i untuk memenuhi penyelesaian di atas secara kekeluargaan. Apabila hingga batas waktu tersebut tidak ada penyelesaian nyata, maka saya akan menempuh langkah hukum lebih lanjut melalui instansi berwenang maupun Gugatan Sederhana di Pengadilan Negeri.",
  },

  teguran: {
    id: "teguran",
    nama: "Surat Teguran & Ajakan Perundingan",
    perihalResmi: "KEBERATAN TERTULIS DAN UNDANGAN PERUNDINGAN PENYELESAIAN",
    deskripsi:
      "Surat resmi tahap awal untuk menolak tindakan sepihak (seperti PHK lisan atau keterlambatan pembayaran fee) sekaligus mengundang perundingan.",
    tujuanInstansi: "Manajemen Perusahaan / HRD / Klien Pemberi Kerja",
    fieldsRequired: [
      {
        id: "kotaTanggal",
        label: "Kota Pembuatan Surat",
        type: "text",
        placeholder: "Contoh: Jakarta Selatan",
        required: true,
      },
      {
        id: "namaPengirim",
        label: "Nama Lengkap Kamu",
        type: "text",
        placeholder: "Contoh: Nadira Putri",
        required: true,
      },
      {
        id: "alamatPengirim",
        label: "Alamat & Kontak Kamu",
        type: "textarea",
        placeholder: "Alamat domisili dan nomor telepon/email",
        required: true,
      },
      {
        id: "namaPenerima",
        label: "Nama Pimpinan / HRD / Klien",
        type: "text",
        placeholder: "Contoh: Pimpinan HRD PT Maju Bersama",
        required: true,
      },
      {
        id: "alamatPenerima",
        label: "Alamat Perusahaan / Instansi",
        type: "textarea",
        placeholder: "Alamat kantor penerima surat",
        required: true,
      },
      {
        id: "tanggalKejadian",
        label: "Tanggal Pemberitahuan / Jatuh Tempo",
        type: "date",
        placeholder: "",
        required: true,
      },
      {
        id: "isiMasalah",
        label: "Duduk Perkara & Dasar Kontrak",
        type: "textarea",
        placeholder:
          "Uraikan nomor/tanggal kontrak kerja atau invoice proyek serta tindakan sepihak yang terjadi",
        required: true,
      },
      {
        id: "tuntutan",
        label: "Usulan Penyelesaian & Jadwal Pertemuan",
        type: "textarea",
        placeholder:
          "Contoh: Meminta pertemuan perundingan Bipartit dalam 5 hari kerja untuk menyelesaikan hak kompensasi sisa masa kontrak sesuai UU Ketenagakerjaan",
        required: true,
      },
    ],
    pembuka:
      "Dengan hormat, menindaklanjuti permasalahan terkait pelaksanaan hubungan kerja/kontrak jasa yang terjadi, bersama surat ini saya menyampaikan keberatan tertulis sekaligus permohonan klarifikasi dan perundingan resmi.",
    dasarPernyataan:
      "Sesuai ketentuan peraturan perundang-undangan yang berlaku di Indonesia (UU No. 13 Tahun 2003 jo. PP No. 35 Tahun 2021 serta KUHPerdata), pengakhiran kontrak secara sepihak maupun penahanan hak pembayaran tanpa dasar hukum yang sah menimbulkan kewajiban pemenuhan hak kompensasi.",
    penutup:
      "Saya sangat mengharapkan kesediaan Saudara/i untuk memberikan tanggapan tertulis dan menjadwalkan perundingan musyawarah dalam waktu paling lambat 5 (lima) hari kerja sejak surat ini diterima agar permasalahan ini dapat diselesaikan secara baik.",
  },

  pengaduan: {
    id: "pengaduan",
    nama: "Surat Pengaduan Resmi Instansi (Disnaker / BPSK)",
    perihalResmi: "PERMOHONAN PENCATATAN PENGADUAN DAN MEDIASI SENGKETA",
    deskripsi:
      "Surat pengaduan formal kepada Dinas Tenaga Kerja (perselisihan PHK/upah) atau Badan Penyelesaian Sengketa Konsumen (BPSK).",
    tujuanInstansi: "Kepala Dinas Tenaga Kerja atau Ketua BPSK Kota/Kabupaten",
    fieldsRequired: [
      {
        id: "kotaTanggal",
        label: "Kota/Kabupaten Pengajuan",
        type: "text",
        placeholder: "Contoh: Kota Bandung",
        required: true,
      },
      {
        id: "namaPengirim",
        label: "Nama Lengkap Pelapor",
        type: "text",
        placeholder: "Nama lengkap sesuai KTP",
        required: true,
      },
      {
        id: "alamatPengirim",
        label: "Alamat Sesuai Domisili & Nomor HP",
        type: "textarea",
        placeholder: "Alamat lengkap pelapor dan nomor WhatsApp aktif",
        required: true,
      },
      {
        id: "namaPenerima",
        label: "Instansi Tujuan Pengaduan",
        type: "text",
        placeholder: "Contoh: Kepala Dinas Tenaga Kerja Kota Bandung / Ketua BPSK",
        required: true,
      },
      {
        id: "alamatPenerima",
        label: "Nama & Alamat Pihak Terlapor (Perusahaan / Pelaku Usaha)",
        type: "textarea",
        placeholder: "Tulis nama perusahaan/toko terlapor beserta alamat lengkapnya",
        required: true,
      },
      {
        id: "tanggalKejadian",
        label: "Tanggal Mulai Sengketa",
        type: "date",
        placeholder: "",
        required: true,
      },
      {
        id: "isiMasalah",
        label: "Kronologi Sengketa & Upaya Awal yang Sudah Ditempuh",
        type: "textarea",
        placeholder:
          "Jelaskan kronologi kejadian serta upaya teguran/bipartit yang sudah pernah dikirim namun belum membuahkan kesepakatan",
        required: true,
      },
      {
        id: "tuntutan",
        label: "Pokok Permohonan kepada Instansi",
        type: "textarea",
        placeholder:
          "Contoh: Memohon pemanggilan mediasi resmi serta penerbitan anjuran pemenuhan hak kompensasi sebesar Rp ...",
        required: true,
      },
    ],
    pembuka:
      "Dengan hormat, saya yang bertanda tangan di bawah ini mengajukan permohonan pencatatan pengaduan dan fasilitasi penyelesaian sengketa terhadap pihak Terlapor sebagaimana tercantum dalam surat ini.",
    dasarPernyataan:
      "Sebelum mengajukan pengaduan ini, saya telah berupaya menempuh komunikasi dan menyampaikan teguran tertulis secara langsung kepada pihak Terlapor, namun hingga saat ini belum tercapai penyelesaian yang memenuhi hak hukum saya.",
    penutup:
      "Sehubungan dengan hal tersebut, saya memohon kiranya Bapak/Ibu berkenan memanggil kedua belah pihak untuk dilakukan pemeriksaan dan mediasi sesuai kewenangan peraturan perundang-undangan. Sebagai kelengkapan, turut saya lampirkan salinan identitas, bukti kesepakatan/transaksi, dan surat teguran sebelumnya.",
  },

  kuasa: {
    id: "kuasa",
    nama: "Surat Kuasa Pendampingan",
    perihalResmi: "SURAT KUASA KHUSUS PENDAMPINGAN PENYELESAIAN SENGKETA",
    deskripsi:
      "Surat pemberian kuasa khusus kepada pendamping hukum (LBH/BKBH Kampus, Serikat Pekerja, atau kerabat keluarga dalam mediasi/gugatan sederhana).",
    tujuanInstansi: "Penerima Kuasa (Pendamping LBH / Serikat Pekerja / Keluarga)",
    fieldsRequired: [
      {
        id: "kotaTanggal",
        label: "Kota Penandatanganan",
        type: "text",
        placeholder: "Contoh: Yogyakarta",
        required: true,
      },
      {
        id: "namaPengirim",
        label: "Nama Pemberi Kuasa (Kamu)",
        type: "text",
        placeholder: "Nama lengkap sesuai KTP",
        required: true,
      },
      {
        id: "alamatPengirim",
        label: "NIK & Alamat Pemberi Kuasa",
        type: "textarea",
        placeholder: "Alamat lengkap sesuai KTP",
        required: true,
      },
      {
        id: "namaPenerima",
        label: "Nama Penerima Kuasa (Pendamping)",
        type: "text",
        placeholder: "Nama pendamping LBH, pengurus serikat pekerja, atau anggota keluarga",
        required: true,
      },
      {
        id: "alamatPenerima",
        label: "Kedudukan & Alamat Penerima Kuasa",
        type: "textarea",
        placeholder: "Contoh: Pendamping Hukum pada BKBH / LBH beserta alamat kantor",
        required: true,
      },
      {
        id: "tanggalKejadian",
        label: "Tanggal Pemberian Kuasa",
        type: "date",
        placeholder: "",
        required: true,
      },
      {
        id: "isiMasalah",
        label: "Pokok Perkara yang Dikuasakan (KHUSUS)",
        type: "textarea",
        placeholder:
          "Contoh: Mendampingi dan mewakili Pemberi Kuasa dalam perundingan mediasi perselisihan PHK terhadap PT ...",
        required: true,
      },
      {
        id: "tuntutan",
        label: "Rincian Kewenangan Penerima Kuasa",
        type: "textarea",
        placeholder:
          "Contoh: Menghadiri pertemuan mediasi, menyampaikan dokumen bukti, melakukan negosiasi penyelesaian damai, dan menyusun draf kesepakatan",
        required: true,
      },
    ],
    pembuka:
      "Yang bertanda tangan di bawah ini selaku Pemberi Kuasa, dengan ini memberikan Kuasa Khusus kepada Penerima Kuasa untuk mendampingi dan mengurus kepentingan hukum Pemberi Kuasa.",
    dasarPernyataan:
      "Pemberian kuasa khusus ini didasarkan pada Pasal 1792 dan Pasal 1795 KUHPerdata untuk bertindak terbatas pada pokok sengketa yang disebutkan secara tegas di bawah ini.",
    penutup:
      "Surat Kuasa Khusus ini diberikan dengan hak retensi sesuai hukum yang berlaku dan berlaku efektif sejak tanggal ditandatangani hingga pokok permasalahan dinyatakan selesai atau kuasa ini dicabut secara tertulis.",
  },

  mediasi: {
    id: "mediasi",
    nama: "Surat Permohonan Mediasi Damai",
    perihalResmi: "PERMOHONAN FASILITASI MEDIASI PENYELESAIAN SENGKETA",
    deskripsi:
      "Permohonan resmi untuk mengadakan pertemuan musyawarah damai dengan penengah netral (Ketua RT/RW, Kelurahan, atau forum mediasi).",
    tujuanInstansi: "Penengah Netral (Ketua RT/RW / Lurah) atau Pihak Lawan",
    fieldsRequired: [
      {
        id: "kotaTanggal",
        label: "Kota Pembuatan Surat",
        type: "text",
        placeholder: "Contoh: Surabaya",
        required: true,
      },
      {
        id: "namaPengirim",
        label: "Nama Pemohon Mediasi (Kamu)",
        type: "text",
        placeholder: "Nama lengkap kamu",
        required: true,
      },
      {
        id: "alamatPengirim",
        label: "Alamat & Nomor Kontak Kamu",
        type: "textarea",
        placeholder: "Alamat tempat tinggal/kos dan nomor HP aktif",
        required: true,
      },
      {
        id: "namaPenerima",
        label: "Ditujukan Kepada (Mediator / Pengurus Wilayah)",
        type: "text",
        placeholder: "Contoh: Bapak/Ibu Lurah ... atau Ketua RW ...",
        required: true,
      },
      {
        id: "alamatPenerima",
        label: "Identitas & Alamat Pihak Kedua yang Diundang Mediasi",
        type: "textarea",
        placeholder: "Nama dan alamat pemilik kos / peminjam uang yang ingin dimediasi",
        required: true,
      },
      {
        id: "tanggalKejadian",
        label: "Usulan Tanggal Pertemuan Mediasi",
        type: "date",
        placeholder: "",
        required: true,
      },
      {
        id: "isiMasalah",
        label: "Ringkasan Permasalahan",
        type: "textarea",
        placeholder:
          "Uraikan secara singkat dan objektif permasalahan sewa atau utang-piutang yang membutuhkan penengah",
        required: true,
      },
      {
        id: "tuntutan",
        label: "Harapan Kesepakatan Damai",
        type: "textarea",
        placeholder:
          "Contoh: Menyepakati pengembalian sisa dana sewa secara tertulis di hadapan saksi pengurus wilayah",
        required: true,
      },
    ],
    pembuka:
      "Dengan hormat, mengutamakan asas musyawarah dan penyelesaian sengketa secara damai, melalui surat ini saya mengajukan permohonan fasilitasi mediasi atas permasalahan perdata yang sedang terjadi.",
    dasarPernyataan:
      "Langkah mediasi ini diajukan dengan itikad baik selaras dengan semangat penyelesaian sengketa alternatif dan Pasal 1851 KUHPerdata agar kedua belah pihak dapat mencapai kesepakatan tertulis yang adil tanpa harus menempuh proses pengadilan.",
    penutup:
      "Besar harapan saya kiranya Bapak/Ibu berkenan memfasilitasi jadwal pertemuan mediasi tersebut. Atas perhatian, waktu, dan kesediaannya menjadi penengah yang objektif, saya ucapkan terima kasih.",
  },
};

// Konten Mode Darurat ada di data/darurat.json (divalidasi daruratFileSchema).
export const DARURAT_DATA: SituasiDarurat[] = daruratJson.situasi as SituasiDarurat[];

/** Cocokkan kata utuh beserta akhiran umum, supaya "kosong" tidak terbaca "kos". */
function cocokKata(teks: string, kata: string): boolean {
  return new RegExp(`\\b${kata}(?:ku|mu|nya|an)?\\b`).test(teks);
}

export function fallbackDiagnoseClient(
  ceritaRaw: string,
  jawabanKlarifikasi?: Record<string, string>
): DiagnoseResponsePayload {
  const cerita = ceritaRaw.trim();
  const lower = cerita.toLowerCase();

  const scores: Record<KasusSlug, number> = {
    "kos-gusur": 0,
    "phk-sepihak": 0,
    "order-online": 0,
    "hutang-teman": 0,
    "kerja-tak-dibayar": 0,
  };

  const rules: Array<{ slug: KasusSlug; keywords: string[]; weight: number }> = [
    {
      slug: "kos-gusur",
      keywords: [
        "kos",
        "kost",
        "kontrakan",
        "sewa kamar",
        "ibu kos",
        "bapak kos",
        "pemilik kos",
        "digusur",
        "diusir",
        "pindah besok",
        "mengosongkan kamar",
      ],
      weight: 2,
    },
    {
      slug: "phk-sepihak",
      keywords: [
        "phk",
        "dipecat",
        "pemecatan",
        "dirumahkan",
        "diputus kontrak",
        "diberhentikan",
        "pesangon",
        "pkwt",
        "pkwtt",
        "hrd",
        "resign paksa",
        "kontrak kerja diputus",
        "efisiensi karyawan",
      ],
      weight: 2,
    },
    {
      slug: "order-online",
      keywords: [
        "beli online",
        "belanja online",
        "marketplace",
        "tokopedia",
        "shopee",
        "tiktok shop",
        "paket",
        "unboxing",
        "barang rusak",
        "barang tidak sampai",
        "olshop",
        "cod",
        "penjual online",
        "penjual",
        "seller",
        "toko online",
        "online shop",
        "lazada",
        "barang palsu",
        "barang tidak dikirim",
        "barang belum sampai",
        "barang belum dikirim",
        "pesanan",
        "resi",
      ],
      weight: 2,
    },
    {
      slug: "hutang-teman",
      keywords: [
        "hutang",
        "utang",
        "pinjam uang",
        "meminjam uang",
        "pinjam duit",
        "jatuh tempo",
        "ditagih",
        "teman pinjam",
        "pinjam",
        "meminjam",
        "minjam",
        "pinjaman",
        "belum mengembalikan uang",
      ],
      weight: 2,
    },
    {
      slug: "kerja-tak-dibayar",
      keywords: [
        "freelance",
        "freelancer",
        "client",
        "tidak digaji",
        "belum digaji",
        "gaji belum dibayar",
        "magang",
        "proyek",
        "klien",
        "invoice",
        "fee",
        "honor",
        "gaji ditahan",
        "upah tidak dibayar",
        "belum dibayar",
        "desain dipakai",
      ],
      weight: 2,
    },
  ];

  for (const rule of rules) {
    for (const kw of rule.keywords) {
      if (cocokKata(lower, kw)) {
        scores[rule.slug] += rule.weight;
      }
    }
  }

  let bestSlug: KasusSlug | null = null;
  let maxScore = 0;

  for (const slug of Object.keys(scores) as KasusSlug[]) {
    if (scores[slug] > maxScore) {
      maxScore = scores[slug];
      bestSlug = slug;
    }
  }

  if (!bestSlug || maxScore === 0) {
    return {
      kategori: "lain",
      confidence: 0.35,
      ringkasan:
        "Cerita yang kamu sampaikan belum mengarah spesifik pada satu dari 5 cakupan kasus harian Rangka Hak.",
      klarifikasi: [],
      mesin: { jenis: "kata-kunci" },
      pesanLuarCakupan:
        "Saat ini Rangka Hak difokuskan secara ketat pada 5 masalah harian (sewa kos digusur, PHK sepihak, belanja online bermasalah, utang pribadi, dan kerja/freelance tak dibayar). Untuk masalah hukum di luar kelima topik tersebut atau kasus pidana berat, kami menyarankan kamu menghubungi LBH terdekat.",
    };
  }

  const kasus = KASUS_DATA[bestSlug];
  const hasAnsweredClarification =
    jawabanKlarifikasi && Object.keys(jawabanKlarifikasi).length > 0;

  const computedConfidence = hasAnsweredClarification
    ? 0.92
    : maxScore >= 6
      ? 0.86
      : 0.72;

  const detailKlarifikasi = hasAnsweredClarification
    ? ` Konteks tambahan: ${Object.values(jawabanKlarifikasi).join("; ")}.`
    : "";

  return {
    kategori: bestSlug,
    confidence: computedConfidence,
    ringkasan: `${kasus.ringkasanDefault}${detailKlarifikasi}`,
    klarifikasi: computedConfidence >= 0.8 ? [] : kasus.klarifikasi,
    mesin: { jenis: "kata-kunci" },
  };
}
