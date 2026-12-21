---
title: "Beda Prefix IGBT Infineon"
slug: "beda-modul-igbt-infineon-ff-fs-fp-fz"
long_title: "Beda Modul IGBT Infineon FF FS FP dan FZ di Inverter"
date: "2026-12-21"
kategori: "Blog"
fifu_image_url: "/img/beda-modul-igbt-infineon-ff-fs-fp-fz.webp"
meta_description: "Perbedaan topologi modul IGBT Infineon FF, FS, FP, dan FZ untuk inverter serta panduan memilih paket yang tepat agar tidak salah pesan."
img_prompt: "Photorealistic workshop photograph of an Indonesian electrical engineer comparing four Infineon IGBT power modules of different housing sizes side by side on an anti-static workbench beside an open industrial inverter cabinet, digital caliper and datasheet notebook nearby, warm industrial lighting, no text, no logos."
pendahuluan: "Dua modul IGBT Infineon dengan rating 1200 V dan arus yang berdekatan bisa memiliki fungsi rangkaian internal yang sama sekali berbeda. Kesalahan membaca dua huruf pertama di depan kode part sering membuat modul yang datang tidak bisa dipasang ke busbar maupun papan driver."
draft: false
---

Saat inverter motor di pabrik berhenti mendadak, bagian maintenance dan purchasing sering hanya mencatat angka arus serta tegangannya, lalu memesan modul yang terlihat mirip. Di katalog [Infineon](/ma/infineon/), dua huruf awal seperti FF, FS, FP, dan FZ menentukan berapa banyak saklar IGBT di dalam casing serta bagaimana jalur busbar disusun. Mengetahui arti keempat prefix tersebut mencegah keterlambatan perbaikan dan biaya kirim ulang komponen.

## Kenapa Angka Arus Sama Belum Tentu Cocok

Label arus 300 A atau 1200 V hanya menggambarkan kemampuan batas satu lengan saklar atau keseluruhan modul, bukan bentuk rangkaian internalnya. Modul 150 A berawalan FF memiliki susunan internal berbeda jauh dibanding modul 50 A berawalan FP atau 225 A berawalan FS. Perbedaan topologi ini langsung menentukan jumlah terminal DC, output fasa, serta jumlah saluran gate driver di PCB kontrol.

Masalah di lapangan biasanya baru ketahuan saat teknisi membuka kemasan dan melihat jumlah kaki atau posisi baut tembaga tidak cocok dengan heatsink lama. Busbar aluminium yang sudah dibentuk pabrik tidak bisa ditekuk paksa untuk menyesuaikan terminal yang salah. Bahkan jika dipaksakan memakai kabel jumper, induktansi jalur naik dan memicu lonjakan tegangan saat switching.

## Arti Prefix FF Dual Half Bridge untuk Daya Menengah Tinggi

Prefix FF pada [IGBT Modules](/ca/igbt-modules/) menandakan konfigurasi dual atau satu lengan half-bridge penuh (sisi atas dan sisi bawah untuk satu fasa). Untuk membentuk inverter tiga fasa, panel memakai tiga buah modul FF yang dipasang berjajar di atas heatsink dengan busbar DC positif dan negatif bersama. Susunan ini memudahkan perawatan karena teknisi hanya perlu mengganti satu fasa yang rusak tanpa membuang dua fasa lain yang masih sehat.

Di katalog Alfa Elektrindo, varian FF tersedia mulai arus ratusan ampere sampai hampir seribu ampere dengan beragam kemasan. Contohnya [FF150R12KS4](/part/ff150r12ks4/) (1200 V, 150 A, bodi 89 x 38 mm), [FF200R12KT4](/part/ff200r12kt4/) (1200 V), serta pasangan 62 mm populer [FF300R12KT3](/part/ff300r12kt3/) dan [FF300R12KT4](/part/ff300r12kt4/) (1200 V, 300 A, dimensi 61,4 x 106,4 mm). Untuk kapasitas arus lebih besar tersedia [FF450R12KE4](/part/ff450r12ke4/) dalam paket EconoDUAL dan [FF900R12IP4](/part/ff900r12ip4/) untuk kelas 900 A.

## Arti Prefix FS Sixpack Tiga Fasa dalam Satu Housing

