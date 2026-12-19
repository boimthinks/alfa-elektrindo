---
title: "Derating dan Paralel Modul IGBT"
slug: "derating-dan-paralel-modul-igbt"
long_title: "Derating Modul IGBT dan Risiko Memparalel Dua Modul"
date: "2026-12-14"
kategori: "Blog"
fifu_image_url: "/img/derating-dan-paralel-modul-igbt.webp"
meta_description: "Panduan derating modul IGBT berdasarkan suhu case dan frekuensi switching, plus alasan memparalel modul tidak selalu menambah kemampuan arus."
img_prompt: "Photorealistic photograph of an Indonesian electrical engineer in a white shirt reviewing an IGBT derating curve on a laptop beside an open inverter panel with two power modules on a heatsink, thermal camera and clipboard on the table, industrial workshop background, no text, no logos."
pendahuluan: "Dua modul 300 A yang diparalel tidak otomatis menjadi 600 A. Arus nominal di datasheet juga tidak berlaku penuh pada suhu panel yang panas. Panduan ini membahas cara membaca kurva derating dan mengapa memparalel modul IGBT perlu perhitungan yang lebih hati-hati."
draft: false
---

## Kapan Arus Nominal Modul Bisa Dipakai Penuh

Angka arus pada nama modul, misalnya 300 A pada [CM300DY-24T](/part/cm300dy-24t/) atau 200 A pada [SKM200GB12T4](/part/skm200gb12t4/), adalah kelas arus yang dipakai untuk penamaan. Nilai itu bukan jaminan modul bisa mengalirkan arus tersebut terus-menerus di semua kondisi. Datasheet mencantumkan kondisi pengujian, biasanya pada suhu case 25 derajat Celsius atau 80 derajat Celsius, tergantung produsen.

Pada inverter yang bekerja di panel tertutup, suhu case hampir tidak pernah 25 derajat Celsius. Saat beban penuh, suhu case bisa berada di 70 sampai 90 derajat Celsius. Di titik itu, kemampuan arus modul sudah turun jauh dari angka nominal. Kurva derating menunjukkan penurunan tersebut.

Mengabaikan kurva derating adalah awal dari kegagalan berulang. Modul masih hidup saat uji awal, tetapi suhu junction terus naik selama produksi berjalan. Hitungan minggu atau bulan kemudian, solder di bawah chip retak dan modul short circuit.

## Membaca Kurva Derating

Kurva derating biasanya menampilkan arus kolektor pada sumbu vertikal dan suhu case pada sumbu horizontal. Garis kurva menurun setelah suhu tertentu. Titik potong dengan sumbu suhu menunjukkan batas maksimum yang diizinkan. Di atas titik itu, arus harus dikurangi, bukan dipertahankan.

Bentuk kurva dipengaruhi oleh teknologi chip dan konstruksi modul. Modul dengan chip generasi baru seperti IGBT4 atau IGBT7 sering punya kurva yang lebih datar pada suhu tinggi. Meski begitu, kurva tetap dihitung pada frekuensi switching dan kondisi pendinginan tertentu. Kalau frekuensi carrier inverter lebih tinggi dari kondisi uji, rugi switching bertambah dan kurva aktual bergeser ke bawah.

Jangan hanya membaca satu titik pada kurva. Perhatikan juga batas suhu junction, batas arus pulsa, dan area operasi aman. Modul bisa lolos pada arus rata-rata rendah tetapi gagal saat startup motor karena arus puncaknya jauh lebih tinggi.

## Pengaruh Frekuensi Switching dan Modulasi

Rugi modul terdiri dari rugi konduksi dan rugi switching. Rugi konduksi bergantung pada arus dan tegangan saturasi. Rugi switching bertambah seiring frekuensi carrier. Pada inverter dengan frekuensi 4 kHz, modul bisa bekerja lebih dingin dibanding inverter dengan frekuensi 12 kHz pada arus yang sama.

Frekuensi carrier tinggi dipakai untuk menghasilkan gelombang motor yang halus dan mengurangi noise. Konsekuensinya, modul harus mampu membuang panas switching yang lebih besar. Kalau heatsink dan kipas tidak ditingkatkan, derating arus harus lebih agresif.

Pola modulasi juga berpengaruh. Modulasi yang membuat satu lengan lebih sering switching akan memanaskan modul di lengan itu lebih cepat. Pada beban tidak seimbang, suhu antar modul bisa berbeda meskipun arus totalnya sama.

## Memparalel Modul dan Berbagi Arus yang Tidak Rata

Memparalel dua modul terlihat sebagai solusi mudah untuk menambah arus. Secara teori, dua modul identik membagi arus menjadi dua. Praktiknya, pembagian arus tidak pernah tepat sama karena perbedaan kecil pada tegangan saturasi, resistor gerbang, induktansi jalur, dan kontak thermal.

Modul dengan tegangan saturasi lebih rendah cenderung mengambil arus lebih besar. Pada arus tinggi, koefisien suhu positif dari IGBT membantu menyeimbangkan kembali, tetapi pada arus rendah atau saat transisi, perbedaan tetap ada. Salah satu modul bisa bekerja lebih panas dari yang lain sejak awal.

Kalau modul yang lebih panas gagal, modul pasangannya langsung menanggung seluruh beban. Kegagalan berantai sering terjadi karena satu modul short circuit dan memicu kerusakan pada modul lain di paralel yang sama.

## Faktor yang Membuat Paralel Gagal

Tata letak busbar adalah faktor utama. Jalur ke modul pertama dan modul kedua harus punya induktansi dan resistansi yang hampir sama. Kalau satu jalur lebih pendek atau lebih dekat ke kapasitor DC link, modul itu mengambil arus lebih besar saat switching.

