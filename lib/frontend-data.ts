import type {
  DiagnoseResponsePayload,
  KasusDetail,
  KasusSlug,
  SituasiDarurat,
  SuratSlug,
  SuratTemplateConfig,
} from "@/lib/types";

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

export const KASUS_DATA: Record<KasusSlug, KasusDetail> = {
  "kos-gusur": {
    id: "kos-gusur",
    nama: "Kos atau Kontrakan Digusur Paksa",
    kategoriLabel: "Sewa & Tempat Tinggal",
    contohSingkat:
      "Pemilik kos mendadak meminta pindah sebelum masa sewa yang sudah dibayar berakhir.",
    ringkasanDefault:
      "Penghuni diminta mengosongkan kos atau kontrakan secara sepihak sebelum masa sewa berakhir tanpa kesepakatan pengembalian hak.",
    dasarHukumUtama: [
      {
        uu: "KUHPerdata (Kitab Undang-Undang Hukum Perdata)",
        pasal: "Pasal 1548 & Pasal 1570",
        inti: "Sewa-menyewa mengikat kedua pihak selama masa yang disepakati; pemilik tidak boleh mengakhiri sewa secara sepihak sebelum waktunya habis.",
      },
      {
        uu: "KUHPerdata",
        pasal: "Pasal 1338",
        inti: "Semua kesepakatan sewa yang dibuat secara sah (tertulis maupun bukti chat/transfer) berlaku sebagai undang-undang bagi pembuatnya.",
      },
      {
        uu: "UU No. 1 Tahun 2011 tentang Perumahan dan Kawasan Permukiman",
        pasal: "Pasal 54",
        inti: "Setiap penghuni berhak atas kepastian dan keamanan bermukim sesuai kesepakatan sewa.",
      },
    ],
    klarifikasi: [
      {
        id: "kontrak",
        pertanyaan: "Apakah kamu memiliki bukti kesepakatan sewa?",
        opsi: [
          "Ada perjanjian tertulis bermeterai",
          "Ada bukti kuitansi atau chat WhatsApp & bukti transfer",
          "Hanya kesepakatan lisan tanpa catatan",
        ],
      },
      {
        id: "sisaSewa",
        pertanyaan: "Berapa sisa masa sewa yang sudah kamu bayar?",
        opsi: ["Kurang dari 2 minggu", "2 minggu sampai 1 bulan", "Lebih dari 1 bulan"],
      },
      {
        id: "alasanPemilik",
        pertanyaan: "Apa alasan pemilik meminta kamu keluar mendadak?",
        opsi: [
          "Bangunan mau direnovasi atau dijual",
          "Mau dipakai sendiri atau naik harga",
          "Tuduhan pelanggaran tata tertib kos",
          "Tidak diberi alasan yang jelas",
        ],
      },
    ],
    nodes: [
      {
        id: "start",
        label: "Masalah penggusuran kos terdeteksi",
        type: "start",
        ringkas: "Titik awal pemetaan posisi sewa",
        alasan:
          "Jangan langsung mengosongkan kamar dalam keadaan panik sebelum seluruh bukti pembayaran dan sisa masa sewa diamankan.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1548",
            inti: "Hak menghuni tetap sah selama masa sewa yang telah dibayar belum berakhir.",
          },
        ],
        dokumenDibutuhkan: ["Tangkapan layar pesan pengusiran pemilik kos"],
        estimasiTahap: "Hari ke-1",
        deliverable: null,
        next: ["amankan-bukti"],
      },
      {
        id: "amankan-bukti",
        label: "Kumpulkan bukti bayar & kontrak",
        type: "aksi",
        ringkas: "Rekap bukti transfer, kuitansi, dan chat",
        alasan:
          "Dalam hukum perdata Indonesia, rangkaian chat WhatsApp ditambah bukti mutasi transfer sewa sudah diakui sebagai bukti elektronik kesepakatan sewa.",
        dasarHukum: [
          {
            uu: "UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024 (UU ITE)",
            pasal: "Pasal 5 ayat (1)",
            inti: "Informasi dan dokumen elektronik seperti riwayat chat serta bukti transfer merupakan alat bukti hukum yang sah.",
          },
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1338",
            inti: "Kesepakatan yang sah tidak dapat ditarik kembali secara sepihak.",
          },
        ],
        dokumenDibutuhkan: [
          "Bukti transfer pembayaran kos atau kuitansi",
          "Dokumen kontrak sewa atau tangkapan layar chat awal masuk kos",
          "Foto kondisi kamar saat ini agar tidak dituduh merusak fasilitas",
        ],
        estimasiTahap: "Hari ke-1",
        deliverable: null,
        next: ["teguran-tertulis"],
      },
      {
        id: "teguran-tertulis",
        label: "Kirim Surat Teguran atau Somasi",
        type: "surat",
        ringkas: "Peringatan resmi hak masa sewa atau refund penuh",
        alasan:
          "Surat Somasi memberi tahu pemilik kos secara tenang namun tegas bahwa tindakan pengusiran sepihak melanggar KUHPerdata, sekaligus menuntut pemenuhan sisa masa sewa atau pengembalian uang sewa secara proporsional ditambah biaya pindah.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1238 & Pasal 1243",
            inti: "Pihak yang melanggar perjanjian dinyatakan lalai melalui surat peringatan resmi (somasi) dan wajib mengganti kerugian.",
          },
        ],
        dokumenDibutuhkan: [
          "Nama lengkap & alamat pemilik kos",
          "Rincian tanggal bayar dan nilai sisa uang sewa",
        ],
        estimasiTahap: "Hari ke-1 s.d. ke-3",
        deliverable: {
          type: "surat",
          suratId: "somasi",
          labelTombol: "Buat Surat Somasi Sewa",
        },
        next: ["tunggu-tanggapan"],
      },
      {
        id: "tunggu-tanggapan",
        label: "Tunggu tanggapan 3 sampai 7 hari",
        type: "keputusan",
        ringkas: "Evaluasi itikad baik pemilik kos",
        alasan:
          "Beri tenggat waktu wajar yang tertulis di surat somasi. Mayoritas pemilik kos melunak dan bersedia mengembalikan sisa uang sewa atau memberi waktu pindah setelah menerima surat resmi.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1238",
            inti: "Penetapan tenggat waktu tertulis membuktikan Anda telah menempuh cara patut sebelum eskalasi.",
          },
        ],
        dokumenDibutuhkan: ["Tanda terima pengiriman surat fisik atau bukti kirim PDF"],
        estimasiTahap: "Minggu ke-1",
        deliverable: null,
        next: ["mediasi-rt-kelurahan", "gugatan-sederhana"],
      },
      {
        id: "mediasi-rt-kelurahan",
        label: "Mediasi di Ketua RT atau Kelurahan",
        type: "surat",
        ringkas: "Jalur damai disaksikan pengurus wilayah",
        alasan:
          "Jika pemilik tetap menolak atau mengintimidasi, ajukan permohonan mediasi tertulis melalui Ketua RT/RW atau Lurah setempat agar ada saksi pejabat lingkungan tanpa biaya pengadilan.",
        dasarHukum: [
          {
            uu: "Perma No. 1 Tahun 2016 tentang Prosedur Mediasi",
            pasal: "Prinsip Penyelesaian Damai",
            inti: "Penyelesaian sengketa secara musyawarah dengan penengah netral diutamakan sebelum menempuh jalur pengadilan.",
          },
        ],
        dokumenDibutuhkan: [
          "Salinan Surat Somasi sebelumnya",
          "Fotokopi KTP dan bukti bayar sewa",
        ],
        estimasiTahap: "Minggu ke-2",
        deliverable: {
          type: "surat",
          suratId: "mediasi",
          labelTombol: "Buat Surat Permohonan Mediasi",
        },
        next: ["selesai"],
      },
      {
        id: "gugatan-sederhana",
        label: "Gugatan Sederhana ke Pengadilan Negeri",
        type: "aksi",
        ringkas: "Jalur pengadilan cepat untuk kerugian material",
        alasan:
          "Apabila nilai kerugian materiil cukup besar (di bawah Rp 500 juta) dan mediasi gagal, kamu dapat mendaftarkan Gugatan Sederhana tanpa wajib menyewa pengacara dengan target putusan maksimal 25 hari kerja.",
        dasarHukum: [
          {
            uu: "Perma No. 4 Tahun 2019 jo. Perma No. 2 Tahun 2015",
            pasal: "Pasal 3 & Pasal 5",
            inti: "Perkara wanprestasi bernilai sampai Rp 500 juta diperiksa dengan hakim tunggal dalam waktu paling lama 25 hari kerja.",
          },
        ],
        dokumenDibutuhkan: [
          "Formulir Gugatan Sederhana di PTSP Pengadilan Negeri",
          "Bukti kontrak/transfer dan salinan somasi yang diabaikan",
        ],
        estimasiTahap: "Bulan ke-1 s.d. ke-2",
        deliverable: null,
        next: ["selesai"],
      },
      {
        id: "selesai",
        label: "Hak masa sewa atau refund terpenuhi",
        type: "hasil",
        ringkas: "Kesepakatan tertulis pengembalian dana atau perpanjangan waktu",
        alasan:
          "Pastikan setiap kesepakatan pengembalian uang sewa atau jadwal pindah dituangkan dalam tanda terima tertulis agar sengketa dinyatakan selesai tuntas.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1851",
            inti: "Perdamaian tertulis mengakhiri sengketa secara mengikat bagi kedua belah pihak.",
          },
        ],
        dokumenDibutuhkan: ["Berita acara kesepakatan atau bukti transfer refund"],
        estimasiTahap: "Penutupan kasus",
        deliverable: null,
        next: [],
      },
    ],
    timeline: [
      {
        periode: "Hari 1–3",
        judul: "Pengamanan bukti & pengiriman Surat Somasi",
        keterangan: "Kirim surat peringatan tertulis agar pemilik memahami konsekuensi wanprestasi sewa.",
      },
      {
        periode: "Minggu 1–2",
        judul: "Tenggat respon & mediasi lingkungan (RT/Kelurahan)",
        keterangan: "Pertemuan damai untuk menyepakati jadwal pindah wajar atau pengembalian uang sewa.",
      },
      {
        periode: "Bulan 1–2",
        judul: "Gugatan Sederhana di Pengadilan Negeri (opsi terakhir)",
        keterangan: "Hanya ditempuh jika kerugian signifikan dan pemilik menolak seluruh upaya mediasi.",
      },
    ],
    simulatorHasil: {
      totalPreseden: 30,
      menang: 19,
      kalah: 7,
      mediasiBerhasil: 4,
      estimasiWaktu: "2 minggu – 3 bulan",
      catatan:
        "Sampel perkara wanprestasi sewa tempat tinggal di arsip SIPP MA 2020–2025 dengan bukti pembayaran tertulis.",
    },
  },

  "phk-sepihak": {
    id: "phk-sepihak",
    nama: "PHK Sepihak atau Pemutusan Kontrak Mendadak",
    kategoriLabel: "Ketenagakerjaan",
    contohSingkat:
      "Diminta berhenti bekerja mendadak tanpa surat pemberitahuan resmi atau tanpa hak pesangon/sisa kontrak.",
    ringkasanDefault:
      "Pekerja diberhentikan secara mendadak tanpa prosedur pemberitahuan tertulis yang sah dan tanpa kejelasan pesangon atau ganti rugi sisa PKWT.",
    dasarHukumUtama: [
      {
        uu: "PP No. 35 Tahun 2021 (Turunan UU Cipta Kerja Ketenagakerjaan)",
        pasal: "Pasal 37 & Pasal 39",
        inti: "Pemberitahuan PHK wajib disampaikan secara tertulis paling lambat 14 hari kerja sebelum tanggal PHK beserta alasannya.",
      },
      {
        uu: "UU No. 13 Tahun 2003 tentang Ketenagakerjaan",
        pasal: "Pasal 62",
        inti: "Jika pengusaha mengakhiri kontrak PKWT sebelum waktunya berakhir bukan karena kesalahan berat pekerja, pengusaha wajib membayar ganti rugi sebesar upah sampai batas waktu kontrak berakhir.",
      },
      {
        uu: "UU No. 2 Tahun 2004 tentang Penyelesaian Perselisihan Hubungan Industrial",
        pasal: "Pasal 3 & Pasal 8",
        inti: "Perselisihan PHK wajib melalui perundingan Bipartit terlebih dahulu, lalu mediasi Tripartit di Disnaker.",
      },
    ],
    klarifikasi: [
      {
        id: "statusKerja",
        pertanyaan: "Apa status hubungan kerjamu saat ini?",
        opsi: [
          "Karyawan kontrak waktu tertentu (PKWT)",
          "Karyawan tetap (PKWTT)",
          "Masa percobaan (probation) atau tanpa kontrak tertulis",
        ],
      },
      {
        id: "suratPhk",
        pertanyaan: "Apakah perusahaan memberikan surat pemberitahuan PHK resmi?",
        opsi: [
          "Hanya disampaikan lisan atau lewat chat",
          "Ada surat mendadak kurang dari 14 hari kerja",
          "Diminta menandatangani surat pengunduran diri (resign)",
        ],
      },
      {
        id: "kompensasi",
        pertanyaan: "Bagaimana tawaran kompensasi atau pesangon dari perusahaan?",
        opsi: [
          "Tidak diberi kompensasi sama sekali",
          "Ditawarkan jauh di bawah sisa kontrak atau aturan pesangon",
          "Gaji bulan berjalan pun masih ditahan",
        ],
      },
    ],
    nodes: [
      {
        id: "start",
        label: "Jangan tanda tangani surat resign paksa",
        type: "start",
        ringkas: "Jaga posisi hukum sebagai pihak yang di-PHK",
        alasan:
          "Banyak perusahaan meminta pekerja menulis surat resign agar terbebas dari kewajiban pesangon atau ganti rugi sisa kontrak PKWT. Menandatangani surat resign menggugurkan hak kompensasi PHK.",
        dasarHukum: [
          {
            uu: "UU No. 13 Tahun 2003",
            pasal: "Pasal 62",
            inti: "Hak ganti rugi sisa masa kontrak hanya berlaku bila pemutusan dilakukan pihak pemberi kerja, bukan pengunduran diri sukarela.",
          },
        ],
        dokumenDibutuhkan: ["Kontrak kerja PKWT/PKWTT dan slip gaji terakhir"],
        estimasiTahap: "Hari ke-1",
        deliverable: null,
        next: ["arsip-bukti-kerja"],
      },
      {
        id: "arsip-bukti-kerja",
        label: "Amankan kontrak, slip gaji & bukti kehadiran",
        type: "aksi",
        ringkas: "Simpan salinan pribadi sebelum akses akun kantor ditutup",
        alasan:
          "Begitu akses email kantor dinonaktifkan, pekerja sering kesulitan membuktikan masa kerja dan besaran upah di hadapan mediator Disnaker.",
        dasarHukum: [
          {
            uu: "PP No. 35 Tahun 2021",
            pasal: "Pasal 37",
            inti: "Pekerja tetap berhak menerima upah penuh selama perselisihan PHK belum mencapai kesepakatan atau putusan.",
          },
        ],
        dokumenDibutuhkan: [
          "Salinan kontrak kerja & surat pengangkatan",
          "Slip gaji atau mutasi rekening 3 bulan terakhir",
          "Rekaman tertulis/chat penyampaian PHK dari HRD/atasan",
        ],
        estimasiTahap: "Hari ke-1 s.d. ke-2",
        deliverable: null,
        next: ["surat-bipartit"],
      },
      {
        id: "surat-bipartit",
        label: "Kirim Surat Tanggapan & Ajakan Bipartit",
        type: "surat",
        ringkas: "Tolak PHK lisan & ajukan perundingan resmi",
        alasan:
          "Hukum ketenagakerjaan mewajibkan pekerja menyampaikan tanggapan tertulis dan mengajak perundingan Bipartit (pekerja dengan manajemen) dalam jangka waktu maksimal 30 hari kerja.",
        dasarHukum: [
          {
            uu: "PP No. 35 Tahun 2021",
            pasal: "Pasal 39",
            inti: "Penolakan PHK wajib disampaikan secara tertulis oleh pekerja paling lambat 7 hari kerja setelah menerima surat pemberitahuan.",
          },
          {
            uu: "UU No. 2 Tahun 2004",
            pasal: "Pasal 3 ayat (1)",
            inti: "Perundingan Bipartit wajib ditempuh secara musyawarah paling lama 30 hari kerja.",
          },
        ],
        dokumenDibutuhkan: ["Perhitungan hak sisa kontrak atau uang kompensasi/pesangon"],
        estimasiTahap: "Minggu ke-1",
        deliverable: {
          type: "surat",
          suratId: "teguran",
          labelTombol: "Buat Surat Penolakan & Bipartit",
        },
        next: ["hasil-bipartit"],
      },
      {
        id: "hasil-bipartit",
        label: "Evaluasi hasil perundingan Bipartit",
        type: "keputusan",
        ringkas: "Apakah perusahaan bersedia membayar hak sesuai aturan?",
        alasan:
          "Jika tercapai sepakat, buat Perjanjian Bersama. Jika perusahaan menolak berunding atau tidak sepakat dalam 30 hari, simpan risalah/bukti undangan untuk dibawa ke Disnaker.",
        dasarHukum: [
          {
            uu: "UU No. 2 Tahun 2004",
            pasal: "Pasal 7",
            inti: "Perjanjian Bersama yang ditandatangani kedua pihak mengikat secara hukum dan dapat didaftarkan ke PHI.",
          },
        ],
        dokumenDibutuhkan: ["Risalah perundingan Bipartit atau bukti surat tidak dibalas"],
        estimasiTahap: "Minggu ke-2 s.d. ke-4",
        deliverable: null,
        next: ["pengaduan-disnaker", "selesai"],
      },
      {
        id: "pengaduan-disnaker",
        label: "Catatkan Pengaduan Tripartit ke Disnaker",
        type: "surat",
        ringkas: "Mediasi resmi difasilitasi mediator pemerintah",
        alasan:
          "Mediator Dinas Tenaga Kerja Kabupaten/Kota akan memanggil perusahaan secara resmi dan mengeluarkan Anjuran tertulis mengenai besaran hak pesangon atau ganti rugi yang wajib dibayar.",
        dasarHukum: [
          {
            uu: "UU No. 2 Tahun 2004",
            pasal: "Pasal 8 & Pasal 13",
            inti: "Mediator Disnaker wajib menyelesaikan tugas mediasi dan menerbitkan anjuran tertulis paling lama 30 hari kerja.",
          },
        ],
        dokumenDibutuhkan: [
          "Surat Pencatatan Perselisihan Hubungan Industrial",
          "Bukti telah mengajak Bipartit namun gagal",
          "Kontrak kerja dan bukti gaji",
        ],
        estimasiTahap: "Bulan ke-2",
        deliverable: {
          type: "surat",
          suratId: "pengaduan",
          labelTombol: "Buat Surat Pengaduan Disnaker",
        },
        next: ["pendampingan-phi"],
      },
      {
        id: "pendampingan-phi",
        label: "Pendampingan LBH atau Gugatan PHI",
        type: "surat",
        ringkas: "Bebas biaya perkara untuk nilai tuntutan di bawah Rp 150 juta",
        alasan:
          "Jika perusahaan mengabaikan Anjuran Disnaker, gugatan ke Pengadilan Hubungan Industrial (PHI) tidak dikenakan biaya perkara untuk nilai gugatan di bawah Rp 150 juta. Kamu juga bisa memberi Surat Kuasa ke serikat pekerja atau LBH.",
        dasarHukum: [
          {
            uu: "UU No. 2 Tahun 2004",
            pasal: "Pasal 58",
            inti: "Proses beracara di Pengadilan Hubungan Industrial bebas biaya bagi perkara bernilai di bawah Rp 150.000.000.",
          },
        ],
        dokumenDibutuhkan: ["Anjuran tertulis dari Mediator Disnaker"],
        estimasiTahap: "Bulan ke-3 s.d. ke-4",
        deliverable: {
          type: "surat",
          suratId: "kuasa",
          labelTombol: "Buat Draf Surat Kuasa Pendampingan",
        },
        next: ["selesai"],
      },
      {
        id: "selesai",
        label: "Pencairan hak pesangon atau kompensasi kontrak",
        type: "hasil",
        ringkas: "Perjanjian Bersama + surat pengalaman kerja (paklaring)",
        alasan:
          "Selain pencairan dana kompensasi, pastikan perusahaan menerbitkan surat keterangan kerja (paklaring) dan menonaktifkan kepesertaan BPJS Ketenagakerjaan dengan status PHK agar JHT/JKP bisa dicairkan.",
        dasarHukum: [
          {
            uu: "PP No. 37 Tahun 2021 tentang JKP",
            pasal: "Pasal 19",
            inti: "Pekerja yang mengalami PHK berhak atas manfaat Jaminan Kehilangan Pekerjaan dengan bukti PHK resmi.",
          },
        ],
        dokumenDibutuhkan: ["Perjanjian Bersama, bukti transfer, dan surat paklaring"],
        estimasiTahap: "Penutupan kasus",
        deliverable: null,
        next: [],
      },
    ],
    timeline: [
      {
        periode: "Minggu 1–3",
        judul: "Surat keberatan tertulis & perundingan Bipartit",
        keterangan: "Menolak resign paksa dan menuntut perhitungan hak resmi secara internal.",
      },
      {
        periode: "Bulan 1–2",
        judul: "Mediasi Tripartit di Dinas Tenaga Kerja (Disnaker)",
        keterangan: "Pemeriksaan bukti kontrak oleh mediator negara hingga keluar Anjuran tertulis.",
      },
      {
        periode: "Bulan 3–4",
        judul: "Eksekusi Perjanjian Bersama atau Gugatan PHI",
        keterangan: "Bebas biaya pengadilan untuk nilai sengketa di bawah Rp 150 juta.",
      },
    ],
    simulatorHasil: {
      totalPreseden: 42,
      menang: 27,
      kalah: 6,
      mediasiBerhasil: 9,
      estimasiWaktu: "1 – 4 bulan",
      catatan:
        "Sampel perkara perselisihan PHK & sisa kontrak PKWT di arsip SIPP PHI 2021–2025.",
    },
  },

  "order-online": {
    id: "order-online",
    nama: "Pembelian Online Bermasalah atau Penipuan",
    kategoriLabel: "Perlindungan Konsumen",
    contohSingkat:
      "Barang belanja online tidak dikirim, rusak parah, palsu, atau penjual menghilang setelah transfer langsung.",
    ringkasanDefault:
      "Konsumen menerima barang yang tidak sesuai janji/rusak atau tidak menerima barang sama sekali setelah pembayaran dilakukan.",
    dasarHukumUtama: [
      {
        uu: "UU No. 8 Tahun 1999 tentang Perlindungan Konsumen",
        pasal: "Pasal 4 huruf h & Pasal 19",
        inti: "Konsumen berhak mendapatkan kompensasi, ganti rugi, atau penggantian penuh apabila barang tidak sesuai perjanjian.",
      },
      {
        uu: "PP No. 80 Tahun 2019 tentang Perdagangan Melalui Sistem Elektronik",
        pasal: "Pasal 26 & Pasal 69",
        inti: "Pelaku usaha online wajib menyerahkan barang sesuai deskripsi dan menyediakan mekanisme pengembalian dana.",
      },
      {
        uu: "UU ITE (UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024)",
        pasal: "Pasal 28 ayat (1)",
        inti: "Menyebarkan berita bohong yang mengakibatkan kerugian konsumen dalam transaksi elektronik merupakan perbuatan melanggar hukum.",
      },
    ],
    klarifikasi: [
      {
        id: "jalurTransaksi",
        pertanyaan: "Melalui jalur apa pembayaran transaksi dilakukan?",
        opsi: [
          "Rekening bersama marketplace resmi (Tokopedia, Shopee, dll.)",
          "Transfer bank atau e-wallet langsung ke rekening penjual",
          "Bayar di tempat (COD) dengan isi paket tidak sesuai",
        ],
      },
      {
        id: "buktiUnboxing",
        pertanyaan: "Bukti apa saja yang sudah kamu miliki?",
        opsi: [
          "Video unboxing utuh + bukti bayar + tangkapan layar produk",
          "Hanya foto barang atau bukti transfer dan chat penjual",
          "Akun penjual sudah memblokir saya sebelum sempat disimpan",
        ],
      },
      {
        id: "nilaiKerugian",
        pertanyaan: "Berapa kisaran nilai kerugian transaksimu?",
        opsi: ["Di bawah Rp 1.000.000", "Rp 1.000.000 – Rp 5.000.000", "Di atas Rp 5.000.000"],
      },
    ],
    nodes: [
      {
        id: "start",
        label: "Tahan penyelesaian pesanan & arsip bukti",
        type: "start",
        ringkas: "Jangan klik Pesanan Selesai di aplikasi",
        alasan:
          "Selama tombol selesai belum ditekan di marketplace, dana masih tertahan di rekening bersama (escrow). Jika transaksi transfer langsung, segera simpan nomor rekening dan profil penjual sebelum dihapus.",
        dasarHukum: [
          {
            uu: "UU No. 8 Tahun 1999",
            pasal: "Pasal 4 huruf c",
            inti: "Konsumen berhak atas informasi yang benar, jelas, dan jujur mengenai kondisi barang.",
          },
        ],
        dokumenDibutuhkan: [
          "Tangkapan layar halaman deskripsi produk awal",
          "Video unboxing/foto paket & resi pengiriman",
          "Bukti transfer atau invoice pembayaran",
        ],
        estimasiTahap: "Jam ke-1 s.d. Hari ke-1",
        deliverable: null,
        next: ["komplain-resmi"],
      },
      {
        id: "komplain-resmi",
        label: "Ajukan klaim Pusat Resolusi atau Somasi Penjual",
        type: "surat",
        ringkas: "Tuntutan tertulis refund atau tukar barang dalam 3x24 jam",
        alasan:
          "Untuk transaksi marketplace, unggah bukti di Pusat Resolusi. Untuk transaksi langsung (Instagram/WhatsApp/website toko), kirim Surat Teguran/Somasi resmi yang mencantumkan Pasal 19 UU Perlindungan Konsumen.",
        dasarHukum: [
          {
            uu: "UU No. 8 Tahun 1999",
            pasal: "Pasal 19 ayat (2) & (3)",
            inti: "Ganti rugi berupa pengembalian uang atau penggantian barang wajib diberikan pelaku usaha dalam tenggang waktu 7 hari setelah tanggal transaksi.",
          },
        ],
        dokumenDibutuhkan: ["Nomor pesanan/invoice dan rekening tujuan refund"],
        estimasiTahap: "Hari ke-1 s.d. ke-3",
        deliverable: {
          type: "surat",
          suratId: "somasi",
          labelTombol: "Buat Surat Teguran Konsumen",
        },
        next: ["cek-indikasi-penipuan"],
      },
      {
        id: "cek-indikasi-penipuan",
        label: "Identifikasi: sengketa barang atau murni penipuan?",
        type: "keputusan",
        ringkas: "Pilih jalur sengketa konsumen atau pelaporan rekening",
        alasan:
          "Jika penjual merupakan toko nyata tetapi menolak tanggung jawab barang rusak, jalur tercepat adalah BPSK. Jika penjual fiktif dan langsung memblokir usai transfer, laporkan rekening penampung agar dibekukan.",
        dasarHukum: [
          {
            uu: "UU No. 8 Tahun 1999",
            pasal: "Pasal 23",
            inti: "Pelaku usaha yang menolak memenuhi ganti rugi dapat digugat melalui Badan Penyelesaian Sengketa Konsumen (BPSK).",
          },
        ],
        dokumenDibutuhkan: ["Nomor rekening/e-wallet penerima dana atau alamat usaha penjual"],
        estimasiTahap: "Hari ke-4 s.d. ke-7",
        deliverable: null,
        next: ["pengaduan-bpsk", "lapor-rekening"],
      },
      {
        id: "pengaduan-bpsk",
        label: "Kirim Pengaduan ke BPSK atau Ditjen PKTN Kemendag",
        type: "surat",
        ringkas: "Penyelesaian sengketa konsumen gratis tanpa pengacara",
        alasan:
          "Badan Penyelesaian Sengketa Konsumen (BPSK) melayani mediasi/konsiliasi konsumen secara gratis dan wajib mengeluarkan putusan paling lambat 21 hari kerja.",
        dasarHukum: [
          {
            uu: "UU No. 8 Tahun 1999",
            pasal: "Pasal 52 & Pasal 55",
            inti: "BPSK berwenang memanggil pelaku usaha dan wajib memutus sengketa konsumen dalam waktu 21 hari kerja.",
          },
        ],
        dokumenDibutuhkan: [
          "Surat Pengaduan Konsumen",
          "Salinan KTP, invoice pembelian, dan foto/video barang",
        ],
        estimasiTahap: "Minggu ke-2 s.d. ke-4",
        deliverable: {
          type: "surat",
          suratId: "pengaduan",
          labelTombol: "Buat Surat Pengaduan BPSK",
        },
        next: ["selesai"],
      },
      {
        id: "lapor-rekening",
        label: "Lapor pemblokiran rekening (IASC OJK / CekRekening)",
        type: "aksi",
        ringkas: "Pelaporan penipuan transaksi keuangan digital",
        alasan:
          "Untuk penipuan transfer langsung, segera laporkan nomor rekening pelaku ke Indonesia Anti-Scam Centre (IASC OJK — iasc.ojk.go.id), CS bank pengirim/penerima, serta portal CekRekening Komdigi dengan melampirkan kronologi resmi.",
        dasarHukum: [
          {
            uu: "UU No. 27 Tahun 2022 & Ketentuan Pelindungan Konsumen OJK",
            pasal: "Penanganan Penipuan Transaksi Keuangan",
            inti: "Penyelenggara jasa pembayaran berwenang melakukan penundaan transaksi/pemblokiran rekening terindikasi penipuan atas laporan korban.",
          },
        ],
        dokumenDibutuhkan: [
          "Bukti mutasi transfer lengkap dengan jam transaksi",
          "Tangkapan layar percakapan penipuan & nomor rekening pelaku",
        ],
        estimasiTahap: "Segera (maksimal 24–72 jam untuk peluang blokir dana)",
        deliverable: null,
        next: ["selesai"],
      },
      {
        id: "selesai",
        label: "Pengembalian dana atau putusan ganti rugi konsumen",
        type: "hasil",
        ringkas: "Refund diterima atau rekening pelaku dibekukan",
        alasan:
          "Simpan bukti penyelesaian klaim atau tanda terima laporan resmi untuk keperluan tindak lanjut bank.",
        dasarHukum: [
          {
            uu: "UU No. 8 Tahun 1999",
            pasal: "Pasal 54 ayat (3)",
            inti: "Putusan majelis BPSK bersifat mengikat sebagai penyelesaian sengketa konsumen.",
          },
        ],
        dokumenDibutuhkan: ["Bukti pengembalian saldo/transfer atau nomor tiket pelaporan"],
        estimasiTahap: "Penutupan kasus",
        deliverable: null,
        next: [],
      },
    ],
    timeline: [
      {
        periode: "Hari 1–3",
        judul: "Komplain resmi & pengiriman Surat Teguran Konsumen",
        keterangan: "Menahan dana escrow atau memberi batas 3–7 hari bagi toko untuk refund.",
      },
      {
        periode: "Minggu 1–2",
        judul: "Pelaporan rekening penipu ke Bank/IASC OJK atau daftar BPSK",
        keterangan: "Pemilihan jalur cepat berdasarkan apakah toko nyata atau akun fiktif.",
      },
      {
        periode: "Minggu 3–5",
        judul: "Sidang mediasi BPSK (maksimal 21 hari kerja)",
        keterangan: "Proses penyelesaian sengketa konsumen tanpa dipungut biaya perkara.",
      },
    ],
    simulatorHasil: {
      totalPreseden: 35,
      menang: 22,
      kalah: 5,
      mediasiBerhasil: 8,
      estimasiWaktu: "1 minggu – 2 bulan",
      catatan:
        "Sampel sengketa jual-beli online & wanprestasi konsumen di arsip SIPP MA dan putusan keberatan BPSK 2020–2025.",
    },
  },

  "hutang-teman": {
    id: "hutang-teman",
    nama: "Hutang Pribadi Tidak Dibayar",
    kategoriLabel: "Utang-Piutang Perdata",
    contohSingkat:
      "Teman, kerabat, atau rekan meminjam uang lalu terus menghindar atau memblokir kontak saat jatuh tempo.",
    ringkasanDefault:
      "Peminjam uang pribadi melewati tanggal jatuh tempo pengembalian dan tidak menunjukkan itikad pelunasan meski telah ditagih secara kekeluargaan.",
    dasarHukumUtama: [
      {
        uu: "KUHPerdata",
        pasal: "Pasal 1754 & Pasal 1763",
        inti: "Pihak yang menerima pinjaman uang wajib mengembalikan dalam jumlah yang sama pada waktu yang telah ditentukan.",
      },
      {
        uu: "KUHPerdata",
        pasal: "Pasal 1238 & Pasal 1243",
        inti: "Debitur yang tidak membayar setelah lewat jatuh tempo dan telah ditegur melalui somasi wajib melunasi pokok utang beserta kerugian.",
      },
      {
        uu: "Perma No. 4 Tahun 2019 tentang Gugatan Sederhana",
        pasal: "Pasal 3",
        inti: "Sengketa utang-piutang di bawah Rp 500 juta dapat digugat sendiri di Pengadilan Negeri lokasi peminjam dalam 25 hari kerja.",
      },
    ],
    klarifikasi: [
      {
        id: "buktiPinjam",
        pertanyaan: "Bukti apa yang menunjukkan uang tersebut adalah pinjaman?",
        opsi: [
          "Surat pengakuan utang tertulis",
          "Chat permintaan pinjam + bukti transfer bank/e-wallet",
          "Uang tunai tanpa chat, tetapi ada saksi yang mengetahui",
        ],
      },
      {
        id: "jatuhTempo",
        pertanyaan: "Apakah waktu pengembalian pernah disebutkan?",
        opsi: [
          "Ada tanggal jatuh tempo jelas dan sudah lewat",
          "Janji 'bulan depan / habis gajian' berulang kali",
          "Belum pernah disepakati tanggal pastinya",
        ],
      },
      {
        id: "alamatDebitur",
        pertanyaan: "Apakah kamu mengetahui alamat tempat tinggal atau kantor peminjam?",
        opsi: [
          "Tahu alamat rumah/kos atau kantornya secara pasti",
          "Hanya tahu kota domisili atau kontak keluarganya",
          "Sudah pindah dan tidak diketahui alamatnya",
        ],
      },
    ],
    nodes: [
      {
        id: "start",
        label: "Hindari mempermalukan di media sosial",
        type: "start",
        ringkas: "Jangan menyebar KTP atau menagih dengan ancaman/hinaan",
        alasan:
          "Menyebarkan foto KTP atau mempermalukan peminjam di media sosial justru dapat membuatmu dilaporkan balik atas pelanggaran UU ITE atau UU Pelindungan Data Pribadi. Fokus pada penagihan hukum formal.",
        dasarHukum: [
          {
            uu: "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi",
            pasal: "Pasal 65 & Pasal 67",
            inti: "Menyebarkan data pribadi orang lain seperti foto KTP tanpa hak dilarang meskipun terkait penagihan utang.",
          },
        ],
        dokumenDibutuhkan: ["Riwayat chat awal saat teman meminta pinjaman"],
        estimasiTahap: "Hari ke-1",
        deliverable: null,
        next: ["kunci-pengakuan-utang"],
      },
      {
        id: "kunci-pengakuan-utang",
        label: "Susun kronologi & kunci bukti pengakuan utang",
        type: "aksi",
        ringkas: "Gabungkan mutasi transfer dengan chat janji bayar",
        alasan:
          "Jika belum ada surat utang, kirim satu pesan sopan yang menyebut nominal pasti dan tanggal pinjam (mis. 'Terkait pinjaman Rp 3.000.000 tanggal 10 Mei lalu, kapan rencana pelunasannya?'). Balasan 'Iya maaf belum ada uang' sudah menjadi bukti pengakuan utang elektronik.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1754",
            inti: "Pinjam-meminjam terbukti dari penyerahan uang dan kesepakatan untuk mengembalikannya.",
          },
        ],
        dokumenDibutuhkan: [
          "Bukti transfer bank/e-wallet",
          "Ekspor chat WhatsApp (tanpa pesan yang dihapus) berisi nominal & janji bayar",
        ],
        estimasiTahap: "Hari ke-1 s.d. ke-3",
        deliverable: null,
        next: ["somasi-pertama"],
      },
      {
        id: "somasi-pertama",
        label: "Kirim Surat Somasi Penagihan Resmi",
        type: "surat",
        ringkas: "Tetapkan batas pelunasan tegas 7 hari kalender",
        alasan:
          "Menurut Pasal 1238 KUHPerdata, terutama jika sebelumnya belum ada tanggal jatuh tempo tertulis yang kaku, Surat Somasi berfungsi menetapkan secara resmi kapan peminjam dinyatakan cedera janji (wanprestasi).",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1238 & Pasal 1760",
            inti: "Teguran tertulis (somasi) menetapkan batas waktu resmi pelunasan sebelum perkara dibawa ke pengadilan.",
          },
        ],
        dokumenDibutuhkan: ["Alamat penerima surat (fisik tercatat pos/kurir + PDF)"],
        estimasiTahap: "Minggu ke-1",
        deliverable: {
          type: "surat",
          suratId: "somasi",
          labelTombol: "Buat Surat Somasi Utang",
        },
        next: ["respon-debitur"],
      },
      {
        id: "respon-debitur",
        label: "Evaluasi respon peminjam dalam 7 hari",
        type: "keputusan",
        ringkas: "Minta cicilan tertulis atau tetap mengabaikan?",
        alasan:
          "Jika peminjam merespon dan meminta mencicil, jangan biarkan hanya janji lisan—ikat lewat mediasi dan surat kesepakatan jadwal cicilan. Jika diabaikan total, lanjutkan ke Gugatan Sederhana.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1338",
            inti: "Jadwal restrukturisasi/cicilan yang ditandatangani menjadi bukti utang mutlak jika ia macet lagi.",
          },
        ],
        dokumenDibutuhkan: ["Resi pengiriman kurir/pos bahwa somasi telah tiba di alamat"],
        estimasiTahap: "Minggu ke-2",
        deliverable: null,
        next: ["mediasi-cicilan", "gugatan-pn-utang"],
      },
      {
        id: "mediasi-cicilan",
        label: "Mediasi & Surat Kesepakatan Jadwal Pelunasan",
        type: "surat",
        ringkas: "Ikat jadwal pembayaran bertahap di depan saksi",
        alasan:
          "Mengundang peminjam ke forum mediasi resmi untuk menandatangani Pengakuan Utang & Jadwal Pelunasan membuat posisimu sangat kuat tanpa biaya pengadilan.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1851",
            inti: "Kesepakatan perdamaian tertulis mengikat kedua pihak layaknya putusan.",
          },
        ],
        dokumenDibutuhkan: ["Draf rincian tanggal dan nominal tiap tahap cicilan"],
        estimasiTahap: "Minggu ke-2 s.d. ke-3",
        deliverable: {
          type: "surat",
          suratId: "mediasi",
          labelTombol: "Buat Undangan Mediasi Pelunasan",
        },
        next: ["selesai"],
      },
      {
        id: "gugatan-pn-utang",
        label: "Daftarkan Gugatan Sederhana di Pengadilan Negeri",
        type: "aksi",
        ringkas: "Prosedur ringkas 25 hari kerja di PN domisili peminjam",
        alasan:
          "Utang pribadi adalah ranah perdata (wanprestasi), bukan laporan polisi biasa kecuali ada bukti tipu muslihat sejak awal. Gugatan Sederhana di PN domisili peminjam adalah jalur paling tepat dan tidak wajib memakai pengacara.",
        dasarHukum: [
          {
            uu: "Perma No. 4 Tahun 2019",
            pasal: "Pasal 4 ayat (3a) & Pasal 5",
            inti: "Penggugat dan tergugat dalam Gugatan Sederhana diperiksa hakim tunggal dengan proses maksimal 25 hari kerja sejak sidang pertama.",
          },
        ],
        dokumenDibutuhkan: [
          "KTP Penggugat & alamat jelas Tergugat dalam satu wilayah hukum PN (atau tunjuk kuasa insidentil)",
          "Bukti cetak transfer, chat pengakuan utang, dan Somasi",
        ],
        estimasiTahap: "Bulan ke-1 s.d. ke-2",
        deliverable: null,
        next: ["selesai"],
      },
      {
        id: "selesai",
        label: "Pelunasan utang atau eksekusi putusan hakim",
        type: "hasil",
        ringkas: "Pembayaran penuh/bertahap atau aanmaning pengadilan",
        alasan:
          "Setelah lunas, berikan tanda bukti lunas tertulis untuk menutup kewajiban hukum kedua belah pihak.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1381",
            inti: "Perikatan utang berakhir dengan adanya pembayaran yang sah.",
          },
        ],
        dokumenDibutuhkan: ["Bukti transfer pelunasan"],
        estimasiTahap: "Penutupan kasus",
        deliverable: null,
        next: [],
      },
    ],
    timeline: [
      {
        periode: "Minggu 1",
        judul: "Rekap bukti elektronik & pengiriman Surat Somasi",
        keterangan: "Menetapkan tanggal wanprestasi resmi dengan tenggat waktu 7 hari.",
      },
      {
        periode: "Minggu 2–3",
        judul: "Negosiasi jadwal pelunasan tertulis (mediasi)",
        keterangan: "Mengubah utang lisan/chat menjadi surat pengakuan utang berjadwal.",
      },
      {
        periode: "Bulan 1–2",
        judul: "Sidang Gugatan Sederhana di Pengadilan Negeri (25 hari kerja)",
        keterangan: "Putusan hakim atas kewajiban pembayaran utang pokok.",
      },
    ],
    simulatorHasil: {
      totalPreseden: 45,
      menang: 31,
      kalah: 8,
      mediasiBerhasil: 6,
      estimasiWaktu: "1 – 3 bulan",
      catatan:
        "Sampel Gugatan Sederhana wanprestasi utang-piutang perorangan di arsip SIPP MA 2020–2025.",
    },
  },

  "kerja-tak-dibayar": {
    id: "kerja-tak-dibayar",
    nama: "Pekerjaan, Magang, atau Freelance Tidak Dibayar",
    kategoriLabel: "Kontrak Jasa & Upah",
    contohSingkat:
      "Proyek freelance, kerja lepas, atau uang saku magang yang disepakati tidak dibayarkan setelah pekerjaan diserahkan.",
    ringkasanDefault:
      "Hasil pekerjaan atau masa tugas telah diselesaikan dan diserahkan kepada pemberi kerja/klien, namun pembayaran fee atau upah ditahan melewati tenggat.",
    dasarHukumUtama: [
      {
        uu: "KUHPerdata",
        pasal: "Pasal 1601 & Pasal 1243",
        inti: "Dalam perjanjian pemborongan pekerjaan atau jasa lepas, pengguna jasa wajib membayar imbalan sesuai kesepakatan setelah pekerjaan diserahkan.",
      },
      {
        uu: "UU No. 28 Tahun 2014 tentang Hak Cipta",
        pasal: "Pasal 9 & Pasal 36",
        inti: "Sebelum pelunasan penuh sesuai kesepakatan, pencipta karya desain/kode/tulisan tetap memegang hak ekonomi dan klien tidak berhak mengomersialkan karya tanpa izin.",
      },
      {
        uu: "PP No. 36 Tahun 2021 tentang Pengupahan",
        pasal: "Pasal 53 & Pasal 61",
        inti: "Pengusaha yang terlambat membayar upah pekerja sesuai jadwal yang disepakati dikenakan kewajiban pelunasan beserta denda keterlambatan.",
      },
    ],
    klarifikasi: [
      {
        id: "jenisHubungan",
        pertanyaan: "Apa bentuk hubungan kerjamu dengan pihak yang belum membayar?",
        opsi: [
          "Freelance atau vendor proyek perorangan (desain, coding, foto, penulisan)",
          "Magang dengan janji tertulis uang saku/honor",
          "Pekerja harian/lepas di perusahaan atau UMKM",
        ],
      },
      {
        id: "buktiSerahTerima",
        pertanyaan: "Apakah ada bukti bahwa hasil kerjamu sudah diterima atau dipakai klien?",
        opsi: [
          "Karya sudah ditayangkan/dipakai klien + ada chat persetujuan",
          "File sudah dikirim lewat email/link Drive namun klien diam",
          "Pekerjaan hadir fisik setiap hari dengan bukti absensi/foto",
        ],
      },
      {
        id: "dokumenAwal",
        pertanyaan: "Dokumen kesepakatan harga apa yang tersedia?",
        opsi: [
          "Kontrak kerja/SPK atau quotation/invoice yang disetujui",
          "Kesepakatan nominal fee di chat WhatsApp/email",
          "Poster pengumuman rekrutmen/magang yang mencantumkan nominal",
        ],
      },
    ],
    nodes: [
      {
        id: "start",
        label: "Dokumentasikan bukti karya telah dipakai klien",
        type: "start",
        ringkas: "Rekam jejak publikasi karya & kunci akses file sumber",
        alasan:
          "Segera ambil tangkapan layar (lengkap dengan URL dan tanggal) apabila klien sudah mempublikasikan desain, video, tulisan, atau kode buatanmu. Matikan akses edit pada link Google Drive/Figma file mentah sampai pembayaran dilunasi.",
        dasarHukum: [
          {
            uu: "UU No. 28 Tahun 2014 tentang Hak Cipta",
            pasal: "Pasal 9 ayat (3)",
            inti: "Setiap orang dilarang melakukan penggandaan atau penggunaan secara komersial ciptaan tanpa izin pencipta/sebelum syarat pembayaran dipenuhi.",
          },
        ],
        dokumenDibutuhkan: [
          "Tangkapan layar karya yang sudah tayang di akun/website klien",
          "Brief awal, chat kesepakatan harga, dan bukti pengiriman file",
        ],
        estimasiTahap: "Hari ke-1",
        deliverable: null,
        next: ["invoice-teguran"],
      },
      {
        id: "invoice-teguran",
        label: "Kirim Surat Teguran Tagihan & Hak Cipta",
        type: "surat",
        ringkas: "Tagihan resmi dengan batas waktu pelunasan 5–7 hari",
        alasan:
          "Kirim Surat Teguran resmi terlampir invoice jatuh tempo. Untuk proyek kreatif/IT, cantumkan pemberitahuan pencabutan lisensi pemakaian karya apabila invoice belum dilunasi pada tanggal batas.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1601b & Pasal 1238",
            inti: "Pemberi tugas wajib melunasi harga pekerjaan yang telah diterima; surat teguran menetapkan status kelalaian bayar.",
          },
        ],
        dokumenDibutuhkan: ["Invoice resmi bernomor, nominal tagihan, dan nomor rekening"],
        estimasiTahap: "Hari ke-1 s.d. ke-3",
        deliverable: {
          type: "surat",
          suratId: "teguran",
          labelTombol: "Buat Surat Teguran Pelunasan Fee",
        },
        next: ["somasi-keras"],
      },
      {
        id: "somasi-keras",
        label: "Kirim Surat Somasi Terakhir",
        type: "surat",
        ringkas: "Peringatan hukum sebelum pengaduan instansi/gugatan",
        alasan:
          "Jika surat teguran pertama diabaikan, kirimkan Surat Somasi formal yang ditujukan langsung kepada pimpinan/pemilik usaha klien dengan tembusan bagian legal/keuangan mereka.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1243",
            inti: "Penggantian biaya dan kerugian mulai diwajibkan sejak pihak berutang tetap lalai setelah dinyatakan dengan somasi.",
          },
        ],
        dokumenDibutuhkan: ["Salinan Surat Teguran pertama yang belum dibayar"],
        estimasiTahap: "Minggu ke-1 s.d. ke-2",
        deliverable: {
          type: "surat",
          suratId: "somasi",
          labelTombol: "Buat Surat Somasi Penagihan Jasa",
        },
        next: ["cabang-jalur-kerja"],
      },
      {
        id: "cabang-jalur-kerja",
        label: "Pilih jalur eskalasi sesuai status hubungan kerja",
        type: "keputusan",
        ringkas: "Pekerja/Magang ke Disnaker · Freelance/Vendor ke PN/Takedown",
        alasan:
          "Hubungan kerja/magang di bawah perintah perusahaan masuk ranah Pengawas Ketenagakerjaan (Disnaker). Sedangkan kontrak proyek lepas (freelance B2B) masuk ranah wanprestasi perdata & takedown Hak Cipta.",
        dasarHukum: [
          {
            uu: "Permenaker No. 6 Tahun 2020 tentang Pemagangan",
            pasal: "Pasal 13",
            inti: "Peserta pemagangan berhak memperoleh uang saku sesuai perjanjian pemagangan.",
          },
        ],
        dokumenDibutuhkan: ["Bukti identitas badan usaha atau penanggung jawab klien"],
        estimasiTahap: "Minggu ke-2",
        deliverable: null,
        next: ["lapor-pengawas-disnaker", "gugatan-wanprestasi-jasa"],
      },
      {
        id: "lapor-pengawas-disnaker",
        label: "Pengaduan Pengawas Ketenagakerjaan Disnaker",
        type: "surat",
        ringkas: "Khusus upah pekerja lepas atau uang saku magang ditahan",
        alasan:
          "Bidang Pengawasan Ketenagakerjaan Disnaker berwenang memeriksa perusahaan yang menahan upah atau melanggar perjanjian magang.",
        dasarHukum: [
          {
            uu: "PP No. 36 Tahun 2021",
            pasal: "Pasal 61",
            inti: "Keterlambatan pembayaran upah oleh pengusaha dikenai sanksi denda sesuai ketentuan pengupahan.",
          },
        ],
        dokumenDibutuhkan: ["Perjanjian magang/kerja, daftar hadir, dan bukti somasi"],
        estimasiTahap: "Minggu ke-3 s.d. ke-5",
        deliverable: {
          type: "surat",
          suratId: "pengaduan",
          labelTombol: "Buat Surat Pengaduan Upah Disnaker",
        },
        next: ["selesai"],
      },
      {
        id: "gugatan-wanprestasi-jasa",
        label: "DMCA/Copyright Takedown & Gugatan Sederhana PN",
        type: "aksi",
        ringkas: "Tarik karya komersial belum lunas & gugat tagihan",
        alasan:
          "Ajukan laporan pelanggaran Hak Cipta di platform tempat klien memajang karyamu (Instagram/TikTok/hosting) karena lisensi komersial belum beralih sebelum lunas, atau ajukan Gugatan Sederhana wanprestasi invoice ke Pengadilan Negeri.",
        dasarHukum: [
          {
            uu: "Perma No. 4 Tahun 2019",
            pasal: "Pasal 3",
            inti: "Tagihan kontrak jasa di bawah Rp 500 juta diselesaikan melalui Gugatan Sederhana maksimal 25 hari kerja.",
          },
        ],
        dokumenDibutuhkan: ["File asli ber-timestamp penciptaan, invoice, dan bukti somasi"],
        estimasiTahap: "Bulan ke-1 s.d. ke-2",
        deliverable: null,
        next: ["selesai"],
      },
      {
        id: "selesai",
        label: "Pelunasan invoice & serah terima hak pakai karya",
        type: "hasil",
        ringkas: "Pembayaran diterima penuh sebelum hak komersial diberikan",
        alasan:
          "Serahkan file sumber/lisensi penuh hanya setelah dana benar-benar masuk ke rekening dan terbitkan bukti lunas.",
        dasarHukum: [
          {
            uu: "KUHPerdata",
            pasal: "Pasal 1381",
            inti: "Kewajiban pembayaran berakhir secara sah setelah pelunasan diterima penuh.",
          },
        ],
        dokumenDibutuhkan: ["Kuitansi pelunasan resmi"],
        estimasiTahap: "Penutupan kasus",
        deliverable: null,
        next: [],
      },
    ],
    timeline: [
      {
        periode: "Hari 1–5",
        judul: "Penguncian file sumber & Surat Teguran Tagihan",
        keterangan: "Mengingatkan jatuh tempo invoice dan perlindungan hak cipta karya belum lunas.",
      },
      {
        periode: "Minggu 2",
        judul: "Pengiriman Surat Somasi ke pimpinan klien",
        keterangan: "Memberikan tenggat akhir sebelum eskalasi hukum atau penarikan karya.",
      },
      {
        periode: "Minggu 3–6",
        judul: "Pengaduan Pengawas Disnaker atau Gugatan Sederhana",
        keterangan: "Tindak lanjut instansi resmi sesuai bentuk hubungan kerja.",
      },
    ],
    simulatorHasil: {
      totalPreseden: 34,
      menang: 23,
      kalah: 4,
      mediasiBerhasil: 7,
      estimasiWaktu: "2 minggu – 3 bulan",
      catatan:
        "Sampel perkara wanprestasi pembayaran jasa & upah kerja di arsip SIPP MA 2020–2025.",
    },
  },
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

