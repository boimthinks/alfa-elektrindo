---
title: "Soft Starter atau Inverter"
slug: "soft-starter-siemens-3rw-atau-inverter-motor"
long_title: "Soft Starter Siemens 3RW atau Inverter untuk Motor Pompa"
date: "2026-12-08"
kategori: "Blog"
fifu_image_url: "/img/soft-starter-siemens-3rw-atau-inverter-motor.webp"
meta_description: "Perbandingan soft starter Siemens 3RW dan inverter untuk motor pompa, mulai dari arus start, kontrol putaran, harmonisa, sampai biaya pemasangan panel."
img_prompt: "Photorealistic industrial panel photograph showing a Siemens SIRIUS soft starter mounted on a DIN rail beside a variable frequency drive, cables neatly routed, Indonesian technician checking wiring with a screwdriver, clean panel interior, no text, no logos."
pendahuluan: "Pompa dan kipas berkapasitas besar sering membuat panel listrik trip saat start, dan pilihan pertama biasanya jatuh ke soft starter atau inverter. Keduanya bisa menurunkan arus start, tetapi cara kerjanya berbeda. Memilih yang salah membuat biaya membengkak atau mesin tetap bermasalah."
draft: false
---

Motor induksi yang dihidupkan langsung dari jala-jala menarik arus beberapa kali arus nominal. Pada pompa besar, lonjakan ini cukup untuk menurunkan tegangan panel dan mengganggu peralatan lain. Soft starter dan inverter sama-sama menawarkan jalan keluar, tetapi keduanya menyelesaikan masalah yang berbeda.

Soft starter mengatur tegangan saat start dan berhenti, lalu menyerahkan motor ke jala-jala setelah putaran penuh. Inverter mengatur frekuensi dan tegangan sepanjang operasi, sehingga putaran motor bisa diatur. Perbedaan ini menentukan mana yang layak dibeli untuk kebutuhan pompa, kipas, atau konveyor di pabrik.

## Kapan Soft Starter Sudah Cukup

Soft starter tepat dipakai kalau masalah utama hanya arus start. Pompa sentrifugal yang bekerja pada satu titik operasi, kompresor sekrup dengan beban tetap, atau konveyor yang selalu berjalan pada kecepatan sama tidak membutuhkan pengaturan putaran.

Perangkat ini juga cocok untuk motor yang sudah tua dan tidak dirancang untuk operasi inverter. Motor lama dengan isolasi standar lebih aman dijalankan langsung dari jala-jala setelah start, karena tidak menerima pulsa PWM terus-menerus dari inverter.

Soft starter juga lebih murah dan lebih sederhana. Ukuran panel lebih kecil, tidak ada filter harmonisa, dan tidak perlu penyesuaian parameter motor sedetail inverter. Untuk pabrik yang hanya ingin menghilangkan trip akibat arus start, soft starter adalah pilihan paling langsung.

## Seri Soft Starter Siemens 3RW

Siemens membagi soft starter SIRIUS ke beberapa seri yang berbeda tingkat fiturnya. Seri 3RW30 adalah tipe dasar untuk start dan stop halus tanpa fitur tambahan. Seri 3RW40 menambahkan bypass internal dan proteksi beban lebih terintegrasi. Seri 3RW44 berada di kelas atas dengan kontrol torsi dan opsi komunikasi.

Contoh part di katalog, [3RW4036-1BB14](/part/3rw4036-1bb14/), bekerja pada 400 V AC dengan arus nominal 32 A dan daya motor 15 kW. Rentang tegangan kontrolnya 110 sampai 230 V AC atau DC, dan proteksi overload sudah terintegrasi. Ukuran bodinya 145 x 70 x 132 mm dengan rentang suhu operasi -25 sampai 60 °C.