Prefix FS menandakan konfigurasi sixpack, yaitu enam saklar IGBT lengkap dengan dioda freewheeling untuk tiga lengan fasa (U, V, W) di dalam satu modul tunggal. Berbeda dari FF yang hanya menangani satu fasa per buah, satu modul FS sudah membentuk tahap keluaran inverter tiga fasa utuh tanpa bagian penyearah input. Desain ini membuat tata letak panel drive menengah lebih ringkas karena busbar tiga fasa langsung terhubung ke satu bodi.

Varian yang umum ditemui pada inverter industri antara lain [FS225R12KE3](/part/fs225r12ke3/) (1200 V, 225 A), [FS300R12KE3](/part/fs300r12ke3/) (1200 V, 300 A), dan [FS450R12KE3-S1](/part/fs450r12ke3-s1/) (1200 V, 450 A dengan pin solder dan isolator keramik AlN). Modul FS membutuhkan papan gate driver enam saluran sekaligus, sehingga saat satu lengan rusak, seluruh modul harus diganti. Untuk mengulas penyebab kerusakan pada inverter yang memakai modul FF dan FS, baca pembahasan mengenai [penyebab modul IGBT inverter meledak](/blog/penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian/).

## Arti Prefix FP Modul PIM Terpadu Rectifier hingga Inverter

Prefix FP berarti Power Integrated Module (PIM) dengan susunan CIB (Converter, Inverter, Brake). Dalam satu baseplate sudah terintegrasi penyearah jembatan tiga fasa untuk input AC, satu saklar brake chopper untuk resistor pengereman, enam saklar inverter, dan sensor suhu NTC. Modul jenis ini banyak dipakai pada variable frequency drive kompak berdaya kecil hingga menengah karena seluruh tahapan daya menyatu.

Pemilihan seri FP menuntut ketelitian pada tipe housing karena pinout PCB sangat rapat. Di katalog tersedia pilihan arus kecil sampai menengah seperti [FP10R12W1T4](/part/fp10r12w1t4/) (10 A), [FP15R12W2T4](/part/fp15r12w2t4/) (15 A), dan [FP25R12W2T4P](/part/fp25r12w2t4p/) (25 A) dalam paket EasyPIM 2B, serta [FP50R12W2T7](/part/fp50r12w2t7/) (50 A) atau [FP50R12KT4G](/part/fp50r12kt4g/) dan [FP75R12KT4-B15](/part/fp75r12kt4-b15/) di keluarga EconoPIM. Rincian perbedaan paket dan dimensi antarvarian dibahas tuntas pada [panduan modul PIM Infineon FP Series](/blog/panduan-memilih-modul-pim-infineon-fp-series/).

## Arti Prefix FZ Single Switch untuk Arus Sangat Besar

Prefix FZ merujuk pada konfigurasi single switch atau satu saklar IGBT berarus besar (biasanya dilengkapi dioda anti-paralel) di dalam satu housing. Karena satu modul hanya bertindak sebagai saklar tunggal, membangun satu lengan half-bridge membutuhkan dua modul FZ yang disusun seri antara rel positif dan negatif, atau enam modul untuk inverter tiga fasa penuh. Arsitektur ini dipakai ketika beban motor atau konverter melampaui batas panas paket half-bridge standar.

Memisahkan saklar sisi atas dan bawah ke dua housing tersendiri memberi luas baseplate jauh lebih besar untuk pembuangan panas ke heatsink atau pendingin cair. Contoh di katalog adalah [FZ600R12KE3](/part/fz600r12ke3/) (1200 V, 600 A, isolasi tegangan 6000 V AC) dan [FZ2400R12HP4](/part/fz2400r12hp4/) untuk kelas arus ekstrem 2400 A. Pada kelas daya setinggi ini, kebersihan permukaan kontak dan tekanan baut sangat menentukan umur modul sebagaimana diuraikan dalam panduan [torsi baut dan pasta thermal modul IGBT](/blog/torsi-baut-dan-pasta-thermal-modul-igbt/).

## Perbandingan Prefix Infineon dan Contoh Part Katalog

Tabel berikut merangkum perbedaan struktur internal, jumlah modul yang dipakai dalam satu inverter tiga fasa, serta contoh part yang tersedia untuk acuan tim teknis dan purchasing.

