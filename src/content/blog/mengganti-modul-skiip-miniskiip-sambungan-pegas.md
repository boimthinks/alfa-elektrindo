---
title: "Ganti Modul MiniSKiiP"
slug: "mengganti-modul-skiip-miniskiip-sambungan-pegas"
long_title: "Mengganti Modul MiniSKiiP dengan Sambungan Spring Contact"
date: "2026-12-06"
kategori: "Blog"
fifu_image_url: "/img/mengganti-modul-skiip-miniskiip-sambungan-pegas.webp"
meta_description: "Cara mengganti modul MiniSKiiP dengan sambungan spring contact, dari memilih housing yang tepat sampai memeriksa PCB dan tekanan pegas sebelum dipasang."
img_prompt: "Photorealistic close-up of an Indonesian electronics technician placing a Semikron MiniSKiiP IGBT module with spring contacts onto a green inverter circuit board, small springs visible under the module housing, precision screwdriver and thermal paste nearby, clean industrial workbench, no text, no logos."
pendahuluan: "Modul MiniSKiiP memakai sambungan pegas, bukan terminal sekrup, sehingga penggantiannya menuntut perhatian pada footprint dan tekanan kontak. Salah memilih housing membuat modul tidak duduk rata di PCB. Panduan ini membahas cara membaca kode, memilih varian, dan memasang modul tanpa merusak pad."
draft: false
---

MiniSKiiP adalah modul IGBT sixpack yang dipasang langsung di atas PCB dengan sambungan pegas. Tidak ada busbar sekrup di sisi daya, karena kontak listrik dibentuk oleh pegas yang menekan pad tembaga di papan. Desain ini menghemat ruang dan mempercepat perakitan, tetapi membuat penggantian di lapangan lebih sensitif terhadap dimensi.

Modul yang salah pilih tidak akan langsung terlihat salah. Modul bisa masuk ke lubang baut, tetapi pegas tidak berada tepat di atas pad. Akibatnya kontak panas, busur kecil muncul saat arus mengalir, dan modul gagal dalam waktu singkat. Memahami hubungan antara housing dan footprint adalah kunci pekerjaan ini.

## Apa Itu Modul MiniSKiiP dengan Sambungan Pegas

MiniSKiiP memindahkan seluruh sambungan daya ke sisi bawah modul dalam bentuk pegas press-fit. Saat modul ditekan ke PCB dan baut housing dikencangkan, pegas menekan pad tembaga dengan gaya tertentu. Sambungan ini menghilangkan kebutuhan menyolder terminal daya dan mengurangi risiko kesalahan pemasangan busbar.

Karena tidak memakai sekrup terminal, modul ini cocok untuk drive berukuran kecil sampai menengah yang diproduksi dalam jumlah banyak. Beberapa modul juga membawa NTC untuk pemantauan suhu, sehingga papan kontrol bisa membaca kondisi baseplate secara langsung.

Di katalog tersedia beberapa varian, seperti [SKiiP 13AC12T4V1](/part/skiip-13ac12t4v1/), [SKiiP 23AC12T4V1](/part/skiip-23ac12t4v1/), dan [SKiiP 37AC12T4V1](/part/skiip-37ac12t4v1/). Ketiganya memakai chip IGBT4 dengan dioda CAL4, tetapi belum tentu bisa saling menggantikan di papan yang sama.

## Mengapa Housing Menentukan, Bukan Angka Arus

Dua modul bisa memiliki arus nominal dan kelas tegangan yang identik, tetapi ukuran housing berbeda. SKiiP 13AC12T4V1 dan SKiiP 23AC12T4V1 adalah contoh paling jelas. Keduanya berada di kelas 1200 V dengan arus chip 41 A, arus nominal 25 A, dan arus berulang 75 A. Chip dan karakteristik listriknya sama.

Perbedaannya ada pada housing. SKiiP 13AC12T4V1 memakai MiniSKiiP II 1 berukuran 42 x 40 x 16 mm, sedangkan SKiiP 23AC12T4V1 memakai MiniSKiiP II 2 berukuran 59 x 52 x 16 mm. Housing yang lebih besar memberi area pendinginan lebih luas, tetapi tidak bisa masuk ke lubang baut dan pola pad yang dirancang untuk housing kecil.

