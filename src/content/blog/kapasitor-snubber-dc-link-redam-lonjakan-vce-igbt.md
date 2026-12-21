---
title: "Kapasitor Snubber DC Link IGBT"
slug: "kapasitor-snubber-dc-link-redam-lonjakan-vce-igbt"
long_title: "Fungsi Kapasitor Snubber DC Link Redam Lonjakan VCE IGBT"
date: "2026-12-25T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/kapasitor-snubber-dc-link-redam-lonjakan-vce-igbt.webp"
meta_description: "Peran kapasitor snubber DC link dalam meredam lonjakan tegangan VCE dan induktansi busbar agar modul IGBT inverter tidak jebol saat turn-off."
img_prompt: "Photorealistic close-up photograph of an Indonesian technician pointing with an insulated probe at polypropylene film snubber capacitors mounted directly across the copper DC busbar terminals of an IGBT power module inside an inverter panel, large aluminum electrolytic DC link capacitors visible beside it, workshop lighting, no text, no logos."
pendahuluan: "Modul IGBT 1200 V pada inverter dengan tegangan DC link hanya 560 V sering kali tetap mengalami kerusakan tembus tegangan saat beroperasi di beban puncak. Penyebab tersembunyinya adalah lonjakan tegangan sesaat akibat induktansi busbar ketika arus ratusan ampere diputus cepat, sementara kapasitor snubber film di dekat modul sudah melemah atau dilepas."
draft: true
---

Di atas kertas, selisih antara tegangan DC link normal sekitar 560 V DC dan batas maksimum modul IGBT 1200 V terlihat sangat aman. Namun di dalam panel inverter yang memutus arus ratusan ampere dalam hitungan ratusan nanodetik, tegangan sesaat di terminal kolektor dan emiter bisa melonjak jauh melampaui nilai DC rata-rata. Komponen kecil berupa kapasitor snubber di kategori [Capacitors](/ca/capacitors/) bertugas memotong puncak lonjakan tersebut tepat di titik asal.

## Sumber Lonjakan Tegangan Saat Modul IGBT Turn Off

Setiap lempeng tembaga busbar, kaki terminal modul, dan kabel penghubung dari kapasitor bank ke modul [IGBT Modules](/ca/igbt-modules/) memiliki induktansi parasitik. Nilainya memang kecil, biasanya hanya puluhan nanohenry, tetapi pada saat saklar IGBT memutus arus besar (turn-off) dengan kecepatan perubahan arus (di/dt) yang tinggi, induktansi itu membangkitkan tegangan induksi sebesar L dikali di/dt.

Tegangan induksi tersebut langsung menumpuk di atas tegangan DC link. Jika busbar dari bank kapasitor utama cukup panjang atau memakai kabel terpisah yang tidak sejajar rapat, lonjakan tegangan overshoot saat turn-off bisa menambah 300 V hingga 600 V dalam waktu sangat singkat. Pada modul kelas 600 V seperti [SKM75GB063D](/part/skm75gb063d/) atau [SKM200GB063D](/part/skm200gb063d/) maupun modul 1200 V seperti [FF400R12KT4](/part/ff400r12kt4/), overshoot yang melewati batas VCES akan langsung memicu avalanche breakdown dan merusak chip silikon.

Pembahasan mendalam mengenai margin tegangan operasi dan alasan memilih kelas 600 V atau 1200 V dapat dibaca di artikel [memilih kelas tegangan modul IGBT untuk bus DC inverter](/blog/memilih-kelas-tegangan-modul-igbt-bus-dc/).

## Mengapa Kapasitor Bank Elektrolit Tidak Bisa Menahan Lonjakan Cepat

Banyak panel memiliki deretan kapasitor elektrolit besar di bagian penyearah, misalnya seri aluminium elektrolit terminal sekrup [B43584A4608M000](/part/b43584a4608m000/) (6000 uF, 350 V DC) atau tipe snap-in [B43564-A0228-M](/part/b43564-a0228-m/) (2200 uF, 450 V DC) dari [Epcos](/ma/epcos/) yang disusun seri untuk menyangga tegangan bus DC. Kapasitor jenis ini unggul dalam menyimpan energi berkapasitas besar untuk meratakan riak tegangan frekuensi rendah 100 Hz hingga 300 Hz dan memasok daya selama siklus kerja motor.

