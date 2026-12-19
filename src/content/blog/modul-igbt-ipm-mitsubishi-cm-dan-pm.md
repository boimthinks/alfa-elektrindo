---
title: "Modul Mitsubishi CM dan PM"
slug: "modul-igbt-ipm-mitsubishi-cm-dan-pm"
long_title: "Modul IPM Mitsubishi CM dan PM untuk Drive Motor Industri"
date: "2026-12-04"
kategori: "Blog"
fifu_image_url: "/img/modul-igbt-ipm-mitsubishi-cm-dan-pm.webp"
meta_description: "Perbedaan modul IGBT Mitsubishi CM dan IPM Intellimod PM untuk drive motor industri, lengkap dengan cara membaca kode seri, proteksi, dan daftar part."
img_prompt: "Photorealistic workshop photograph of an Indonesian electrical engineer examining a Mitsubishi Electric IGBT power module and Intellimod IPM module side by side on an anti-static mat, industrial inverter cabinet in soft background focus, natural lighting, no text, no logos."
pendahuluan: "Modul Mitsubishi seri CM dan PM sering disamakan karena sama-sama dipakai pada drive motor dan mesin industri. Padahal keduanya berbeda arsitektur, karena seri CM adalah modul IGBT polos sedangkan seri PM sudah membawa rangkaian driver dan proteksi di dalam kemasan. Memahami beda keduanya menghindarkan teknisi dari kesalahan belanja komponen."
draft: false
---

Teknisi yang membongkar inverter rusak sering langsung mencari pengganti berdasarkan merk Mitsubishi dan angka arus pada label. Masalah muncul ketika barang yang dibutuhkan ternyata seri PM, tetapi yang dipesan malah seri CM karena terlihat lebih murah. Kedua seri ini sama sekali tidak saling menggantikan.

Seri CM adalah modul daya murni tanpa rangkaian pengendali di dalamnya, sedangkan seri PM adalah Intelligent Power Module yang dikenal dengan nama Intellimod. Pada seri PM, chip IGBT, driver gerbang, sensor suhu, dan sirkuit proteksi berada di dalam satu paket. Perbedaan desain itu mengubah cara pemasangan, pengujian, dan penggantiannya di panel.

## Beda Arsitektur Seri CM dan Seri PM

Modul Mitsubishi CM hanya berisi saklar semikonduktor daya dan dioda freewheeling. Pengendalian gerbang sepenuhnya ditangani oleh papan driver terpisah di luar modul. Konfigurasi yang umum dipakai antara lain dual half bridge (DY dan DU) serta sixpack atau konfigurasi khusus pada seri DX.

Sebaliknya, seri PM membawa rangkaian driver terintegrasi. Papan kontrol utama cukup mengirim sinyal logika dan catu daya kontrol, lalu sirkuit di dalam modul PM mengurus penggerak gerbang dan proteksi dasar seperti overcurrent, under-voltage, dan overheat. Pin sinyal keluarannya berbentuk header kecil, bukan sekadar dua atau tiga pasang tab gerbang seperti pada CM.

Karena struktur internalnya berbeda, modul PM tidak bisa dipasang pada rangkaian yang dirancang untuk modul CM. Begitu pula sebaliknya, papan kontrol untuk PM tidak memiliki rangkaian driver daya yang cukup untuk memicu modul CM secara langsung.

## Cara Membaca Kode Modul Mitsubishi CM

Kode modul CM memberi petunjuk soal arus, konfigurasi, tegangan, dan generasi chip. Mengerti pola ini membantu mempercepat pencarian part ketika label lama tergores atau buram.

Pada contoh CM400DY-24NF, angka 400 menunjukkan arus kolektor kontinu 400 A, huruf DY menunjukkan konfigurasi dual half bridge, angka 24 berarti kelas tegangan 1200 V (24 x 50 V), dan akhiran NF menandai generasi chip. Pola yang sama dipakai pada CM300DY-24T, CM600DU-24NF, dan CM1000DX-24T yang memakai angka 1000 untuk kelas arus 1 kA.