| Prefix | Topologi Internal | Jumlah Modul per Inverter Tiga Fasa | Rentang Umum dan Kemasan | Contoh Part di Katalog |
|---|---|---|---|---|
| FF | Dual half-bridge (2 saklar per modul) | 3 modul (1 modul per fasa) | 150 A sampai 900 A, 62 mm / EconoDUAL | FF200R12KT4, FF300R12KT4, FF450R12KE4 |
| FS | Sixpack inverter (6 saklar per modul) | 1 modul | 30 A sampai 450 A, EasyPACK / EconoPACK | FS225R12KE3, FS300R12KE3, FS450R12KE3-S1 |
| FP | PIM (penyearah + brake chopper + 6 saklar) | 1 modul (seluruh tahap daya) | 10 A sampai 75 A, EasyPIM / EconoPIM | FP15R12W2T4, FP25R12W2T4P, FP50R12KT4G |
| FZ | Single switch (1 saklar per modul) | 6 modul (2 modul per fasa) | 600 A sampai 2400 A, IHM / module besar | FZ600R12KE3, FZ2400R12HP4 |

## Langkah Mencocokkan Modul Sebelum Mengirim Order

Sebelum mengajukan pemesanan ke supplier, ada empat pemeriksaan singkat yang wajib dilakukan pada modul lama di panel agar tidak terjadi salah kirim. Pertama, baca lengkap seluruh karakter di label atas modul termasuk akhiran setelah angka tegangan, karena satu huruf tambahan sering menunjukkan jenis pin press-fit atau lubang baut berbeda.

Kedua, cocokkan jumlah pin sinyal pada sisi kontrol dan ukur jarak antar lubang baut mounting memakai jangka sorong. Ketiga, pastikan driver gerbang dan sirkuit proteksi ikut dicek memakai osiloskop atau panduan [cara menguji modul IGBT dengan multimeter](/blog/cara-menguji-modul-igbt-dengan-multimeter/) sebelum modul baru dialiri tegangan DC bus. Keempat, siapkan foto label part asli untuk memastikan padanan teknis saat part lama sudah masuk status obsolete.

Jika tim Anda di Batam maupun luar Kepulauan Riau membutuhkan verifikasi kode prefix modul Infineon atau pengganti untuk inverter yang berhenti produksi, kirimkan foto label modul ke WhatsApp CV. Alfa Elektrindo di 0812-682-6672 atau email mail@elektrindo.co.id untuk permintaan penawaran harga dan cek ketersediaan stok.

## Pertanyaan yang Sering Diajukan Seputar Prefix IGBT Infineon

### Apakah modul FF bisa menggantikan modul FS pada inverter yang sama

Tidak bisa secara langsung. Modul FF hanya berisi dua saklar untuk satu fasa, sedangkan FS berisi enam saklar untuk tiga fasa sekaligus dalam satu casing, sehingga tata letak busbar, jumlah konektor gerbang, dan lubang heatsink tidak akan cocok.

### Kenapa kode modul FP tetap butuh penyearah luar kalau arusnya besar

Modul FP memang sudah memuat penyearah jembatan di dalam satu baseplate, tetapi kapasitas pembuangan panas dan jalur tembaga internalnya terbatas untuk inverter daya kecil hingga menengah sekitar 10 A sampai 75 A. Di atas kisaran tersebut, pabrik umumnya memisahkan modul penyearah dan memakai modul FS atau FF agar panas terbagi ke beberapa heatsink.

### Apa arti angka setelah huruf R pada kode modul IGBT Infineon

Angka tepat setelah huruf R menyatakan kelas tegangan maksimum kolektor-emiter (VCES) dalam kelipatan seratus volt. Kode R12 berarti kelas tegangan 1200 V untuk jaringan 380 V sampai 480 V AC, kode R06 berarti 600 V, dan kode R17 berarti 1700 V untuk tegangan industri lebih tinggi.

### Bagaimana cara memastikan pengganti modul Infineon lama yang sudah diskontinu

Catat kode seri lengkap beserta dimensi housing, lalu periksa seri generasi chip penerusnya seperti pergantian dari keluarga KT3 ke KT4 atau varian berakhiran serupa. Tim Alfa Elektrindo membantu mencocokkan datasheet modul lama Anda dengan stok pengganti yang pinout dan kelas isolasinya sesuai.
