---
title: "Ganti Modul IGBT Semikron"
slug: "panduan-mengganti-modul-igbt-semikron-skm-dan-bsm"
long_title: "Panduan Mengganti Modul IGBT Semikron Seri SKM dan BSM"
date: "2026-12-02"
kategori: "Blog"
fifu_image_url: "/img/panduan-mengganti-modul-igbt-semikron-skm-dan-bsm.webp"
meta_description: "Panduan mengganti modul IGBT Semikron SKM dan BSM, dari membaca kode seri, mencocokkan housing SEMITRANS, sampai prosedur pemasangan aman."
img_prompt: "Photorealistic close-up of an Indonesian maintenance technician in a blue work shirt holding a Semikron dual IGBT module above an open inverter panel, aluminum heatsink with thermal paste visible, torque wrench and multimeter on the bench, warm industrial workshop lighting, shallow depth of field, no text, no logos."
pendahuluan: "Modul IGBT Semikron seri SKM dan BSM sering dicari untuk memperbaiki inverter lama yang berhenti produksi. Kode serinya terlihat mirip, tetapi belum tentu saling menggantikan. Panduan ini membedah cara membaca kode, mencocokkan housing, dan memasang modul pengganti tanpa mengulang kerusakan yang sama."
draft: false
---

Inverter lama di pabrik sering bertahan lebih dari sepuluh tahun, sementara modul IGBT di dalamnya sudah dua sampai tiga kali diganti. Ketika modul asli tidak lagi tersedia, purchasing mulai mencari seri SKM atau BSM terdekat. Di titik inilah kesalahan paling mahal terjadi, karena modul yang datang bisa memiliki arus dan tegangan yang sama tetapi housing dan susunan terminalnya berbeda.

Artikel ini membahas modul IGBT Semikron seri SKM dan BSM dari sisi praktik penggantian. Fokusnya bukan teori semikonduktor, melainkan cara memastikan modul yang dipesan benar-benar masuk ke dudukan lama dan bertahan di lingkungan panel yang panas.

## Mengapa SKM dan BSM Tidak Bisa Ditukar Sembarangan

SKM dan BSM sama-sama modul IGBT Semikron, tetapi berasal dari periode desain yang berbeda. BSM banyak dipakai pada inverter generasi lama, sementara SKM muncul pada perangkat yang lebih baru dengan chip IGBT3 dan IGBT4. Keduanya memakai baseplate dan terminal daya, namun dimensi, jarak pin, serta tata letak gerbang bisa berbeda.

Perbedaan yang paling sering terlewat adalah posisi terminal gerbang dan emitter bantu. Pada modul dual, dua lengan IGBT berbagi satu housing, dan setiap lengan punya pasangan gerbang sendiri. Kalau urutan kabel gerbang tertukar, modul bisa langsung short circuit saat pertama kali diberi tegangan DC.

Perbedaan kedua ada pada kebutuhan driver. Modul dengan chip generasi baru umumnya menuntut muatan gerbang lebih besar dan waktu switching lebih cepat. Driver lama yang dirancang untuk chip generasi sebelumnya bisa tetap bekerja, tetapi rugi switching naik dan suhu modul lebih tinggi dari perkiraan.

## Membaca Kode SKM dan BSM

Kode SKM disusun dari beberapa bagian yang bisa dibaca berurutan. Huruf pertama menandai keluarga produk, angka setelahnya menunjukkan kelas arus, lalu kode huruf konfigurasi, kode tegangan, dan akhiran generasi chip.

Contoh paling jelas ada pada SKM200GB12T4. Angka 200 berarti kelas arus 200 A, GB menandakan konfigurasi half bridge atau dual, 12 berarti kelas 1200 V, dan T4 menandakan chip IGBT4. Pola yang sama berlaku pada SKM75GB12T4 dan SKM150GB12T4.

Kode tegangan tidak selalu dua digit. SKM195GB066D memakai 066 yang berarti kelas 600 V, sementara SKM400GB125D memakai 125 yang berarti kelas 1250 V. Membaca tiga digit ini penting karena modul 600 V dan 1200 V bisa memiliki ukuran housing yang mirip.

Seri BSM memakai pola lebih tua. BSM150GB120DN2 berarti kelas 150 A, konfigurasi dual, kelas 1200 V, dan akhiran DN2 yang menandai generasi chip lama. Akhiran seperti DN2, DLC, atau DN2 tidak bisa dianggap setara hanya karena angka arus dan tegangannya sama.