Untuk kelas tegangan 600 V, angka di belakang tanda hubung berubah menjadi 12. Contohnya terlihat pada CM100DU-12F dan CM600E3U-12NF yang bekerja pada tegangan kolektor-emitor 600 V. Kesalahan membaca 12 dan 24 cukup berisiko karena modul 600 V tidak tahan dipakai pada bus DC untuk inverter 3 fasa 400 V AC.

## Karakteristik Modul Intellimod Seri PM

Modul PM dirancang untuk mesin yang menuntut ukuran ringkas dan waktu respon proteksi cepat. Di katalog Alfa Elektrindo tersedia beberapa varian seperti PM75CG1B120, PM100RSA060, dan PM200CG1C065.

Kode pada seri PM juga memakai pola yang mudah dibaca. Angka setelah PM adalah kapasitas arus kontinu dalam ampere, huruf setelahnya menunjukkan konfigurasi internal dan generasi paket, lalu tiga digit terakhir menunjukkan tegangan dalam kelipatan 10 V atau langsung nilai kelas tegangannya. Pada PM75CG1B120, arus kontinyunya 75 A dengan tegangan maksimum 1200 V. Pada PM200CG1C065, kapasitas arusnya 200 A pada kelas tegangan 650 V dengan tegangan jenuh sekitar 1,25 V dan disipasi daya 735 W.

Sementara itu, PM100RSA060 membawa 100 A di kelas 600 V dalam format paket Intellimod dengan saluran alarm terintegrasi. Jika terjadi gangguan arus lebih atau suhu berlebih di dalam modul, sinyal fault langsung dikirim ke mikrokontroler atau PLC drive sehingga PWM bisa diputus sebelum modul meledak.

## Part Mitsubishi CM dan PM di Katalog

Daftar berikut merangkum sebagian modul CM dan PM dari arsip [Mitsubishi Electric](/ma/mitsubishi-electric/) dan [IGBT Modules](/ca/igbt-modules/) yang sering dipakai pada perbaikan drive dan servo amplifier.

| Part | Keluarga | Tegangan | Arus | Catatan |
| --- | --- | --- | --- | --- |
| [CM100DU-12F](/part/cm100du-12f/) | CM Dual | 600 V | 100 A | Untuk bus DC rendah |
| [CM300DY-24T](/part/cm300dy-24t/) | CM Dual | 1200 V | 300 A | Drive motor menengah |
| [CM400DY-24NF](/part/cm400dy-24nf/) | CM Dual | 1200 V | 400 A | VCE(sat) 1,8 V, Pd 1,47 kW |
| [CM600DU-24NF](/part/cm600du-24nf/) | CM Dual | 1200 V | 600 A | Kapasitas arus tinggi |
| [CM1000DX-24T](/part/cm1000dx-24t/) | CM Dual | 1200 V | 1000 A | Pd 5,355 kW, VCE(sat) 1,55 V |
| [CM600E3U-12NF](/part/cm600e3u-12nf/) | CM Single/Chopper | 600 V | 600 A | Non-isolated, cek konfigurasi |
| [CM150MXUD-24T1](/part/cm150mxud-24t1/) | CM Sixpack/PIM | 1200 V | 150 A | Modul daya terpadu |
| [PM75CG1B120](/part/pm75cg1b120/) | PM Intellimod | 1200 V | 75 A | IPM terintegrasi, Pd 480 W |
| [PM100RSA060](/part/pm100rsa060/) | PM Intellimod | 600 V | 100 A | IPM inverter + alarm |
| [PM200CG1C065](/part/pm200cg1c065/) | PM Intellimod | 650 V | 200 A | IPM VCE(sat) 1,25 V |

## Hal yang Wajib Diperiksa Sebelum Mengganti CM atau PM

