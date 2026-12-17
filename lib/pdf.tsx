import * as React from "react";
import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import { registerStdFonts } from "pdfkit";
import TimesRoman from "pdfkit/standard-fonts/TimesRoman";
import TimesBold from "pdfkit/standard-fonts/TimesBold";
import TimesItalic from "pdfkit/standard-fonts/TimesItalic";
import TimesBoldItalic from "pdfkit/standard-fonts/TimesBoldItalic";
import Helvetica from "pdfkit/standard-fonts/Helvetica";
import HelveticaBold from "pdfkit/standard-fonts/HelveticaBold";
import type { KasusDetailData, SuratTemplateData } from "@/lib/schema";

// @react-pdf/renderer ships four PostScript standard fonts out of the box.
// "Times-Roman" is the PS equivalent of Times New Roman — matches the
// AGENTS.md requirement without needing an embedded TTF.
const FONT_FAMILY = "Times-Roman";
const FONT_BOLD = "Times-Bold";

// 1 cm ≈ 28.3465 pt. Rangka Hak kop surat uses 2.5 cm margins.
const MARGIN_PT = 2.5 * 28.3465;

const styles = StyleSheet.create({
  page: {
    paddingTop: MARGIN_PT,
    paddingBottom: MARGIN_PT,
    paddingHorizontal: MARGIN_PT,
    fontFamily: FONT_FAMILY,
    fontSize: 12,
    lineHeight: 1.5,
    color: "#111111",
  },
  headerBlock: {
    borderBottom: "2pt solid #111111",
    paddingBottom: 6,
    textAlign: "center",
    marginBottom: 18,
  },
  headerTitle: {
    fontFamily: FONT_BOLD,
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  headerSub: {
    fontSize: 10,
    marginTop: 3,
  },
  rowRight: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  metaLabel: {
    fontFamily: FONT_BOLD,
    width: 70,
  },
  metaLabelWide: {
    fontFamily: FONT_BOLD,
    width: 120,
  },
  recipientBlock: {
    marginTop: 12,
    marginBottom: 14,
  },
  recipientName: {
    fontFamily: FONT_BOLD,
  },
  sectionTitle: {
    fontFamily: FONT_BOLD,
    marginTop: 10,
    marginBottom: 4,
  },
  bodyParagraph: {
    marginBottom: 6,
    textAlign: "justify",
  },
  identitasBlock: {
    paddingLeft: 18,
    marginVertical: 4,
  },
  signatureBlock: {
    marginTop: 40,
    alignItems: "flex-end",
  },
  signatureInner: {
    width: 220,
    alignItems: "center",
  },
  signatureSpace: {
    height: 70,
  },
  signatureName: {
    fontFamily: FONT_BOLD,
    borderTop: "1pt solid #111111",
    paddingTop: 2,
    width: "100%",
    textAlign: "center",
  },
  kuasaKhususBanner: {
    textAlign: "center",
    fontFamily: FONT_BOLD,
    marginVertical: 10,
  },
  kuasaGrid: {
    marginTop: 36,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  kuasaCol: {
    width: "45%",
    alignItems: "center",
  },
  meteraiBox: {
    marginVertical: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    border: "1pt dashed #111111",
    fontSize: 10,
  },
});

// pdfkit biasanya membaca metrik font standar dari direktori paketnya
// sendiri. Di fungsi serverless Vercel direktori itu tidak ikut terkirim,
// sehingga render gagal dengan "Cannot load the standard font". Mendaftarkan
// metriknya secara eksplisit membuat PDF tetap jadi di lokal maupun produksi.
// Helvetica ikut didaftarkan karena pdfkit memuatnya sebagai font bawaan
// saat `new PDFDocument()`, sebelum gaya Times milik surat dipakai.
registerStdFonts(
  TimesRoman,
  TimesBold,
  TimesItalic,
  TimesBoldItalic,
  Helvetica,
  HelveticaBold
);

try {
  Font.registerHyphenationCallback((word: string) => [word]);
} catch {
  // Safe to ignore — hyphenation registration is best-effort.
}

export interface SuratFields {
  kotaTanggal?: string;
  namaPengirim?: string;
  alamatPengirim?: string;
  namaPenerima?: string;
  alamatPenerima?: string;
  tanggalKejadian?: string;
  isiMasalah?: string;
  tuntutan?: string;
  [extra: string]: string | undefined;
}

export interface BuildSuratInput {
  kasus: KasusDetailData;
  template: SuratTemplateData;
  fields: SuratFields;
  tanggalSurat?: Date;
}

function formatTanggalIndonesia(value: string | undefined, fallback: Date): string {
  const target = value ? new Date(`${value}T00:00:00`) : fallback;
  const safe = Number.isNaN(target.getTime()) ? fallback : target;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(safe);
}

function nonEmpty(value: string | undefined, placeholder: string): string {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : placeholder;
}

function StandardSuratBody({
  kasus,
  template,
  fields,
  tanggalSuratStr,
  tanggalKejadianStr,
}: {
  kasus: KasusDetailData;
  template: SuratTemplateData;
  fields: SuratFields;
  tanggalSuratStr: string;
  tanggalKejadianStr: string;
}) {
  const kota = nonEmpty(fields.kotaTanggal, "Kota");
  const namaPengirim = nonEmpty(fields.namaPengirim, "(Nama Pengirim)");
  const alamatPengirim = nonEmpty(
    fields.alamatPengirim,
    "(Alamat & kontak pengirim)"
  );
  const namaPenerima = nonEmpty(fields.namaPenerima, "(Nama Pihak Penerima)");
  const alamatPenerima = nonEmpty(
    fields.alamatPenerima,
    "(Alamat Lengkap Tujuan)"
  );
  const isiMasalah = nonEmpty(
    fields.isiMasalah,
    "(Kronologi singkat dan bukti kesepakatan)"
  );
  const tuntutan = nonEmpty(
    fields.tuntutan,
    "(Penyelesaian yang dimohon oleh pengirim)"
  );

  return (
    <>
      <View style={styles.rowRight}>
        <Text>
          {kota}, {tanggalSuratStr}
        </Text>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaLabel}>Perihal</Text>
        <Text>: {template.nama}</Text>
      </View>
      <View style={styles.metaRow}>
        <Text style={styles.metaLabel}>Lampiran</Text>
        <Text>: 1 (satu) berkas bukti pendukung</Text>
      </View>

      <View style={styles.recipientBlock}>
        <Text>Kepada Yth.</Text>
        <Text style={styles.recipientName}>{namaPenerima}</Text>
        <Text>{alamatPenerima}</Text>
        <Text>di Tempat</Text>
      </View>

      <Text style={styles.bodyParagraph}>{template.pembuka}</Text>
      <Text style={styles.bodyParagraph}>
        Saya yang bertanda tangan di bawah ini:
      </Text>

      <View style={styles.identitasBlock}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabelWide}>Nama</Text>
          <Text>: {namaPengirim}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabelWide}>Alamat / Kontak</Text>
          <Text>: {alamatPengirim}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>I. DUDUK PERKARA / KRONOLOGI</Text>
      <Text style={styles.bodyParagraph}>
        Bahwa sehubungan dengan peristiwa/jatuh tempo sejak tanggal{" "}
        {tanggalKejadianStr}: {isiMasalah}
      </Text>

      <Text style={styles.sectionTitle}>II. DASAR HUKUM</Text>
      <Text style={styles.bodyParagraph}>{template.dasarPernyataan}</Text>

      <Text style={styles.sectionTitle}>III. TUNTUTAN / POKOK PENYELESAIAN</Text>
      <Text style={styles.bodyParagraph}>{tuntutan}</Text>

      <Text style={styles.bodyParagraph}>{template.penutup}</Text>

      <View style={styles.signatureBlock}>
        <View style={styles.signatureInner}>
          <Text>Hormat saya,</Text>
          <View style={styles.signatureSpace} />
          <Text style={styles.signatureName}>{namaPengirim}</Text>
        </View>
      </View>

      <View style={{ marginTop: 24, fontSize: 9, color: "#444" }}>
        <Text>
          Dokumen ini dibuat melalui Rangka Hak sebagai alat literasi hukum.
          Tetap konsultasikan kasus berisiko tinggi ke LBH atau pengacara
          berlisensi.
        </Text>
        <Text>
          Perkara terkait: {kasus.nama} ({kasus.dasarHukumUtama[0]?.uu}{" "}
          {kasus.dasarHukumUtama[0]?.pasal}).
        </Text>
      </View>
    </>
  );
}