Resistor gerbang juga harus disesuaikan per modul. Satu resistor bersama untuk dua modul tidak menjamin kecepatan switching yang sama. Gunakan resistor gerbang terpisah untuk setiap modul dan periksa bentuk gelombangnya dengan osiloskop.

Pendinginan harus simetris. Dua modul pada heatsink yang sama perlu jarak dan aliran udara yang setara. Menempatkan satu modul di depan kipas dan satu di belakang membuat suhu keduanya berbeda. Torsi baut dan pasta thermal juga harus sama di kedua modul.

| Aspek | Satu modul kelas arus lebih tinggi | Dua modul diparalel |
|---|---|---|
| Pembagian arus | Tidak ada pembagian, seluruh arus lewat satu modul | Tidak pernah tepat sama karena selisih VCE(sat), resistor gerbang, induktansi jalur, dan kontak thermal |
| Risiko kegagalan | Housing dan driver harus mendukung | Modul yang lebih panas gagal lebih dulu, lalu modul pasangannya menanggung seluruh beban |
| Kebutuhan busbar | Mengikuti satu modul | Jalur ke kedua modul harus punya induktansi dan resistansi hampir sama |
| Resistor gerbang | Satu nilai sesuai modul | Resistor terpisah per modul, periksa bentuk gelombang dengan osiloskop |
| Pendinginan | Simetris pada satu modul | Dua modul harus punya jarak dan aliran udara setara |
| Derating total | Sesuai datasheet modul | Umumnya 0,8 sampai 0,9 dari total arus nominal |
| Contoh | FF900R12IP4 untuk menggantikan dua modul 300 A paralel | Dua modul identik dengan tata letak simetris |

## Alternatif yang Lebih Aman

Cara paling aman menambah kemampuan arus adalah memakai satu modul dengan kelas arus lebih tinggi. Misalnya mengganti dua modul 300 A paralel dengan satu modul 600 A atau 900 A seperti [FF900R12IP4](/part/ff900r12ip4/), selama dimensi housing dan driver mendukung. Satu modul menghilangkan masalah pembagian arus.

Alternatif lain adalah memperbaiki pendinginan dan menurunkan frekuensi switching. Heatsink yang lebih besar, kipas dengan tekanan statis lebih tinggi, dan pembersihan filter panel bisa menurunkan suhu case beberapa derajat. Pengurangan frekuensi carrier juga langsung mengurangi rugi switching.

Kalau paralel tetap diperlukan, deratingkan total arus di bawah jumlah arus kedua modul. Banyak desain memakai faktor 0,8 sampai 0,9 dari total arus nominal. Angka akhir tetap harus diuji dengan pengukuran suhu dan arus per modul, bukan hanya perhitungan di atas kertas.

## Checklist Sebelum Menaikkan Beban Inverter

Periksa suhu case setiap modul pada beban penuh, bandingkan dengan kurva derating, dan pastikan suhu junction masih di bawah batas. Ukur arus per modul kalau memakai paralel. Periksa torsi baut, pasta thermal, dan aliran udara.

Untuk modul pengganti dengan kelas arus lebih tinggi, lihat arsip [IGBT Modules](/ca/igbt-modules/) dan brand [Infineon](/ma/infineon/), [Semikron](/ma/semikron/), [Mitsubishi Electric](/ma/mitsubishi-electric/), serta [Fuji Electric](/ma/fuji-electric/). Baca juga [panduan modul PIM Infineon FP Series](/blog/panduan-memilih-modul-pim-infineon-fp-series/) dan [penyebab modul IGBT inverter meledak](/blog/penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian/).

Kalau butuh bantuan memilih modul dengan kelas arus yang tepat untuk panel Anda, hubungi Alfa Elektrindo melalui WhatsApp di 0812-682-6672.

## Pertanyaan yang sering muncul

### Apakah dua modul 300 A yang diparalel menjadi 600 A?

Tidak otomatis. Pembagian arus tidak pernah tepat sama karena perbedaan VCE(sat), resistor gerbang, induktansi jalur, dan kontak thermal. Banyak desain memakai faktor derating 0,8 sampai 0,9 dari total arus nominal, dan angka akhirnya tetap harus diuji dengan pengukuran suhu dan arus per modul.

### Kapan arus nominal modul bisa dipakai penuh?

Hanya pada kondisi pengujian datasheet, biasanya pada suhu case 25 atau 80 derajat Celsius tergantung produsen. Di panel tertutup, suhu case saat beban penuh bisa 70 sampai 90 derajat Celsius sehingga kemampuan arus menurun mengikuti kurva derating.

### Faktor apa yang membuat paralel gagal?

Tata letak busbar yang tidak simetris, satu resistor gerbang bersama, dan pendinginan yang tidak seimbang. Modul yang jalurnya lebih pendek atau lebih dekat kapasitor DC link mengambil arus lebih besar. Kalau modul itu gagal, modul pasangannya langsung menanggung seluruh beban.

### Apa alternatif yang lebih aman daripada memparalel?

Memakai satu modul dengan kelas arus lebih tinggi, misalnya FF900R12IP4 sebagai pengganti dua modul 300 A paralel, selama dimensi housing dan driver mendukung. Alternatif lain adalah memperbaiki pendinginan dan menurunkan frekuensi switching agar suhu case turun.

### Kenapa frekuensi switching memengaruhi derating?

Rugi switching bertambah seiring frekuensi carrier. Inverter 4 kHz membuat modul lebih dingin daripada inverter 12 kHz pada arus yang sama. Kalau frekuensi carrier dinaikkan tanpa menambah heatsink dan kipas, derating arus harus lebih agresif.
