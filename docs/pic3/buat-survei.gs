/**
 * Membuat Google Form survei validasi Rangka Hak (7 pertanyaan, anonim).
 * Cara pakai: buka https://script.google.com > New project > hapus isi editor,
 * tempel seluruh file ini > Save > pilih fungsi buatSurvei > Run > izinkan akses.
 * Link form muncul di Execution log.
 */
function buatSurvei() {
  var form = FormApp.create('Survei Masalah Hukum Sehari-hari — Rangka Hak');
  form.setDescription(
    'Survei 3 menit tentang masalah hukum sehari-hari yang pernah kamu alami. ' +
    'Jawaban anonim dan hanya dipakai untuk riset lomba Techcomfest 2027 tim Rangka Hak. ' +
    'Tidak ada pertanyaan nama, nomor HP, atau email.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Terima kasih! Jawabanmu sangat membantu riset kami.');

  form.addCheckboxItem()
    .setTitle('1. Dalam 3 tahun terakhir, pernahkah kamu mengalami salah satu masalah ini?')
    .setHelpText('Boleh pilih lebih dari satu.')
    .setChoiceValues([
      'Kos/kontrakan diminta pindah mendadak',
      'PHK atau kontrak kerja diputus sepihak',
      'Belanja online bermasalah atau tertipu',
      'Uang yang dipinjam teman tidak dikembalikan',
      'Kerja, magang, atau freelance tidak dibayar',
      'Tidak pernah'
    ])
    .setRequired(true);

  form.addPageBreakItem()
    .setTitle('Tentang masalah yang kamu alami')
    .setHelpText('Kalau kamu menjawab "Tidak pernah", langsung tekan Kirim di bagian bawah. Pertanyaan berikut boleh dikosongkan.');

  form.addMultipleChoiceItem()
    .setTitle('2. Apa yang pertama kali kamu lakukan?')
    .setChoiceValues([
      'Diam/merelakan',
      'Cerita ke teman atau keluarga',
      'Cari di Google atau media sosial',
      'Menghubungi pihak yang bermasalah',
      'Melapor ke instansi (polisi, Disnaker, BPSK, dll.)',
      'Menghubungi LBH atau pengacara'
    ]);

  form.addScaleItem()
    .setTitle('3. Saat itu, apakah kamu tahu hak hukummu?')
    .setBounds(1, 5)
    .setLabels('Sama sekali tidak tahu', 'Sangat tahu');

  form.addMultipleChoiceItem()
    .setTitle('4. Apakah kamu tahu ke mana harus mengadu?')
    .setChoiceValues(['Ya', 'Ragu-ragu', 'Tidak']);

  form.addMultipleChoiceItem()
    .setTitle('5. Kira-kira berapa kerugianmu?')
    .setHelpText('Opsional.')
    .setChoiceValues([
      'Di bawah Rp 500 ribu',
      'Rp 500 ribu–2 juta',
      'Rp 2–10 juta',
      'Di atas Rp 10 juta',
      'Tidak berupa uang'
    ]);

  form.addMultipleChoiceItem()
    .setTitle('6. Apakah masalahnya akhirnya selesai?')
    .setChoiceValues(['Selesai sesuai harapan', 'Selesai sebagian', 'Tidak selesai', 'Masih berjalan']);

  var p7 = form.addCheckboxItem()
    .setTitle('7. Apa yang paling kamu butuhkan saat itu?')
    .setHelpText('Pilih maksimal 2.')
    .setChoiceValues([
      'Tahu langkah pertama',
      'Contoh surat resmi',
      'Penjelasan pasal dengan bahasa sederhana',
      'Kontak bantuan hukum gratis',
      'Teman yang menemani'
    ])
    .showOtherOption(true);
  p7.setValidation(
    FormApp.createCheckboxValidation()
      .setHelpText('Pilih maksimal 2 jawaban.')
      .requireSelectAtMost(2)
      .build()
  );

  Logger.log('Link untuk disebar : ' + form.getPublishedUrl());
  Logger.log('Link untuk mengedit: ' + form.getEditUrl());
}