function KuasaSuratBody({
  template,
  fields,
  tanggalSuratStr,
}: {
  template: SuratTemplateData;
  fields: SuratFields;
  tanggalSuratStr: string;
}) {
  const kota = nonEmpty(fields.kotaTanggal, "Kota");
  const namaPengirim = nonEmpty(fields.namaPengirim, "(Nama Pemberi Kuasa)");
  const alamatPengirim = nonEmpty(
    fields.alamatPengirim,
    "(NIK & Alamat Pemberi Kuasa)"
  );
  const namaPenerima = nonEmpty(
    fields.namaPenerima,
    "(Nama Penerima Kuasa)"
  );
  const alamatPenerima = nonEmpty(
    fields.alamatPenerima,
    "(Kedudukan & Alamat Penerima Kuasa)"
  );
  const pokok = nonEmpty(
    fields.isiMasalah,
    "(Pokok sengketa yang dikuasakan)"
  );
  const kewenangan = nonEmpty(
    fields.tuntutan,
    "(Rincian kewenangan pendampingan)"
  );

  return (
    <>
      <View style={styles.rowRight}>
        <Text>
          {kota}, {tanggalSuratStr}
        </Text>
      </View>

      <Text style={styles.bodyParagraph}>{template.pembuka}</Text>

      <View style={styles.identitasBlock}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabelWide}>Nama Pemberi Kuasa</Text>
          <Text>: {namaPengirim}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabelWide}>Alamat</Text>
          <Text>: {alamatPengirim}</Text>
        </View>
      </View>

      <Text style={styles.bodyParagraph}>
        Selanjutnya disebut sebagai PEMBERI KUASA, dengan ini memberikan kuasa
        kepada:
      </Text>

      <View style={styles.identitasBlock}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabelWide}>Nama Penerima Kuasa</Text>
          <Text>: {namaPenerima}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabelWide}>Kedudukan / Alamat</Text>
          <Text>: {alamatPenerima}</Text>
        </View>
      </View>

      <Text style={styles.kuasaKhususBanner}>
        ----------------------------------- KHUSUS
        -----------------------------------
      </Text>

      <Text style={styles.bodyParagraph}>
        Untuk dan atas nama Pemberi Kuasa: {pokok}
      </Text>
      <Text style={styles.bodyParagraph}>
        Adapun kewenangan Penerima Kuasa meliputi: {kewenangan}
      </Text>

      <Text style={styles.bodyParagraph}>{template.dasarPernyataan}</Text>
      <Text style={styles.bodyParagraph}>{template.penutup}</Text>

      <View style={styles.kuasaGrid}>
        <View style={styles.kuasaCol}>
          <Text>Penerima Kuasa,</Text>
          <View style={styles.signatureSpace} />
          <Text style={styles.signatureName}>{namaPenerima}</Text>
        </View>
        <View style={styles.kuasaCol}>
          <Text>Pemberi Kuasa,</Text>
          <View style={styles.meteraiBox}>
            <Text>Meterai Rp 10.000</Text>
          </View>
          <Text style={styles.signatureName}>{namaPengirim}</Text>
        </View>
      </View>
    </>
  );
}

