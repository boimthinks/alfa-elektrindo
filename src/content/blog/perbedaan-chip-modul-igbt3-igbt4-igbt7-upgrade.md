---
title: "Upgrade Chip IGBT3 IGBT4 IGBT7"
slug: "perbedaan-chip-modul-igbt3-igbt4-igbt7-upgrade"
long_title: "Perbedaan Chip Modul IGBT3 IGBT4 dan IGBT7 Saat Upgrade"
date: "2026-12-24T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/perbedaan-chip-modul-igbt3-igbt4-igbt7-upgrade.webp"
meta_description: "Perbedaan teknologi chip IGBT3, IGBT4, dan IGBT7 pada modul Infineon serta Semikron saat mengganti seri lama yang sudah diskontinu."
img_prompt: "Photorealistic workshop photograph of an Indonesian electrical engineer comparing three IGBT power modules from different chip generations next to a printed datasheet table and torque wrench on an industrial workbench, clean inverter chassis in the background, warm workshop lighting, no text, no logos."
pendahuluan: "Saat modul IGBT seri lama bertanda T3 atau KT3 mulai sulit dicari, teknisi sering memilih seri penerus berakhiran T4 atau T7 karena ukuran housing dan posisi bautnya sama persis. Padahal beda generasi chip mengubah nilai VCE(sat), batas suhu junction, muatan gerbang, dan kecepatan switching yang perlu dicocokkan dengan driver lama."
draft: true
---

Banyak inverter industri berusia sepuluh hingga lima belas tahun masih mengandalkan modul generasi IGBT3 dengan akhiran kode KT3 atau KE3. Ketika modul tersebut rusak dan stok barunya tidak lagi diproduksi massal, pilihan pengganti yang paling dekat secara mekanis adalah seri IGBT4 atau generasi terbaru IGBT7 dalam kemasan yang identik. Menganggap pergantian itu selalu bersifat plug and play tanpa meninjau perbedaan chip bisa menimbulkan panas berlebih atau osilasi switching.

## Kenapa Housing Sama Tidak Berarti Karakteristik Chip Identik

Produsen seperti [Infineon](/ma/infineon/) dan [Semikron](/ma/semikron/) mempertahankan ukuran standar casing seperti 62 mm, EconoPIM, dan SEMITRANS 3 agar perancang panel tidak perlu mengubah bentuk heatsink saat bermigrasi ke generasi chip lebih baru. Contoh paling nyata adalah pasangan [FF300R12KT3](/part/ff300r12kt3/) dan [FF300R12KT4](/part/ff300r12kt4/) di kategori [IGBT Modules](/ca/igbt-modules/). Keduanya sama-sama dual half-bridge 1200 V, 300 A, dengan dimensi housing 62 mm (61,4 x 106,4 mm).

Meski ukuran fisik dan posisi baut daya identik, silikon di dalam baseplate mengalami perombakan besar dari generasi ke generasi. Perubahan pada struktur parit gerbang (trench gate) dan ketebalan wafer mengubah nilai tegangan saturasi, kecepatan naik-turun tegangan (dv/dt), dan batas suhu junction maksimum yang diizinkan selama operasi berkelanjutan.

## Karakteristik Generasi IGBT3 sebagai Seri Legacy Industri

Chip IGBT3 hadir dengan teknologi Trench Fieldstop generasi awal yang banyak dipakai di inverter keluaran tahun 2000-an hingga awal 2010-an, baik pada modul Infineon maupun seri lama Semikron dan Mitsubishi. Pada modul 1200 V seperti FF300R12KT3, tegangan saturasi VCE(sat) pada suhu 25 derajat Celsius tercatat sekitar 1,7 V, dengan batas suhu operasi junction standar di kisaran 125 sampai 150 derajat Celsius tergantung desain seri modulnya.

Ciri khas generasi IGBT3 adalah profil switching yang relatif lebih lunak jika dipadukan dengan nilai resistor gate bawaan driver lama. Banyak panel lama dirancang dengan margin induktansi busbar dan sirkuit blanking desaturasi yang menyesuaikan kecepatan IGBT3. Itulah sebabnya sejumlah pengguna mesin lawas tetap mencari part seri KT3 atau KE3 untuk menjaga stabilitas sistem tanpa modifikasi papan driver.