Varian lain seperti [3RW3038 1 BB04](/part/st3rw3038-1-bb04/) berada di kelas arus lebih besar dengan tiga fasa dan proteksi IP20. Untuk beban yang sangat besar, tersedia seri berkapasitas ratusan ampere seperti [RW4076-6BB44 S12 432A](/part/rw4076-6bb44-s12-432a/) yang dipakai pada motor industri berat.

Pemilihan seri tidak cukup hanya dari arus nominal motor. Periksa juga kelas beban, jumlah start per jam, dan suhu panel. Soft starter yang bekerja di dalam panel tertutup tanpa ventilasi membutuhkan derating arus, karena suhu di sekitar perangkat lebih tinggi dari suhu ruangan.

## Kapan Inverter Lebih Tepat

Inverter dibutuhkan kalau putaran motor harus berubah selama proses berjalan. Pompa yang debitnya diatur, kipas yang kecepatannya mengikuti suhu, atau konveyor dengan kecepatan produk berbeda tidak bisa dilayani soft starter. Pada aplikasi seperti ini, inverter bukan sekadar pengurang arus start, tetapi alat kontrol proses.

Inverter juga berguna pada sistem yang menuntut torsi awal tinggi dengan pengaturan presisi. Soft starter hanya mengatur tegangan, sedangkan inverter mengatur frekuensi dan tegangan sekaligus. Hasilnya, torsi bisa dijaga pada rentang putaran rendah tanpa memanaskan motor berlebihan.

Namun inverter membawa konsekuensi tambahan. Motor menerima pulsa PWM berkecepatan tinggi, sehingga isolasi belitan dan bantalan perlu diperhatikan. Kabel motor yang terlalu panjang juga menimbulkan gelombang pantul yang bisa merusak isolasi. Untuk jarak jauh, perlu reaktor keluaran atau filter dv/dt.

## Perbandingan Biaya dan Harmonisa

Dari sisi harga perangkat, soft starter biasanya lebih murah pada kapasitas yang sama. Biaya panel juga lebih rendah karena tidak membutuhkan reaktor DC, filter, dan pendinginan tambahan. Waktu pemasangan lebih singkat karena parameter yang perlu disetel lebih sedikit.

Inverter memiliki biaya awal lebih tinggi, tetapi bisa menghemat energi pada beban variabel seperti pompa dan kipas. Hukum afinitas menunjukkan penurunan putaran 20 persen dapat memotong daya secara signifikan pada sistem yang memang membutuhkan debit lebih rendah. Penghematan ini hanya nyata kalau prosesnya benar-benar mengatur aliran, bukan kalau pompa selalu bekerja pada kapasitas penuh.

Dari sisi harmonisa, keduanya sama-sama menghasilkan distorsi, tetapi karakteristiknya berbeda. Soft starter menghasilkan harmonisa terutama saat proses start, sementara inverter menghasilkan harmonisa sepanjang operasi karena penyearah di bagian masuk bekerja terus-menerus. Pada panel dengan banyak inverter, analisis harmonisa dan pemilihan filter menjadi bagian dari desain.

## Tabel Perbandingan Singkat

| Aspek | Soft starter | Inverter |
| --- | --- | --- |
| Fungsi utama | Mengatur tegangan saat start dan stop | Mengatur frekuensi dan tegangan sepanjang operasi |
| Kontrol putaran | Tidak ada | Ada, dengan rentang sesuai drive |
| Arus start | Turun, bergantung setting ramp | Turun, dapat dibatasi sesuai parameter |
| Ukuran panel | Lebih kecil | Lebih besar karena filter dan pendinginan |
| Perawatan | Relatif sederhana | Perlu pembersihan filter dan pengecekan kipas |
| Cocok untuk | Pompa satu titik operasi, kipas, konveyor kecepatan tetap | Proses dengan variasi debit, tekanan, atau kecepatan |

## Kesalahan Memilih yang Sering Terjadi