Karena itu, pencocokan modul MiniSKiiP selalu dimulai dari kode housing, bukan dari angka ampere. Setelah housing cocok, baru periksa kelas tegangan, konfigurasi, dan keberadaan NTC.

## Membaca Kode SKiiP

Kode SKiiP membawa informasi tentang kelas arus, konfigurasi, kelas tegangan, dan generasi chip. Polanya mirip dengan seri SKM, tetapi bagian housing tidak selalu tertulis di kode utama.

Pada SKiiP 13AC12T4V1, angka 13 menandai kelas arus, AC menunjukkan konfigurasi sixpack dengan rectifier atau brake sesuai varian, 12 berarti kelas 1200 V, dan T4 menandai chip IGBT4. Varian SKiiP 23AC12T4V1 memakai angka 23 untuk kelas arus yang berbeda meski arus chip pada datasheet tampak sama.

Untuk SKiiP 37AC12T4V1, kelas arusnya lebih tinggi dengan arus nominal 75 A pada 1200 V. Modul ini dipakai pada drive yang lebih besar dan biasanya memiliki kebutuhan pendinginan berbeda. Selalu cocokkan kode lengkap, termasuk akhiran versi, sebelum memesan.

| Part | Housing | Ukuran | Kelas tegangan | Arus chip | Arus nominal |
|---|---|---|---|---|---|
| SKiiP 13AC12T4V1 | MiniSKiiP II 1 | 42 x 40 x 16 mm | 1200 V | 41 A | 25 A |
| SKiiP 23AC12T4V1 | MiniSKiiP II 2 | 59 x 52 x 16 mm | 1200 V | 41 A | 25 A |
| SKiiP 37AC12T4V1 | Housing lebih besar, tidak dijelaskan di artikel | Tidak disebutkan | 1200 V | Tidak disebutkan | 75 A |

## Prosedur Melepas dan Memasang Modul

Matikan panel dan tunggu bus DC benar-benar kosong. Modul MiniSKiiP terhubung langsung ke kapasitor DC link melalui PCB, sehingga sisa muatan bisa tetap ada di jalur meski lampu indikator sudah mati. Ukur tegangan pada terminal P dan N sebelum menyentuh papan.

Lepas baut housing dengan urutan menyilang, bukan berputar searah jarum jam. Setelah baut lepas, angkat modul perlahan secara vertikal. Jangan mencongkel dengan obeng, karena pegas bisa bengkok dan merusak pad di bawahnya.

Bersihkan sisa pasta termal di heatsink dan permukaan baseplate modul. Periksa apakah ada bekas terbakar atau goresan pada pad PCB. Pad yang menghitam menandakan sambungan sebelumnya panas, dan masalah ini tidak akan hilang hanya dengan mengganti modul.

Oleskan pasta termal tipis pada baseplate, lalu tempatkan modul tepat di atas pola pad. Pastikan setiap pegas berada di tengah pad, bukan di tepi. Kencangkan baut secara bertahap dengan pola menyilang agar tekanan merata. Gunakan kunci torsi sesuai datasheet, karena tekanan berlebih bisa mematahkan housing plastik.

## Memeriksa PCB dan Pegas Kontak

Sebelum modul baru dipasang, periksa ketinggian pegas. Pegas yang sudah tertekan terlalu lama bisa kehilangan elastisitas, terutama pada modul bekas atau stok lama yang disimpan tanpa kemasan. Pegas yang lemah tidak akan memberi tekanan cukup, sehingga kontak menjadi panas saat beban naik.

Periksa juga kerataan PCB. Papan yang melengkung akibat panas akan membuat sebagian pegas menekan lebih kuat dan sebagian lain longgar. Kalau lengkungan sudah parah, mengganti modul tidak akan menyelesaikan masalah. Papan perlu diperiksa atau diganti.

Bersihkan area pad dengan alkohol isopropil dan sikat halus. Sisa pasta termal yang mengandung logam bisa menempel di pad dan mengganggu kontak. Setelah kering, periksa kembali apakah ada serat kain atau kotoran yang tertinggal di sekitar pegas.

