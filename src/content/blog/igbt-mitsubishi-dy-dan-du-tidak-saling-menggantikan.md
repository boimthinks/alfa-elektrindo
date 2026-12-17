---
title: "IGBT Mitsubishi DY dan DU"
slug: "igbt-mitsubishi-dy-dan-du-tidak-saling-menggantikan"
long_title: "IGBT Mitsubishi DY dan DU Tidak Saling Menggantikan"
date: "2026-11-25T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/igbt-mitsubishi-dy-dan-du-tidak-saling-menggantikan.webp"
meta_description: "Modul IGBT Mitsubishi CM300DY dan CM100DU sama-sama dual, tapi susunan terminal dan housing berbeda. Salah pasang berarti short atau tidak muat di heatsink."
img_prompt: "Photorealistic close-up photograph of an Indonesian electrical engineer holding a Mitsubishi Electric dual IGBT module above an aluminum heatsink in an inverter panel, a second module resting on the bench showing different terminal layout, thermal paste and torque wrench visible, warm workshop lighting, no text, no logos."
pendahuluan: "Dua modul Mitsubishi bertuliskan CM dan berangka arus sama sering dianggap setara. Huruf DY dan DU menunjukkan susunan terminal internal yang berbeda, dan housing yang tidak cocok tidak bisa dipaksa masuk ke heatsink lama."
draft: false
---

Pada daftar permintaan pengganti modul IGBT, pertanyaan yang paling sering muncul berbunyi kira-kira begini: "CM300DY-24T yang lama tidak ada, boleh pakai seri lain yang 300 A 1200 V?" Jawabannya bergantung pada huruf setelah angka arus, bukan pada angka arusnya.

Mitsubishi Electric memakai huruf untuk menandakan konfigurasi internal dan susunan terminal. Memahami dua di antaranya, DY dan DU, sudah cukup untuk menghindari sebagian besar kesalahan pembelian.

## Arti huruf setelah angka arus

Pola kode modul CM adalah angka, lalu dua huruf, lalu angka tegangan, lalu akhiran generasi. Pada CM300DY-24T: 300 adalah arus kolektor kontinu 300 A, 24 adalah kelas tegangan 1200 V, dan huruf DY menunjukkan konfigurasi dual dengan terminal gerbang dan emitor terpisah untuk setiap saklar.

DU juga dual, tetapi susunan terminalnya berbeda. Pada beberapa modul DU, salah satu terminal emitor atau kolektor disatukan ke baseplate atau titik bersama, sehingga pemasangan pada busbar tidak simetris. Perbedaan ini terlihat dari jumlah tab dan letak pin gerbang.

Karena itu DY dan DU tidak bisa ditukar hanya karena rating arusnya sama. Fungsinya sama-sama dual half bridge, tetapi cara memasangnya ke busbar dan kabel gate berbeda.

## Housing yang tidak bisa dikompromikan

Hal kedua yang sama pentingnya adalah housing. Dua modul dengan rating 300 A dan 1200 V bisa berukuran berbeda beberapa milimeter. Lubang baut ke heatsink, jarak antar terminal daya, dan posisi pin gerbang ditentukan oleh paket.

Ini terlihat di katalog. CM100DY-24T tercatat dengan dimensi sekitar 94 x 34 x 30 mm dan berat sekitar 0,27 kg. CM400DY-24NF punya daya disipasi 1,47 kW, sedangkan CM300DY-24T 3,26 kW. Perbedaan disipasi daya menunjukkan luas permukaan kontak ke heatsink juga berbeda.

Kalau modul pengganti lebih kecil dari modul lama, tidak ada masalah mekanis, tetapi jalur panasnya berubah. Permukaan heatsink yang tidak tertutup modul baru akan menurunkan kemampuan buang panas. Modul pengganti yang lebih besar dari modul lama biasanya tidak akan masuk ke ruang yang sama.

## Angka tegangan menentukan bus DC

Angka dua digit setelah huruf adalah kelas tegangan modul dalam kelipatan 50 V. Pada CM100DU-12F, angka 12 berarti 600 V. Pada CM300DY-24T dan CM400DY-24NF, angka 24 berarti 1200 V.

Kelas tegangan tidak boleh diturunkan saat mengganti modul. Inverter dengan bus DC 540 sampai 600 V memerlukan modul kelas 1200 V karena lonjakan tegangan saat switching bisa melampaui bus DC. Modul 600 V mungkin bertahan saat start, tetapi akan gagal setelah beberapa siklus switching.

Garis besarnya begini. Untuk masukan 3 fasa 400 V AC, tegangan bus DC hasil penyearahan sekitar 540 V, dan lonjakan switching bisa mencapai 750 sampai 800 V. Kelas 1200 V memberi cadangan yang memadai, sedangkan kelas 600 V tidak.

## Membaca angka arus pada suhu yang benar