Kesalahan pertama adalah membeli inverter untuk masalah yang hanya arus start. Hasilnya, biaya naik dan parameter inverter disetel menyerupai soft starter, sehingga fitur kontrol putaran tidak pernah dipakai. Ini sering terjadi pada pompa pemadam kebakaran yang memang harus berjalan pada kapasitas penuh.

Kesalahan kedua adalah memakai soft starter pada proses yang membutuhkan pengaturan aliran. Pompa lalu diatur dengan katup throttling, sehingga energi terbuang di hambatan katup. Secara operasional terlihat normal, tetapi konsumsi listrik lebih tinggi dari seharusnya.

Kesalahan ketiga adalah mengabaikan suhu panel. Soft starter dan inverter sama-sama menghasilkan panas, dan keduanya menurunkan kemampuan arus saat suhu sekitar naik. Memasang perangkat di panel tanpa ventilasi cukup membuat perangkat bekerja di batas atas sepanjang hari.

## Checklist Sebelum Memesan

- Tentukan apakah proses membutuhkan variasi putaran atau hanya start yang halus.
- Catat daya motor, arus nominal, tegangan, dan jumlah start per jam.
- Periksa karakteristik beban, apakah torsi kuadratik seperti pompa atau torsi konstan seperti konveyor.
- Ukur suhu ruangan tempat panel akan dipasang.
- Siapkan ruang panel untuk perangkat, kabel, dan ventilasi.
- Periksa kebutuhan harmonisa dan filter jika panel sudah memiliki banyak drive.

Soft starter Siemens seri 3RW tersedia di halaman arsip [Soft Starters](/ca/soft-starters/) dan [Siemens](/ma/siemens/) Alfa Elektrindo. Untuk konsultasi pemilihan antara soft starter dan inverter, hubungi WhatsApp 0812-682-6672 dengan menyebutkan data motor dan kondisi proses. Pengiriman melayani Batam, Kepulauan Riau, dan wilayah sekitarnya.

## Pertanyaan yang sering muncul

### Kapan soft starter sudah cukup?

Kalau masalah utama hanya arus start, misalnya pompa sentrifugal yang bekerja pada satu titik operasi, kompresor sekrup dengan beban tetap, atau konveyor berkecepatan tetap. Soft starter juga cocok untuk motor tua yang tidak dirancang menerima pulsa PWM terus-menerus dari inverter.

### Kapan inverter lebih tepat daripada soft starter?

Saat putaran motor harus berubah selama proses berjalan, misalnya debit pompa yang diatur, kecepatan kipas mengikuti suhu, atau kecepatan konveyor yang berbeda. Inverter mengatur frekuensi dan tegangan sekaligus sehingga torsi bisa dijaga pada putaran rendah.

### Apa seri soft starter Siemens 3RW yang tersedia?

Seri 3RW30 untuk start dan stop halus tanpa fitur tambahan, 3RW40 dengan bypass internal dan proteksi beban lebih terintegrasi, dan 3RW44 dengan kontrol torsi serta opsi komunikasi. Contoh part di katalog antara lain 3RW4036-1BB14 untuk 400 V AC, 32 A, motor 15 kW, serta 3RW3038 1 BB04 dan RW4076-6BB44 S12 432A untuk kapasitas lebih besar.

### Bagaimana perbedaan harmonisa keduanya?

Soft starter menghasilkan harmonisa terutama saat proses start, sementara inverter menghasilkan harmonisa sepanjang operasi karena penyearah di bagian masuk bekerja terus-menerus. Pada panel dengan banyak inverter, analisis harmonisa dan pemilihan filter menjadi bagian dari desain.

### Apakah inverter selalu menghemat energi?

Tidak. Penghematan hanya nyata kalau prosesnya benar-benar mengatur aliran, misalnya menurunkan putaran pompa atau kipas. Kalau pompa selalu bekerja pada kapasitas penuh, misalnya pompa pemadam kebakaran, membeli inverter hanya menambah biaya panel.