## Kesalahan yang Sering Terjadi

Kesalahan pertama adalah memilih modul berdasarkan arus saja. Modul dengan arus lebih besar terlihat sebagai peningkatan, padahal housing-nya tidak cocok dengan papan. Modul seperti ini tidak bisa dipasang dengan benar meski spesifikasi listriknya lebih tinggi.

Kesalahan kedua adalah mengencangkan baut satu sisi sampai penuh sebelum sisi lain. Cara ini membuat housing miring dan pegas di sisi berlawanan terangkat. Tekanan yang tidak merata juga membuat pasta termal tidak menyebar dengan baik.

Kesalahan ketiga adalah mengabaikan kebersihan pad. Debu, sisa fluks, atau lapisan oksida membuat resistansi kontak naik. Gejalanya baru muncul setelah beberapa jam operasi, ketika modul terasa lebih panas dibanding modul lain di papan yang sama.

## Checklist Sebelum Memesan Modul MiniSKiiP

- Catat kode lengkap modul lama beserta kode housing pada label.
- Ukur panjang dan lebar housing, lalu bandingkan dengan kandidat pengganti.
- Periksa jumlah pin sinyal, posisi NTC, dan konfigurasi sixpack.
- Pastikan kelas tegangan sama dengan modul lama.
- Siapkan pasta termal, kunci torsi, dan multimeter untuk uji pasif.
- Periksa kondisi pad dan kerataan PCB sebelum modul baru dipasang.

Modul MiniSKiiP yang tepat adalah yang housing-nya cocok, bukan yang angkanya paling besar. Untuk pengecekan stok seri SKiiP dan modul IGBT Semikron lainnya, hubungi tim Alfa Elektrindo melalui WhatsApp 0812-682-6672. Layanan pengiriman mencakup Batam, Kepulauan Riau, dan wilayah sekitarnya.

## Pertanyaan yang sering muncul

### Kenapa housing menentukan saat memilih modul MiniSKiiP?

Karena sambungan daya berupa pegas yang menekan pad PCB. Dua modul bisa punya rating listrik identik tetapi housing berbeda. SKiiP 13AC12T4V1 dan 23AC12T4V1 sama-sama 1200 V dengan arus chip 41 A dan arus nominal 25 A, tetapi housing-nya MiniSKiiP II 1 (42 x 40 x 16 mm) dan MiniSKiiP II 2 (59 x 52 x 16 mm). Housing yang lebih besar tidak akan duduk di pola pad housing kecil.

### Bagaimana urutan melepas dan memasang modul?

Pastikan bus DC benar-benar kosong, lalu lepas baut housing dengan urutan menyilang. Angkat modul perlahan secara vertikal, jangan mencongkel dengan obeng karena pegas bisa bengkok atau merusak pad. Saat memasang, letakkan modul tepat di atas pola pad, kencangkan baut bertahap dengan pola menyilang memakai kunci torsi sesuai datasheet.

### Apakah pegas modul bekas masih bisa dipakai?

Pegas yang sudah tertekan terlalu lama bisa kehilangan elastisitas, terutama pada modul bekas atau stok lama tanpa kemasan. Pegas yang lemah tidak memberi tekanan cukup sehingga kontak menjadi panas saat beban naik. Periksa ketinggian pegas sebelum modul baru dipasang.

### Kenapa pad PCB bisa menghitam?

Pad yang menghitam menandakan sambungan sebelumnya panas, misalnya karena pegas tidak tepat di tengah pad, tekanan tidak merata, atau pasta termal berlebih. Masalah ini tidak hilang hanya dengan mengganti modul. Bersihkan pad dengan alkohol isopropil dan sikat halus, lalu periksa kerataan PCB sebelum memasang modul baru.

### Kapan PCB sebaiknya diganti daripada hanya mengganti modul?

Kalau papan melengkung cukup parah akibat panas, sebagian pegas akan menekan lebih kuat dan sebagian lain longgar. Dalam kondisi itu mengganti modul tidak menyelesaikan masalah.