## Lompatan Suhu dan Kecepatan pada Generasi IGBT4

Generasi IGBT4 (ditandai akhiran T4, KT4, atau E4 seperti pada [SKM200GB12T4](/part/skm200gb12t4/) dan [SKM300GB12T4](/part/skm300gb12t4/)) menaikkan batas suhu operasi junction maksimum hingga 175 derajat Celsius pada sejumlah paket industri, terutama untuk modul berteknologi trench modern dengan dioda freewheeling yang disempurnakan. Kenaikan margin termal ini memberi ruang lebih aman ketika inverter bekerja di ruang panel bersuhu tinggi atau saat menerima beban kejut berulang.

Pada sisi kelistrikan, IGBT4 umumnya memiliki muatan gerbang (gate charge) dan profil switching yang berbeda dari IGBT3. Nilai VCE(sat) pada FF300R12KT4 di 25 derajat Celsius berada di sekitar 1,75 V, lalu meningkat dengan koefisien suhu positif sehingga aman untuk pembagian arus pada modul paralel, sebagaimana dibahas pada [panduan derating dan paralel modul IGBT](/blog/derating-dan-paralel-modul-igbt/). Pada frekuensi switching tinggi atau saat memakai driver lama dengan arus puncak gate terbatas, teknisi perlu mengecek kenaikan suhu driver dan kesesuaian resistor gerbang.

## Efisiensi Rugi Konduksi pada Generasi IGBT7

Generasi IGBT7 (kode akhiran T7 seperti [FP50R12W2T7](/part/fp50r12w2t7/) atau modul 62 mm dan EasyPIM seri T7) membawa teknologi micropattern trench yang memangkas rugi konduksi secara drastis. Pada modul FP50R12W2T7 (1200 V, 50 A), nilai VCE(sat) tipikal pada 25 derajat Celsius turun menjadi sekitar 1,50 V, dan hanya sekitar 1,64 V pada suhu 125 derajat Celsius. Bandingkan dengan pendahulunya [FP50R12KT4G](/part/fp50r12kt4g/) di kelas 50 A yang memiliki VCE(sat) tipikal 1,85 V pada 25 derajat Celsius dan 2,15 V pada 125 derajat Celsius.

Penurunan rugi konduksi sekitar 0,3 V hingga 0,5 V di arus penuh berarti panas yang dilepas ke heatsink jauh lebih rendah, atau inverter sanggup menyalurkan daya lebih tinggi dalam ukuran housing yang sama. Namun, chip IGBT7 dirancang dengan sensitivitas tinggi terhadap nilai resistor gate untuk mengontrol dv/dt. Pada aplikasi frekuensi carrier rendah hingga menengah seperti drive motor industri atau konverter energi, manajemen termalnya juga berkaitan erat dengan kestabilan operasi yang dibahas dalam artikel [efisiensi IGBT7 pada konverter turbin angin](/blog/menjaga-konverter-turbin-angin-hangat/).

## Perbandingan Parameter IGBT3 IGBT4 dan IGBT7 di Katalog

Tabel berikut membandingkan karakter utama ketiga generasi chip beserta contoh part yang tersedia di katalog Alfa Elektrindo agar teknisi bisa menilai kecocokan upgrade sebelum membeli.

| Aspek Perbandingan | Generasi IGBT3 | Generasi IGBT4 | Generasi IGBT7 |
|---|---|---|---|
| Fokus Desain Utama | Keandalan dan profil switching lembut untuk inverter generasi lama | Daya tahan termal lebih tinggi dan kerapatan arus lebih besar | Penurunan rugi konduksi VCE(sat) untuk efisiensi drive motor |
| Contoh VCE(sat) 1200 V @ 25 °C | Sekitar 1,70 V pada FF300R12KT3 | Sekitar 1,75 V - 1,85 V pada FF300R12KT4 dan FP50R12KT4G | Sekitar 1,50 V pada FP50R12W2T7 |
| Batas Suhu Junction Umum | Umumnya 125 °C hingga 150 °C (kerja kontinu 125 °C) | Hingga 150 °C - 175 °C tergantung varian modul | Hingga 175 °C (dengan desain overload termal) |
| Kebutuhan Penyesuaian Driver | Mengikuti standar panel lawas (misalnya +15 V / -15 V) | Cek arus puncak driver dan nilai resistor gate dari datasheet | Sangat sensitif pada nilai Rg untuk batas dv/dt dan proteksi |
| Contoh Part di Katalog | FF300R12KT3, FP50R12KT3, FS300R12KE3 | FF300R12KT4, FP50R12KT4G, SKM200GB12T4, SKM300GB12T4 | FP50R12W2T7, FF150R12W2T7EB11BPSA1 |