Pada modul CM, kegagalan paling sering merembet ke papan driver. Sebelum memasang modul baru, periksa resistor gerbang, dioda zener pelindung, dan tegangan keluaran catu daya driver. Tanpa pengecekan ini, driver yang rusak akan langsung menghancurkan modul CM baru saat pertama kali dinyalakan.

Pada modul PM, perhatian utama justru ada di catu daya kontrol 15 V DC dan kondisi optocoupler sinyal masuk. Catu daya kontrol yang turun di bawah batas under-voltage akan memicu sinyal fault terus-menerus, sehingga teknisi sering mengira modul PM barunya cacat padahal catu daya kontrolnya yang bermasalah.

Pengujian multimeter pada seri PM juga berbeda dengan seri CM. Pada seri CM, kaki gate dan emitter bisa dicek langsung untuk memastikan tidak ada short internal. Pada seri PM, jalur gate tersembunyi di balik IC driver di dalam resin, sehingga pengecekan dioda eksternal hanya bisa dilakukan pada terminal daya P, N, U, V, W sesuai topologi paketnya.

## Memilih Pengganti Saat Seri Lama Sulit Dicari

Untuk unit yang sudah memasuki masa akhir produksi seperti generasi NF lama atau paket tertentu, opsi pertama adalah mencari stok identik dengan akhiran sama. Bila kode identik kosong, peningkatan dari generasi NF ke generasi T (misalnya dari seri 24NF ke 24T yang setara) kadang memungkinkan jika ukuran fisik, jarak baut, dan karakteristik gate masih masuk toleransi driver.

Namun penggantian lintas generasi tetap membutuhkan pemeriksaan datasheet dua arah. Periksa nilai VCE(sat), total gate charge, serta ketahanan termal Rth(j-c). Jangan memaksakan substitusi tanpa membandingkan dimensi lubang baut dan posisi terminal busbar.

Tim Alfa Elektrindo membantu pencocokan kode modul Mitsubishi CM dan PM berdasarkan foto label maupun part number mesin. Hubungi WhatsApp 0812-682-6672 untuk pengecekan stok komponen di Batam serta pengiriman ke wilayah Kepulauan Riau dan sekitarnya.

## Pertanyaan yang sering muncul

### Apa beda seri CM dan PM Mitsubishi?

Seri CM adalah modul IGBT polos tanpa rangkaian pengendali di dalamnya, sehingga butuh papan driver terpisah. Seri PM adalah Intelligent Power Module atau Intellimod yang sudah membawa driver gerbang, sensor suhu, dan proteksi overcurrent, undervoltage, serta overheat dalam satu kemasan.

### Bagaimana cara membaca kode CM400DY-24NF?

Angka 400 berarti arus kolektor kontinu 400 A, DY menandakan konfigurasi dual half bridge, angka 24 berarti kelas 1200 V (24 x 50 V), dan NF menandai generasi chip. Untuk kelas 600 V, angka setelah tanda hubung berubah menjadi 12, misalnya CM100DU-12F.

### Apa yang harus diperiksa saat modul CM gagal?

Kegagalan modul CM sering merembet ke papan driver. Periksa resistor gerbang, dioda zener pelindung, dan tegangan keluaran catu daya driver sebelum memasang modul baru. Tanpa pengecekan ini, driver yang rusak bisa langsung menghancurkan modul baru saat pertama dinyalakan.

### Kenapa modul PM terus mengeluarkan sinyal fault?

Periksa catu daya kontrol 15 V DC dan kondisi optocoupler sinyal masuk. Catu daya kontrol yang turun di bawah batas undervoltage akan memicu fault terus-menerus sehingga modul baru terlihat cacat padahal sumber masalahnya di catu daya.

### Apakah modul generasi NF bisa diganti generasi T?

Kadang bisa, misalnya dari seri 24NF ke 24T yang setara, asalkan ukuran fisik, jarak baut, dan karakteristik gate masih masuk toleransi driver. Tetap bandingkan VCE(sat), total gate charge, dan resistansi termal dari datasheet kedua modul sebelum mengganti.