export const DARURAT_DATA: SituasiDarurat[] = [
  {
    id: "ditangkap-polisi",
    judul: "Ditangkap atau Diperiksa Polisi",
    subjudul: "Panduan hak prosedural KUHAP dalam 60 detik pertama",
    batasWaktuBaca: "Baca dalam 45 detik",
    langkahCepat: [
      {
        judul: "Tetap tenang, jangan melawan fisik, dan tanyakan statusmu",
        detail:
          "Tanyakan dengan sopan: 'Pak/Bu, saya diperiksa dalam kapasitas sebagai saksi atau tersangka, dan atas laporan perkara apa?'",
      },
      {
        judul: "Minta perlihatkan Surat Tugas & Surat Perintah Penangkapan",
        detail:
          "Kecuali tertangkap tangan, petugas wajib menunjukkan Surat Tugas dan memberikan Surat Perintah Penangkapan resmi yang mencantumkan identitas, alasan, dan tempat pemeriksaan (Pasal 18 ayat 1 KUHAP).",
      },
      {
        judul: "Catat nama, pangkat, satuan petugas, dan lokasi kantor polisi",
        detail:
          "Segera kirim pesan singkat atau telepon 1 anggota keluarga/teman terpercaya untuk memberi tahu kamu dibawa ke Polsek/Polres mana. Keluarga juga wajib menerima tembusan surat penangkapan.",
      },
      {
        judul: "Gunakan hak didampingi Penasihat Hukum / LBH sebelum menjawab BAP",
        detail:
          "Kamu berhak menyatakan: 'Saya bersedia memberi keterangan setelah didampingi pengacara atau LBH.' Jangan menandatangani Berita Acara Pemeriksaan (BAP) yang belum kamu baca atau yang isinya tidak sesuai ucapanmu.",
      },
      {
        judul: "Ingat batas waktu penangkapan maksimal 1 x 24 jam",
        detail:
          "Menurut Pasal 19 ayat (1) KUHAP, penangkapan berlaku paling lama 24 jam sebelum harus dilepaskan atau diterbitkan Surat Perintah Penahanan resmi.",
      },
    ],
    hakHukumSingkat:
      "Pasal 18, Pasal 19, dan Pasal 54 KUHAP menjamin hak warga negara untuk melihat surat perintah resmi, menghubungi keluarga, dan didampingi penasihat hukum pada setiap tingkat pemeriksaan.",
    kontakDarurat: [
      {
        nama: "YLBHI / LBH Jakarta (Bantuan Hukum)",
        nomor: "+62213145518",
        keterangan: "Konsultasi & rujukan LBH kantor wilayah di seluruh Indonesia",
      },
      {
        nama: "LBH Semarang",
        nomor: "+622486453054",
        keterangan: "Bantuan hukum wilayah Jawa Tengah",
      },
      {
        nama: "Kontak Pengaduan Propam Polri",
        nomor: "110",
        keterangan: "Pusat panggilan kepolisian & pelaporan pelanggaran prosedur",
      },
    ],
  },
  {
    id: "kecelakaan-jalan",
    judul: "Kecelakaan di Jalan Raya",
    subjudul: "Urutan keselamatan, bukti TKP, dan klaim Jasa Raharja",
    batasWaktuBaca: "Baca dalam 50 detik",
    langkahCepat: [
      {
        judul: "Amankan diri & tolong korban luka terlebih dahulu",
        detail:
          "Nyalakan lampu hazard, menepi ke titik aman, dan prioritaskan pertolongan medis korban (Pasal 231 UU LLAJ mewajibkan pengemudi yang terlibat kecelakaan menolong korban dan melapor ke polisi).",
      },
      {
        judul: "Foto posisi akhir kendaraan sebelum dipindahkan (30 detik)",
        detail:
          "Ambil 3–4 foto cepat yang memperlihatkan pelat nomor semua kendaraan, bekas pengereman, kerusakan, dan marka jalan sebagai bukti objektif posisi kejadian.",
      },
      {
        judul: "Hindari kekerasan massa & jangan serahkan KTP/STNK asli ke pihak lawan",
        detail:
          "Jika situasi massa memanas, kamu dibenarkan mengamankan diri langsung ke pos polisi terdekat sambil melapor (Pasal 231 ayat 2 UU LLAJ). Tunjukkan foto identitas saja kepada pihak lawan; dokumen asli hanya diperlihatkan ke petugas polisi.",
      },
      {
        judul: "Catat identitas saksi mata & minta Laporan Polisi (LP) Laka Lantas",
        detail:
          "Laporan Polisi resmi dari Unit Laka Lantas adalah syarat mutlak untuk pencairan santunan biaya rumah sakit Jasa Raharja maupun klaim asuransi kendaraan.",
      },
      {
        judul: "Jangan langsung menandatangani surat ganti rugi di bawah tekanan",
        detail:
          "Jika bersepakat damai untuk kerusakan ringan tanpa korban luka, pastikan surat perdamaian mencantumkan nominal wajar dan pernyataan kedua pihak tidak saling menuntut lagi.",
      },
    ],
    hakHukumSingkat:
      "UU No. 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan (Pasal 229–240) mengatur kewajiban pertolongan korban, hak atas santunan kecelakaan Jasa Raharja, serta perlindungan dari tindakan main hakim sendiri.",
    kontakDarurat: [
      {
        nama: "Ambulans Gawat Darurat Kemenkes",
        nomor: "119",
        keterangan: "Layanan darurat medis nasional bebas pulsa",
      },
      {
        nama: "Darurat Nasional Terpadu",
        nomor: "112",
        keterangan: "Panggilan darurat lintas instansi (ambulans, polisi, penyelamatan)",
      },
      {
        nama: "NTMC / Kepolisian Lalu Lintas",
        nomor: "110",
        keterangan: "Pelaporan Unit Laka Lantas terdekat",
      },
    ],
  },
  {
    id: "kehilangan-dokumen",
    judul: "Kehilangan Dokumen Penting & Dompet",
    subjudul: "Cegah penyalahgunaan KTP untuk pinjol dan amankan aset rekening",
    batasWaktuBaca: "Baca dalam 45 detik",
    langkahCepat: [
      {
        judul: "Blokir kartu ATM, kartu kredit, dan akses m-banking dalam 5 menit pertama",
        detail:
          "Hubungi call center resmi bank atau bekukan kartu langsung lewat aplikasi perbankan dari ponsel teman/keluarga sebelum mengurus dokumen fisik.",
      },
      {
        judul: "Catat daftar pasti dokumen yang hilang beserta lokasi & jam terakhir",
        detail:
          "Inventarisir apakah KTP, SIM, STNK, Paspor, ATM, atau ijazah ikut hilang. Siapkan nomor NIK, nomor rekening, atau nomor polisi kendaraan dari arsip foto di ponsel.",
      },
      {
        judul: "Buat Surat Keterangan Tanda Lapor Kehilangan (SKTLK) di Polsek/Polres",
        detail:
          "Pembuatan SKTLK di kantor polisi resmi tidak dipungut biaya (gratis). Pastikan setiap dokumen yang hilang tertulis satu per satu di dalam lembar SKTLK tersebut.",
      },
      {
        judul: "Waspadai penyalahgunaan KTP hilang untuk pinjaman online ilegal",
        detail:
          "Simpan SKTLK polisi sebagai bukti tanggal resmi KTP hilang. Seminggu kemudian, cek SLIK OJK (idebku.ojk.go.id) untuk memastikan tidak ada kredit/pinjaman baru atas namamu.",
      },
      {
        judul: "Jika terjadi di luar negeri: hubungi KBRI/KJRI untuk SPLP",
        detail:
          "Apabila paspor hilang di luar negeri, minta laporan polisi setempat lalu datangi KBRI/KJRI atau tekan tombol darurat aplikasi Safe Travel Kemlu untuk menerbitkan Surat Perjalanan Laksana Paspor (SPLP).",
      },
    ],
    hakHukumSingkat:
      "Surat Keterangan Tanda Lapor Kehilangan (SKTLK) Kepolisian adalah dokumen pelindung hukum resmi untuk penerbitan ulang KTP di Dukcapil (gratis sesuai Pasal 79A UU Adminduk) dan sanggahan kredit ilegal.",
    kontakDarurat: [
      {
        nama: "Kontak OJK (Cek & Aduan Penyalahgunaan Data Keuangan)",
        nomor: "157",
        keterangan: "Layanan konsumen sektor jasa keuangan & informasi SLIK",
      },
      {
        nama: "Hotline Perlindungan WNI Kemlu RI (Luar Negeri)",
        nomor: "+6281290070027",
        keterangan: "Darurat kehilangan paspor/masalah hukum WNI di luar negeri",
      },
      {
        nama: "Kepolisian RI (Informasi Polsek Terdekat)",
        nomor: "110",
        keterangan: "Informasi layanan SKTLK kepolisian",
      },
    ],
  },
];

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
  };
}