Namun kapasitor elektrolit memiliki dua keterbatasan fisik menghadapi transien switching IGBT di frekuensi puluhan kilohertz. Pertama, konstruksi gulungan foil dengan elektrolit cair menimbulkan resistansi seri ekuivalen (ESR) dan induktansi internal (ESL) yang relatif tinggi. Kedua, jarak fisiknya terhadap terminal modul IGBT sering berjarak belasan hingga puluhan sentimeter lewat busbar atau kabel. Karena dua hal tersebut, kapasitor elektrolit utama terlambat merespons lonjakan nanodetik di kaki modul.

Untuk sistem pengisian awal bank elektrolit agar tidak meledakkan kontaktor saat dinyalakan, panel tetap memerlukan rangkaian pembatas yang dijelaskan pada artikel [resistor pre-charge pengisian kapasitor DC link](/blog/resistor-pre-charge-pengisian-kapasitor-dc-link/).

## Cara Kerja Kapasitor Snubber Film di Terminal Modul

Untuk menutup celah respons frekuensi tinggi itu, perancang inverter memasang kapasitor film polipropilena (MKP) langsung melintasi terminal DC positif dan negatif tepat di atas atau sedekat mungkin dengan baut modul IGBT. Karakteristik dielektrik polipropilena, seperti yang diterapkan pada keluarga kapasitor film [B32355C](/part/b32355c/) maupun tipe film bertegangan kerja 630 V seperti [B32362-C3107-J030](/part/b32362-c3107-j030/), memberi nilai ESR dan ESL yang sangat rendah serta kemampuan menahan arus pulsa cepat berulang tanpa cepat panas.

Saat IGBT melakukan turn-off dan energi induktif busbar berusaha mendorong tegangan terminal naik mendadak, kapasitor snubber film bertindak sebagai jalur pintas berimpedansi rendah di dekat modul. Energi transien segera diserap oleh kapasitor snubber sehingga puncak VCE tertahan di bawah batas aman VCES modul. Selain menurunkan tegangan puncak, peredaman ini ikut mengurangi osilasi frekuensi tinggi (ringing) yang sering mengganggu sinyal kontrol dan sensor di sekitar kabinet.

## Perbedaan Kapasitor Bulk DC Link dan Kapasitor Snubber

Meskipun sama-sama terhubung di rel DC inverter, kapasitor bulk elektrolit dan kapasitor snubber film menjalankan fungsi yang saling melengkapi dan tidak bisa saling menggantikan.

| Aspek Teknis | Kapasitor Bulk DC Link (Elektrolit) | Kapasitor Snubber Decoupling (Film MKP) |
|---|---|---|
| Fungsi Utama | Menyimpan energi dan meratakan riak tegangan penyearah | Meredam lonjakan tegangan VCE dan osilasi frekuensi tinggi saat turn-off |
| Rentang Kapasitansi Umum | Ratusan hingga ribuan mikrofarad | Pecahan mikrofarad hingga puluhan mikrofarad |
| Impedansi di Frekuensi Tinggi | Tinggi karena ESR dan ESL gulungan elektrolit | Sangat rendah karena konstruksi film metalisasi |
| Lokasi Pemasangan | Di area bank kapasitor dekat modul penyearah | Langsung di atas terminal C1 dan E2 pada masing-masing modul IGBT |
| Contoh Teknologi di Katalog | B43584A4608M000 (6000 uF), B43564-A0228-M (2200 uF) | Keluarga kapasitor film Epcos seperti B32362-C3107-J030 |

## Kesalahan Pemasangan dan Tanda Snubber Mulai Rusak

Kesalahan paling sering saat rekondisi panel adalah melepas kapasitor snubber yang kaki solder atau bautnya patah lalu membiarkan inverter berjalan hanya mengandalkan bank elektrolit utama. Kesalahan kedua adalah mengganti kapasitor film khusus snubber dv/dt tinggi dengan kapasitor poliester biasa atau memasangnya memakai kabel sambungan panjang yang justru menambah induktansi jalur.