## Hal yang Wajib Dicek Sebelum Upgrade dari Seri Lama

Bila Anda berencana mengganti modul seri KT3 atau KE3 ke generasi T4 atau T7 karena part lama diskontinu, periksa empat aspek teknis berikut sebelum menyalakan inverter:

1. Bandingkan datasheet dimensi mekanis dan jarak pin, terutama pada keluarga EasyPIM dan EconoPIM karena perbedaan huruf seperti [FP50R12KT4](/part/fp50r12kt4/) versus FP50R12KT4G menandakan perbedaan pin dan kemasan, bukan hanya chip. Penjelasan lengkap kode varian seri FP tersedia di [panduan modul PIM Infineon FP Series](/blog/panduan-memilih-modul-pim-infineon-fp-series/).
2. Evaluasi nilai resistor gerbang (Rg on dan Rg off). Karena generasi lebih baru bisa berpindah status lebih cepat, nilai Rg yang terlalu kecil dapat menyebabkan lonjakan dv/dt yang memicu gangguan di sensor atau merusak isolasi belitan motor. Rujuk panduan [cara memilih resistor gerbang modul IGBT](/blog/cara-memilih-resistor-gerbang-modul-igbt/) sebelum mengubah nilai komponen di papan driver.
3. Periksa batas tegangan ambang desaturasi (DESAT) dan waktu blanking pada gate driver. Chip IGBT7 punya VCE(sat) jauh lebih rendah saat kondisi normal, sedangkan chip tua kadang memiliki perbedaan respons saat terjadi beban lebih singkat.
4. Uji terlebih dahulu dengan catu daya terbatas setelah pemasangan selesai, lalu pantau suhu heatsink dan bentuk gelombang switching di terminal output sebelum menjalankan motor pada beban penuh.

Untuk pengadaan seri generasi lama yang sudah berstatus obsolete maupun konsultasi upgrade dari IGBT3 ke IGBT4 atau IGBT7 di area Batam dan seluruh Indonesia, hubungi tim CV. Alfa Elektrindo lewat WhatsApp 0812-682-6672 atau email mail@elektrindo.co.id.

## Pertanyaan yang Sering Diajukan Seputar Generasi Chip IGBT

### Apakah modul IGBT3 selalu bisa langsung diganti dengan IGBT4

Tidak selalu langsung tanpa pengecekan. Walaupun ukuran housing dan pinout sering identik pada seri 62 mm seperti FF300R12KT3 dan FF300R12KT4, perbedaan muatan gerbang dan profil switching menuntut pemeriksaan datasheet resistor gate serta suhu kerja papan driver agar tidak terjadi osilasi.

### Apakah modul IGBT7 lebih cepat panas dibanding IGBT4

Justru sebaliknya pada kondisi konduksi yang sama, karena VCE(sat) pada IGBT7 lebih rendah sehingga rugi konduksi berkurang. Namun, karena banyak modul IGBT7 ditempatkan pada casing berdaya lebih tinggi atau lebih ringkas, aliran udara heatsink dan kekencangan torsi baut tetap harus memenuhi standar datasheet.

### Kenapa beberapa modul pengganti seri KT4 malah membuat inverter lama sering trip

Salah satu penyebab paling sering adalah ketidakcocokan kecepatan switching dengan sirkuit pemantau di driver lama atau nilai resistor gate yang belum disesuaikan. Lonjakan dv/dt yang lebih tinggi bisa menginduksi derau ke rangkaian kontrol dan memicu alarm overcurrent palsu.

### Bagaimana jika mesin pabrik wajib mempertahankan modul generasi IGBT3

Alfa Elektrindo melayani pengadaan komponen usang dan sulit ditemukan untuk kebutuhan perawatan mesin industri. Cukup kirimkan foto label modul asli agar tim kami membantu mencarikan stok seri lama atau alternatif padanan mekanis dan elektrik yang paling aman.