function SuratDocument(input: BuildSuratInput): React.ReactElement {
  const { kasus, template, fields } = input;
  const fallbackDate = input.tanggalSurat ?? new Date();
  const tanggalSuratStr = formatTanggalIndonesia(undefined, fallbackDate);
  const tanggalKejadianStr = formatTanggalIndonesia(
    fields.tanggalKejadian,
    fallbackDate
  );

  const isKuasa = template.id === "kuasa";

  return (
    <Document
      title={`${template.nama} - ${kasus.nama}`}
      author="Rangka Hak"
      subject={template.perihalResmi}
      creator="Rangka Hak PDF Builder"
      producer="Rangka Hak"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.headerBlock}>
          <Text style={styles.headerTitle}>{template.perihalResmi}</Text>
          <Text style={styles.headerSub}>
            Perkara Terkait: {kasus.nama}
          </Text>
        </View>

        {isKuasa ? (
          <KuasaSuratBody
            template={template}
            fields={fields}
            tanggalSuratStr={tanggalSuratStr}
          />
        ) : (
          <StandardSuratBody
            kasus={kasus}
            template={template}
            fields={fields}
            tanggalSuratStr={tanggalSuratStr}
            tanggalKejadianStr={tanggalKejadianStr}
          />
        )}
      </Page>
    </Document>
  );
}

export async function buildSuratPdf(input: BuildSuratInput): Promise<Buffer> {
  return renderToBuffer(SuratDocument(input));
}