## Perbedaan Generasi Chip dan Efeknya di Lapangan

SKM200GB12T4 memakai chip IGBT4 fast trench dengan dioda freewheeling CAL4. Modul ini memiliki arus kolektor 200 A pada suhu case 80 °C, arus puncak berulang 600 A, ketahanan hubung singkat 10 mikrodetik, dan suhu junction sampai 175 °C. Housing SEMITRANS 3 berukuran 106 x 62 x 31 mm dengan isolasi 2500 V AC selama satu menit.

SKM400GB123D berada di kelas 1200 V dengan arus kolektor 400 A pada 25 °C dan 330 A pada 80 °C. Disipasi daya mencapai 2500 W dan suhu junction dibatasi 150 °C. Varian SKM400GB126D menaikkan arus pada 25 °C menjadi 470 A dengan arus nominal 300 A pada 80 °C.

Angka-angka itu bukan sekadar brosur. Selisih batas suhu junction antara 150 °C dan 175 °C menentukan seberapa besar margin yang tersisa saat panel beroperasi di ruang tanpa pendingin. Modul pengganti dengan batas lebih rendah akan lebih cepat menua kalau sistem pendingin tidak diperbaiki.

## Part SKM dan BSM di Katalog

Katalog Alfa Elektrindo memuat beberapa seri SKM dan BSM yang paling sering dicari untuk perbaikan inverter dan drive. Daftar berikut membantu mencocokkan kelas arus sebelum menghubungi bagian penjualan.

| Part | Kelas tegangan | Kelas arus | Catatan |
| --- | --- | --- | --- |
| [SKM75GB12T4](/part/skm75gb12t4/) | 1200 V | 75 A | Dual half bridge, chip IGBT4 |
| [SKM150GB12T4](/part/skm150gb12t4/) | 1200 V | 150 A | Dual half bridge, chip IGBT4 |
| [SKM200GB12T4](/part/skm200gb12t4/) | 1200 V | 200 A | SEMITRANS 3, Tj sampai 175 °C |
| [SKM400GB123D](/part/skm400gb123d/) | 1200 V | 400 A | Trench gate, Pc 2500 W |
| [SKM400GB126D](/part/skm400gb126d/) | 1200 V | 300 A nominal | Varian arus lebih tinggi |
| [SKM195GB066D](/part/skm195gb066d/) | 600 V | 265 A | Untuk bus DC kelas rendah |
| [BSM150GB120DN2](/part/bsm150gb120dn2/) | 1200 V | 150 A | Seri lama, cek ulang pinout |

Halaman arsip [IGBT Modules](/ca/igbt-modules/) dan [Semikron](/ma/semikron/) memuat part lain di luar tabel ini. Kalau kode modul lama tidak ada di daftar, kirim foto label modul beserta kode lengkapnya agar bisa dicarikan padanan yang paling dekat.

## Langkah Penggantian Modul yang Aman

Sebelum modul disentuh, pastikan bus DC benar-benar kosong. Lampu indikator panel yang mati bukan bukti tegangan hilang, karena kapasitor bank bisa menyimpan muatan selama beberapa menit. Ukur tegangan DC di terminal bus dan tunggu sampai turun mendekati nol.

Lepas busbar daya dengan urutan yang rapi dan simpan baut per posisi. Setelah modul lama keluar, bersihkan sisa pasta termal di heatsink memakai kain dan alkohol isopropil. Permukaan yang masih bergerindil membuat lapisan pasta baru tidak rata dan memicu titik panas.

Oleskan pasta termal tipis dan merata. Ketebalan berlebih justru menambah resistansi termal, sedangkan lapisan terlalu tipis tidak menutup celah mikroskopis. Untuk modul besar, pola pengolesan menyilang atau pemakaian spatula tipis lebih aman daripada menuang pasta di tengah lalu menekan modul.

Kencangkan baut mounting memakai kunci torsi sesuai datasheet modul. Jangan memakai perkiraan tenaga tangan, karena baut yang terlalu kencang bisa meretakkan substrat keramik dan baut yang terlalu longgar menaikkan resistansi termal. Setelah modul terpasang, sambungkan terminal daya, lalu terminal gerbang dan emitter bantu sesuai diagram.

Nyalakan sistem secara bertahap. Beri tegangan kontrol terlebih dahulu tanpa bus DC untuk memeriksa sinyal PWM dan arus gerbang. Setelah itu naikkan bus DC dengan beban ringan, lalu pantau suhu heatsink dan bentuk gelombang keluaran sebelum beban penuh.

