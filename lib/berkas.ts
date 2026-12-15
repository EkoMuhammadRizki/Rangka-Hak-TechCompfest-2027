import type { KasusSlug } from "@/lib/types";

/** Potongan cerita. `pasal` menunjuk indeks `dasarHukumUtama` kasus terkait. */
export interface PotonganCerita {
  teks: string;
  pasal?: number;
}

export interface BerkasCerita {
  kasusId: KasusSlug;
  pertanyaan: string;
  label: string;
  pencerita: string;
  cerita: PotonganCerita[];
}

export const BERKAS_CERITA: BerkasCerita[] = [
  {
    kasusId: "kos-gusur",
    pertanyaan: "Diusir dari kos?",
    label: "Kos",
    pencerita: "Bayu, 22 tahun, mahasiswa rantau",
    cerita: [
      {
        teks: "Semalam pemilik kos kirim WhatsApp. Kamarku mau dipakai keluarganya, dan aku ",
      },
      { teks: "diminta keluar besok sore", pasal: 0 },
      { teks: ". Padahal sewanya " },
      { teks: "sudah kubayar lunas sampai akhir bulan depan", pasal: 1 },
      { teks: ". Bukti transfernya masih ada." },
    ],
  },
  {
    kasusId: "phk-sepihak",
    pertanyaan: "Dipecat mendadak?",
    label: "PHK",
    pencerita: "Nadira, 25 tahun, staf kontrak",
    cerita: [
      { teks: "Jumat sore HRD memanggilku. Katanya " },
      { teks: "mulai Senin tidak usah masuk lagi", pasal: 0 },
      {
        teks: ", alasannya efisiensi. Kontrakku 12 bulan, baru jalan tujuh, dan ",
      },
      { teks: "sisa kontraknya tidak dibayar", pasal: 1 },
      { teks: " sama sekali." },
    ],
  },
  {
    kasusId: "order-online",
    pertanyaan: "Barang tak sesuai?",
    label: "Belanja online",
    pencerita: "Contoh cerita pembeli",
    cerita: [
      { teks: "Aku pesan ponsel bekas yang ditulis mulus. Yang datang " },
      { teks: "layarnya retak dan beda dari foto", pasal: 1 },
      { teks: ". Waktu aku " },
      { teks: "minta uang kembali", pasal: 0 },
      { teks: ", penjualnya berhenti membalas." },
    ],
  },
  {
    kasusId: "hutang-teman",
    pertanyaan: "Utang tak kembali?",
    label: "Utang teman",
    pencerita: "Contoh cerita pemberi pinjaman",
    cerita: [
      { teks: "Temanku pinjam tiga juta dan " },
      { teks: "janji mengembalikan dalam sebulan", pasal: 0 },
      { teks: ". Sekarang sudah " },
      { teks: "lewat empat bulan dari jatuh tempo", pasal: 1 },
      { teks: ". Pesanku cuma dibaca, dan nomorku mulai diblokir." },
    ],
  },
  {
    kasusId: "kerja-tak-dibayar",
    pertanyaan: "Kerja tak dibayar?",
    label: "Freelance",
    pencerita: "Dimas, 24 tahun, desainer lepas",
    cerita: [
      {
        teks: "Desain logo dan website sudah kuserahkan, nilainya Rp 4.500.000. Tiga minggu ini ",
      },
      { teks: "karyanya sudah mereka pakai di Instagram", pasal: 1 },
      { teks: ", tapi " },
      { teks: "invoice pelunasannya tidak dibayar", pasal: 0 },
      { teks: "." },
    ],
  },
];