CM300DY-24T tercatat sebagai arus kolektor kontinu 300 A pada 25 derajat Celsius. Data CM400DY-24NF juga mencantumkan arus kolektor kontinu 400 A pada suhu 25 derajat Celsius. Angka 25 derajat itu suhu casing, bukan suhu ruangan pabrik.

Karena itu pemilihan modul berdasarkan angka arus nominal saja sering terlalu optimistis. Inverter yang beroperasi pada casing 80 atau 90 derajat Celsius memerlukan derating. Dua modul dengan arus berbeda bisa sama-sama lolos uji di meja, tetapi hanya satu yang bertahan di panel yang panas.

Data tegangan jenuh juga berguna untuk membandingkan. CM300DY-24T mencatat VCE sat 1,7 V, sedangkan CM400DY-24NF 1,8 V. Angka lebih kecil berarti rugi daya lebih rendah pada arus yang sama.

## Tabel pembanding modul CM yang tersedia

| Part | Kelas tegangan | Arus kontinu | Konfigurasi | Catatan |
|---|---|---|---|---|
| [CM100DU-12F](/part/cm100du-12f/) | 600 V | 100 A | Dual, tipe DU | Trench, VCE sat 2,2 V pada 100 A |
| [CM100DY-24T](/part/cm100dy-24t/) | 1200 V | 100 A | Dual, tipe DY | Dimensi sekitar 94 x 34 x 30 mm |
| [CM300DY-24T](/part/cm300dy-24t/) | 1200 V | 300 A | Dual, tipe DY | Pd 3,26 kW, tegangan jenuh 1,7 V |
| [CM400DY-24NF](/part/cm400dy-24nf/) | 1200 V | 400 A | Dual, tipe DY | Pd 1,47 kW, tegangan jenuh 1,8 V |
| [CM600E3U-12NF](/part/cm600e3u-12nf/) | 600 V | 600 A | IGBT dengan dioda freewheeling | Housing non-isolated |
| [CM1000DX-24T](/part/cm1000dx-24t/) | 1200 V | 1000 A | Dual tipe DX | Pd 5,355 kW, tegangan jenuh 1,55 V |

Kode huruf lain seperti DX menunjukkan konfigurasi yang lebih kompleks daripada dual sederhana. Modul DX dengan arus 1000 A tidak bisa digantikan oleh dua modul DY yang dipasang paralel tanpa perubahan desain busbar dan driver.

## Geser tegangan dan proteksi yang perlu diperiksa

Setelah modul pengganti dengan housing dan kelas tegangan yang cocok ditemukan, tiga hal masih perlu diperiksa sebelum dipasang.

Pertama, gambar susunan terminal. DY dan DU memposisikan tab kolektor dan emitor berbeda. Kabel atau busbar yang salah arah akan membuat hubung singkat langsung saat catu dinyalakan.

Kedua, posisi pin gerbang dan emitor untuk driver. Pin yang tertukar antara gerbang dan emitor bisa merusak driver, bukan hanya membuat modul tidak bekerja.

Ketiga, ada atau tidaknya NTC. Sebagian modul CM tidak membawa NTC di dalam kemasan, sehingga proteksi suhu harus mengandalkan sensor eksternal. Mengganti modul yang punya NTC dengan modul tanpa NTC akan mematikan jalur proteksi overheat.

Panduan memilih antara dua arsitektur modul Mitsubishi, modul CM dan modul PM yang sudah membawa driver, ada di artikel [modul IPM Mitsubishi CM dan PM](/blog/modul-igbt-ipm-mitsubishi-cm-dan-pm/).

Kalau DY tidak tersedia dan harus memakai modul merek lain dengan rating sama, pemeriksaan tambahan lebih ketat lagi. Tegangan kritis gerbang, misalnya VGE maksimum plus minus 20 V pada seri CM, bisa berbeda antarprodusen. Kapasitansi input juga memengaruhi bentuk pulsa gerbang. Driver lama mungkin dirancang untuk kapasitansi tertentu, dan modul pengganti dengan kapasitansi lebih besar akan membuat bentuk pulsa melambat.

Untuk perbaikan cepat, modul dengan housing dan susunan terminal identik adalah pilihan paling aman. Jika terpaksa memakai modul seri lain, driver dan perlindungan desaturasi harus diperiksa ulang.

## Penutup

Modul IGBT Mitsubishi yang benar adalah modul yang cocok dalam tiga hal sekaligus: kelas tegangan, susunan terminal dan housing, serta arus yang dilengkapi derating suhu kerja.

Daftar lengkap modul dalam katalog ada di halaman brand [Mitsubishi Electric](/ma/mitsubishi-electric/) dan halaman [IGBT Modules](/ca/igbt-modules/). Untuk permintaan pengganti, kirim foto label modul lama beserta susunan terminalnya ke WhatsApp [0812-682-6672](https://wa.me/628126826672) atau email mail@elektrindo.co.id. Kami bantu cek padanannya, lalu kirim dari Batam ke lokasi Anda.