## Kesalahan yang Membuat Modul Pengganti Cepat Rusak

Modul baru yang rusak dalam hitungan hari biasanya bukan karena part palsu. Penyebab paling sering adalah driver gerbang yang sudah lemah tetapi tidak diperiksa. Optocoupler tua bisa menghasilkan pulsa pendek atau tidak simetris, sehingga satu lengan bekerja lebih keras dari lengan lainnya.

Penyebab kedua adalah busbar yang longgar atau berkarat. Kontak yang buruk menambah induktansi dan resistansi, lalu memicu lonjakan tegangan saat switching. Modul dengan margin tegangan tipis akan menyerah lebih dulu, terutama pada inverter yang sering berhenti mendadak.

Penyebab ketiga adalah pendinginan yang tidak kembali normal. Kipas yang berdebu, filter yang tersumbat, atau heatsink yang terlalu panas membuat modul bekerja di atas suhu desain. Mengganti modul tanpa membersihkan jalur udara sama dengan mengulang kegagalan yang sama.

## Checklist Sebelum Memesan

- Catat kode lengkap modul lama, termasuk akhiran generasi dan kode tegangan.
- Ukur dimensi housing dan jarak lubang baut, jangan hanya mencocokkan angka arus.
- Periksa jumlah dan susunan terminal gerbang pada modul lama.
- Minta datasheet modul pengganti dan bandingkan arus pada suhu case yang sama.
- Siapkan pasta termal, kunci torsi, dan multimeter sebelum modul datang.
- Periksa driver gerbang, busbar, dan kipas sebagai bagian dari pekerjaan yang sama.

Modul IGBT Semikron yang tepat bukan yang arusnya paling besar, melainkan yang cocok dengan housing, driver, dan kondisi pendinginan di lapangan. Untuk pengecekan stok SKM, BSM, dan seri IGBT lain, hubungi tim Alfa Elektrindo melalui WhatsApp 0812-682-6672 dengan menyebut kode modul lengkap. Pengiriman melayani kebutuhan industri di Batam, Kepulauan Riau, dan sekitarnya.

## Pertanyaan yang sering muncul

### Apa beda modul Semikron SKM dan BSM?

BSM adalah seri generasi lama yang banyak dipakai di inverter generasi lama, sedangkan SKM muncul pada perangkat lebih baru dengan chip IGBT3 dan IGBT4. Dimensi, jarak pin, dan tata letak gerbang bisa berbeda. Posisi terminal gerbang dan emitter bantu yang tertukar bisa membuat modul langsung short circuit saat pertama diberi tegangan DC.

### Bagaimana cara membaca kode SKM200GB12T4?

Angka 200 adalah kelas arus 200 A, GB menandakan konfigurasi half bridge atau dual, 12 berarti kelas 1200 V, dan T4 menandakan chip IGBT4. Kode tegangan bisa tiga digit, misalnya SKM195GB066D untuk kelas 600 V dan SKM400GB125D untuk kelas 1250 V.

### Mengapa batas suhu junction penting saat memilih pengganti?

SKM200GB12T4 memiliki suhu junction sampai 175 °C, sedangkan SKM400GB123D dibatasi 150 °C. Selisih batas suhu ini menentukan margin yang tersisa saat panel beroperasi tanpa pendingin memadai. Modul dengan batas lebih rendah akan lebih cepat menua kalau sistem pendingin tidak diperbaiki.

### Bagaimana urutan penggantian modul yang aman?

Pastikan bus DC benar-benar kosong, lepas busbar dan simpan baut per posisi, bersihkan sisa pasta termal di heatsink, oleskan pasta baru tipis merata, kencangkan baut mounting dengan kunci torsi sesuai datasheet, lalu sambungkan terminal daya dan gerbang sesuai diagram. Beri tegangan kontrol dulu tanpa bus DC, kemudian naikkan beban bertahap.

### Kenapa modul pengganti bisa rusak dalam hitungan hari?

Penyebab paling sering adalah driver gerbang yang sudah lemah tetapi tidak diperiksa, busbar longgar atau berkarat yang menambah induktansi, serta pendinginan yang tidak kembali normal seperti kipas berdebu atau filter tersumbat. Mengganti modul tanpa membersihkan jalur udara sama dengan mengulang kegagalan yang sama.