Tanda fisik kapasitor snubber yang mulai melemah antara lain bodi plastik menggembung, muncul retakan di sisi resin epoksi, bekas terbakar di sekitar kaki terminal, atau nilai kapasitansi yang turun drastis akibat efek self-healing berulang. Bila modul IGBT di panel yang sama berulang kali pecah tepat saat pengereman motor atau perubahan beban mendadak, pemeriksaan snubber dan kondisi busbar wajib masuk prioritas utama sebelum memasang modul baru, seperti dibahas pada [penyebab modul IGBT inverter meledak](/blog/penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian/).

## Langkah Inspeksi Saat Mengganti Modul IGBT

Setiap kali mengganti modul IGBT yang rusak di bengkel maupun di lokasi pabrik, biasakan melakukan empat langkah pengecekan terkait jalur DC link dan snubber berikut:

1. Lepas kapasitor snubber dari terminal modul dan ukur kapasitansinya memakai LCR meter atau multimeter yang memiliki fitur ukur kapasitansi, lalu bandingkan dengan nilai yang tercetak di bodi.
2. Pastikan rating tegangan DC kapasitor snubber memiliki margin di atas tegangan puncak DC link dan lonjakan kerja panel, sesuai aturan pemilihan di artikel [cara memilih kapasitor yang tepat](/blog/bagaimana-cara-memilih-kapasitor-yang-tepat-untuk-proyek-anda/).
3. Periksa pelat laminasi busbar DC positif dan negatif; pastikan tidak ada isolator retak, korosi di bidang kontak tembaga, atau baut kendur yang memperbesar induktansi dan resistansi jalur.
4. Pasang kapasitor snubber sedekat mungkin dengan terminal modul tanpa kabel tambahan yang melingkar atau menjuntai panjang.

Apabila perusahaan Anda di Batam maupun wilayah industri lain di Indonesia membutuhkan pasokan kapasitor DC link Epcos, kapasitor film, maupun modul IGBT pengganti yang sulit dicari, hubungi CV. Alfa Elektrindo melalui WhatsApp di 0812-682-6672 atau email mail@elektrindo.co.id.

## Pertanyaan yang Sering Diajukan Seputar Kapasitor Snubber IGBT

### Apakah semua modul IGBT butuh kapasitor snubber tambahan di terminalnya

Hampir semua modul half-bridge daya menengah ke atas (seperti seri FF dan SKM) memerlukan kapasitor snubber film yang terpasang dekat terminal modul, kecuali jika desain laminated busbar inverter sudah menempatkan kapasitor film DC link sangat rapat dengan modul sesuai batas induktansi yang diizinkan di datasheet.

### Bagaimana mengetahui nilai kapasitansi snubber yang hilang tanpa skema panel

Nilai kapasitor snubber mengikuti induktansi parasitik busbar dan batas arus switching modul, umumnya di kisaran 0,1 uF sampai beberapa mikrofarad dengan rating tegangan DC 1000 V hingga 1200 V untuk bus DC 560 V. Cara paling aman adalah mencocokkan nilai komponen pada lengan fasa lain yang masih utuh atau merujuk application note modul terkait.

### Apakah kapasitor keramik biasa bisa dipakai menggantikan kapasitor film di bus DC IGBT

Tidak disarankan untuk modul berarus besar karena kapasitor keramik berkapasitas mikrofarad terbatas tegangan kerja dan rentan retak akibat getaran mekanis serta ekspansi termal busbar tembaga. Gunakan kapasitor film polipropilena (MKP) yang memang dirating untuk arus pulsa dan dv/dt tinggi.

### Apakah kapasitor snubber yang rusak bisa membuat modul IGBT langsung meledak saat start

Jika kapasitor snubber short circuit secara internal, ia akan memicu ledakan saat DC bus diisi tegangan. Jika kapasitor snubber putus atau kehilangan kapasitansi, modul mungkin masih bisa start tanpa beban, tetapi akan jebol ketika arus beban naik dan memicu lonjakan VCE saat switching.
