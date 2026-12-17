"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Download, Loader2, Printer } from "lucide-react";
import type {
  KasusDetail,
  SuratTemplateConfig,
} from "@/lib/types";
import { loadSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";

function formatTanggalIndonesia(isoDate: string): string {
  if (!isoDate) {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  }
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

interface IsianProps {
  id: string;
  nilai: string | undefined;
  kosong: string;
  aktif: boolean;
  onPilih: (id: string) => void;
  className?: string;
}

/** Bagian surat yang berasal dari form. Klik untuk melompat ke kolom isiannya. */
function Isian({ id, nilai, kosong, aktif, onPilih, className }: IsianProps) {
  const isi = nilai?.trim();
  return (
    <span
      onClick={() => onPilih(id)}
      data-on={aktif}
      className={cn(
        "stabilo cursor-pointer whitespace-pre-line rounded-[2px]",
        !isi &&
          "text-paper-accent underline decoration-dotted underline-offset-4",
        className
      )}
    >
      {isi || kosong}
    </span>
  );
}

interface FormSuratProps {
  kasus: KasusDetail;
  template: SuratTemplateConfig;
}

export function FormSurat({ kasus, template }: FormSuratProps) {
  const todayIso = React.useMemo(
    () => new Date().toISOString().slice(0, 10),
    []
  );

  const [fields, setFields] = React.useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    template.fieldsRequired.forEach((f) => {
      initial[f.id] = f.type === "date" ? todayIso : "";
    });
    return initial;
  });

  const [mobileTab, setMobileTab] = React.useState<"form" | "preview">("form");
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );
  const [statusInfo, setStatusInfo] = React.useState<string | null>(null);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [fokus, setFokus] = React.useState<string | null>(null);
  const tungguFokus = React.useRef<string | null>(null);

  // Di layar kecil form tersembunyi saat pratinjau, jadi fokus menunggu tab berganti.
  React.useEffect(() => {
    if (mobileTab !== "form" || !tungguFokus.current) return;
    document.getElementById(`surat-field-${tungguFokus.current}`)?.focus();
    tungguFokus.current = null;
  }, [mobileTab]);

  const keKolom = (id: string) => {
    const el = document.getElementById(`surat-field-${id}`);
    if (el && el.offsetParent !== null) {
      el.focus();
      return;
    }
    tungguFokus.current = id;
    setMobileTab("form");
  };

  const isian = (id: string, kosong: string, className?: string) => (
    <Isian
      id={id}
      nilai={fields[id]}
      kosong={kosong}
      aktif={fokus === id}
      onPilih={keKolom}
      className={className}
    />
  );

  const wajib = template.fieldsRequired.filter((f) => f.required);
  const terisi = wajib.filter((f) => (fields[f.id] ?? "").trim()).length;

  React.useEffect(() => {
    const saved = loadSession();
    if (saved && saved.kasusId === kasus.id) {
      setFields((prev) => ({
        ...prev,
        isiMasalah:
          prev.isiMasalah || saved.ceritaAsli || saved.ringkasan || "",
      }));
    }
  }, [kasus.id]);

  const handleFieldChange = (id: string, value: string) => {
    setFields((prev) => ({ ...prev, [id]: value }));
    if (validationError) setValidationError(null);
  };

  const handleIsiContoh = () => {
    setFields({
      kotaTanggal: "Semarang",
      namaPengirim: "Bayu Pratama",
      alamatPengirim:
        "Jl. Banjarsari Selatan No. 14, Tembalang, Kota Semarang (HP: 0812-3456-7890)",
      namaPenerima:
        template.id === "pengaduan"
          ? "Kepala Instansi Berwenang (Disnaker / BPSK)"
          : "Bapak Hendra Wijaya",
      alamatPenerima:
        "Jl. Gondang Raya No. 28, Kecamatan Tembalang, Kota Semarang",
      tanggalKejadian: todayIso,
      isiMasalah:
        kasus.id === "kos-gusur"
          ? "Pada tanggal 1 Desember 2026 saya telah melunasi biaya sewa kamar kos selama 2 bulan penuh hingga 31 Januari 2027 sesuai bukti transfer terlampir. Namun secara mendadak saya diminta mengosongkan kamar tanpa pengembalian hak sisa masa sewa."
          : kasus.ringkasanDefault,
      tuntutan:
        kasus.id === "kos-gusur"
          ? "Memberikan hak menghuni kamar sesuai sisa masa sewa yang telah dibayar lunas hingga akhir periode, atau mengembalikan sisa uang sewa secara proporsional sebesar Rp 1.500.000 paling lambat dalam 7 (tujuh) hari kalender."
          : "Menyelesaikan kewajiban pembayaran hak secara penuh atau menghadiri perundingan tertulis dalam waktu paling lambat 7 (tujuh) hari kalender sejak surat ini diterima.",
    });
    setValidationError(null);
    setStatusInfo("Contoh sudah diisikan. Ganti dengan datamu sebelum mengirim.");
  };

  const validateRequired = (): boolean => {
    const kosong = template.fieldsRequired.filter(
      (f) => f.required && !(fields[f.id] ?? "").trim()
    );
    if (kosong.length > 0) {
      setValidationError(
        `Mohon lengkapi kolom wajib berikut sebelum mengunduh: ${kosong
          .map((k) => k.label)
          .join(", ")}.`
      );
      return false;
    }
    return true;
  };

  const filenamePdf = `surat-${template.id}-${kasus.id}-${todayIso}.pdf`;

  const triggerPrintA4 = () => {
    const previousTitle = document.title;
    document.title = filenamePdf.replace(/\.pdf$/, "");
    window.print();
    setTimeout(() => {
      document.title = previousTitle;
    }, 500);
  };

  const handleDownloadPdf = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateRequired()) return;

    setIsGenerating(true);
    setStatusInfo(null);

    try {
      const res = await fetch(`/api/surat/${template.id}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kasusId: kasus.id,
          suratId: template.id,
          fields,
        }),
      });

      const contentType = res.headers.get("content-type") ?? "";
      if (res.ok && contentType.includes("application/pdf")) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = filenamePdf;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.URL.revokeObjectURL(url);
        setStatusInfo(`Dokumen ${filenamePdf} berhasil diunduh.`);
        setIsGenerating(false);
        return;
      }
    } catch {
      // Fallback ke dialog cetak/simpan PDF A4 browser jika endpoint server belum tersedia
    }

    setIsGenerating(false);
    setStatusInfo(
      `Membuka cetak A4 standar hukum (${filenamePdf}). Pilih "Save as PDF" / "Simpan sebagai PDF" pada tujuan printer.`
    );
    triggerPrintA4();
  };

  const tanggalSuratCetak = formatTanggalIndonesia(todayIso);
  const tanggalKejadianCetak = formatTanggalIndonesia(
    fields.tanggalKejadian ?? todayIso
  );
  const isSuratKuasa = template.id === "kuasa";

  return (
    <div>
      <div
        role="group"
        aria-label="Tampilan"
        className="no-print mb-6 grid grid-cols-2 border-b border-line lg:hidden"
      >
        {(
          [
            ["form", "Isi data"],
            ["preview", "Lihat surat"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mobileTab === id}
            onClick={() => setMobileTab(id)}
            className={cn(
              "relative min-h-[48px] font-sans text-base font-medium transition-colors",
              mobileTab === id ? "text-ink-primary" : "text-ink-muted"
            )}
          >
            {label}
            {mobileTab === id && (
              <motion.span
                layoutId="tab-surat"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
              />
            )}
          </button>
        ))}
      </div>

      <div
        data-tour="surat-studio"
        className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14"
      >
        <form
          onSubmit={handleDownloadPdf}
          noValidate
          className={cn(
            "no-print",
            mobileTab === "preview" ? "hidden lg:block" : "block"
          )}
        >
          <div className="flex items-center justify-between gap-4">
            <p
              aria-live="polite"
              className="font-sans text-[15px] tabular-nums text-ink-secondary"
            >
              {terisi === wajib.length
                ? "Semua bagian terisi"
                : `${terisi} dari ${wajib.length} bagian terisi`}
            </p>
            <button
              type="button"
              onClick={handleIsiContoh}
              className="min-h-[44px] font-sans text-[15px] text-ink-primary underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              Isi dengan contoh
            </button>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-canvas-overlay">
            <motion.div
              initial={false}
              animate={{ scaleX: terisi / Math.max(wajib.length, 1) }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left bg-accent"
            />
          </div>

          <div className="mt-7 space-y-5">
            {template.fieldsRequired.map((field) => {
              const kolom = {
                id: `surat-field-${field.id}`,
                value: fields[field.id] ?? "",
                placeholder: field.placeholder,
                "aria-required": field.required,
                onFocus: () => setFokus(field.id),
                onBlur: () => setFokus(null),
              };
              return (
                <div key={field.id}>
                  <label
                    htmlFor={kolom.id}
                    className="mb-2 block font-sans text-[15px] font-medium text-ink-primary"
                  >
                    {field.label}
                    {!field.required && (
                      <span className="font-normal text-ink-muted">
                        {" "}
                        (boleh kosong)
                      </span>
                    )}
                  </label>
                  {field.type === "textarea" ? (
                    <Textarea
                      {...kolom}
                      rows={3}
                      onChange={(e) =>
                        handleFieldChange(field.id, e.target.value)
                      }
                      className="min-h-[96px]"
                    />
                  ) : (
                    <Input
                      {...kolom}
                      type={field.type}
                      onChange={(e) =>
                        handleFieldChange(field.id, e.target.value)
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              type="submit"
              size="lg"
              className="flex-1 whitespace-nowrap"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              ) : (
                <Download className="h-4 w-4" strokeWidth={1.75} />
              )}
              {isGenerating ? "Menyiapkan PDF…" : "Unduh PDF"}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                if (validateRequired()) triggerPrintA4();
              }}
            >
              <Printer className="h-4 w-4" strokeWidth={1.75} />
              Cetak
            </Button>
          </div>

          {validationError && (
            <p
              role="alert"
              className="mt-4 font-sans text-[15px] leading-relaxed text-danger-teks"
            >
              {validationError}
            </p>
          )}
          {statusInfo && (
            <p
              role="status"
              className="mt-4 font-sans text-[15px] leading-relaxed text-ink-secondary"
            >
              {statusInfo}
            </p>
          )}
        </form>

        {/* Lebar A4 di bawah breakpoint lg, jadi surat harus dipaksa tampil saat dicetak. */}
        <div
          className={cn(
            "print:!block",
            mobileTab === "form" ? "hidden lg:block" : "block"
          )}
        >
          <article
            aria-label="Pratinjau surat resmi A4"
            className="print-only-sheet mx-auto w-full rounded-sm border border-paper-line bg-paper-a4 p-6 font-legal text-[15px] leading-[1.6] text-paper-ink sm:p-12"
          >
            {/* Kop / Kepala Surat */}
            <header className="border-b-2 border-paper-ink pb-3 text-center">
              <p className="text-base font-bold uppercase tracking-wide">
                {template.perihalResmi}
              </p>
              <p className="mt-0.5 text-xs">
                Perkara Terkait: {kasus.nama} ({kasus.dasarHukumUtama[0]?.uu}{" "}
                {kasus.dasarHukumUtama[0]?.pasal})
              </p>
            </header>

            {/* Kota & Tanggal */}
            <div className="mt-6 flex justify-end">
              <p>
                {isian("kotaTanggal", "Kota")}, {tanggalSuratCetak}
              </p>
            </div>

            {!isSuratKuasa ? (
              <>
                {/* Tujuan & Perihal */}
                <div className="mt-4 space-y-1">
                  <p>
                    <span className="inline-block w-20 font-bold">Perihal</span>:{" "}
                    <span className="font-bold underline">
                      {template.nama}
                    </span>
                  </p>
                  <p>
                    <span className="inline-block w-20 font-bold">
                      Lampiran
                    </span>
                    : 1 (satu) berkas bukti pendukung
                  </p>
                </div>

                <div className="mt-5 space-y-0.5">
                  <p>Kepada Yth.</p>
                  <p className="font-bold">
                    {isian("namaPenerima", "Nama Pihak Penerima")}
                  </p>
                  <p className="whitespace-pre-line">
                    {isian("alamatPenerima", "Alamat Lengkap Tujuan")}
                  </p>
                  <p>di Tempat</p>
                </div>

                {/* Identitas Pengirim & Pembuka */}
                <div className="mt-6 space-y-3 text-justify">
                  <p>{template.pembuka}</p>
                  <p>Saya yang bertanda tangan di bawah ini:</p>
                  <div className="pl-4">
                    <p>
                      <span className="inline-block w-28 font-bold">Nama</span>:{" "}
                      {isian("namaPengirim", "Nama Lengkap Pengirim")}
                    </p>
                    <p className="mt-0.5 flex text-left">
                      <span className="w-28 shrink-0 font-bold">
                        Alamat / Kontak
                      </span>
                      <span className="shrink-0">:&nbsp;</span>
                      <span>
                        {isian("alamatPengirim", "Alamat & Nomor Kontak Pengirim")}
                      </span>
                    </p>
                  </div>

                  {/* Duduk Perkara */}
                  <p className="pt-1 font-bold">I. DUDUK PERKARA / KRONOLOGI</p>
                  <p className="whitespace-pre-line">
                    Bahwa sehubungan dengan peristiwa/jatuh tempo sejak tanggal{" "}
                    <span
                      data-on={fokus === "tanggalKejadian"}
                      onClick={() => keKolom("tanggalKejadian")}
                      className="stabilo cursor-pointer font-bold"
                    >
                      {tanggalKejadianCetak}
                    </span>:{" "}
                    {isian("isiMasalah", "Kronologi singkat dan bukti kesepakatan")}
                  </p>

                  {/* Dasar Hukum */}
                  <p className="pt-1 font-bold">II. DASAR HUKUM</p>
                  <p>{template.dasarPernyataan}</p>

                  {/* Tuntutan / Permohonan */}
                  <p className="pt-1 font-bold">
                    III. TUNTUTAN / POKOK PENYELESAIAN
                  </p>
                  <p className="whitespace-pre-line">
                    {isian("tuntutan", "Penyelesaian yang kamu minta")}
                  </p>

                  {/* Penutup */}
                  <p className="pt-2">{template.penutup}</p>
                </div>

                {/* Tanda Tangan */}
                <div className="mt-10 flex justify-end">
                  <div className="w-56 text-center">
                    <p>Hormat saya,</p>
                    <div className="h-20" />
                    <p className="border-b border-paper-ink font-bold">
                      {isian("namaPengirim", "Nama Lengkap")}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              /* Format Khusus Surat Kuasa */
              <div className="mt-6 space-y-4 text-justify">
                <p>{template.pembuka}</p>
                <div className="pl-4">
                  <p>
                    <span className="inline-block w-36 font-bold">
                      Nama Pemberi Kuasa
                    </span>
                    :{" "}
                    {isian("namaPengirim", "Nama Pemberi Kuasa")}
                  </p>
                  <p>
                    <span className="inline-block w-36 font-bold">Alamat</span>:{" "}
                    {isian("alamatPengirim", "Alamat Pemberi Kuasa")}
                  </p>
                </div>

                <p>
                  Selanjutnya disebut sebagai{" "}
                  <span className="font-bold">PEMBERI KUASA</span>, dengan ini
                  memberikan kuasa kepada:
                </p>

                <div className="pl-4">
                  <p>
                    <span className="inline-block w-36 font-bold">
                      Nama Penerima Kuasa
                    </span>
                    :{" "}
                    {isian("namaPenerima", "Nama Pendamping / LBH")}
                  </p>
                  <p>
                    <span className="inline-block w-36 font-bold">
                      Kedudukan / Alamat
                    </span>
                    :{" "}
                    {isian("alamatPenerima", "Alamat Kantor Pendamping")}
                  </p>
                </div>

                <p className="text-center font-bold">
                  ----------------------------------- KHUSUS
                  -----------------------------------
                </p>

                <p className="whitespace-pre-line">
                  Untuk dan atas nama Pemberi Kuasa:{" "}
                  {isian("isiMasalah", "Pokok sengketa yang dikuasakan")}
                </p>

                <p className="whitespace-pre-line">
                  Adapun kewenangan Penerima Kuasa meliputi:{" "}
                  {isian("tuntutan", "Rincian kewenangan pendampingan mediasi/negosiasi")}
                </p>

                <p>{template.dasarPernyataan}</p>
                <p>{template.penutup}</p>

                <div className="mt-10 grid grid-cols-2 gap-6 pt-4 text-center">
                  <div>
                    <p>Penerima Kuasa,</p>
                    <div className="h-20" />
                    <p className="mx-auto max-w-[180px] border-b border-paper-ink font-bold">
                      {isian("namaPenerima", "Nama Penerima Kuasa")}
                    </p>
                  </div>
                  <div>
                    <p>Pemberi Kuasa,</p>
                    <div className="my-5 inline-block border border-dashed border-paper-ink/50 px-3 py-2 text-[11px]">
                      Meterai Rp 10.000
                    </div>
                    <p className="mx-auto max-w-[180px] border-b border-paper-ink font-bold">
                      {isian("namaPengirim", "Nama Pemberi Kuasa")}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
