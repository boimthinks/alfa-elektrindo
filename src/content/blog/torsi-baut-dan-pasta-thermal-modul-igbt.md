---
title: "Torsi dan Pasta Thermal IGBT"
slug: "torsi-baut-dan-pasta-thermal-modul-igbt"
long_title: "Torsi Baut dan Pasta Thermal Modul IGBT yang Tepat"
date: "2026-12-09"
kategori: "Blog"
fifu_image_url: "/img/torsi-baut-dan-pasta-thermal-modul-igbt.webp"
meta_description: "Panduan torsi baut dan pasta thermal modul IGBT, dari urutan pengencangan, ketebalan pasta, sampai kesalahan yang membuat baseplate melengkung."
img_prompt: "Photorealistic photograph of an Indonesian maintenance technician in a gray work shirt applying a thin layer of thermal paste to the baseplate of a large IGBT power module on a clean workbench, calibrated torque wrench and datasheet beside the module, aluminum heatsink in the background, warm workshop lighting, no text, no logos."
pendahuluan: "Modul IGBT yang mahal bisa rusak dalam hitungan jam kalau pemasangannya tidak rapi. Torsi baut yang tidak merata dan pasta thermal yang terlalu tebal membuat panas menumpuk di satu titik. Panduan ini membahas urutan pengencangan dan takaran pasta yang dipakai teknisi panel."
draft: false
---

## Mengapa Torsi Baut Menentukan Umur Modul

Modul IGBT mentransfer panas dari chip ke baseplate, lalu ke heatsink. Jalur itu hanya sebaik kontak mekanisnya. Baut yang terlalu longgar menyisakan celah udara, sedangkan baut yang terlalu kencang membuat baseplate melengkung. Keduanya menaikkan thermal resistance dan mempercepat kelelahan solder.

Gejala awalnya halus. Suhu case naik beberapa derajat, inverter masih jalan, dan tidak ada alarm. Setelah beberapa siklus pemanasan, chip di area kontak buruk bekerja lebih panas dari yang lain. Kegagalan baru terlihat saat modul short circuit atau retak di sekitar sambungan.

Pada modul besar seperti [SKM200GB12T4](/part/skm200gb12t4/) atau [FF300R12KT4](/part/ff300r12kt4/), baseplate aluminium cukup tebal tetapi tetap bisa melengkung kalau urutan baut diabaikan. Produsen mencantumkan torsi dan urutan pengencangan di datasheet. Angka itu bukan saran umum, melainkan hasil perhitungan tekanan kontak dan kekuatan housing.

## Urutan Pengencangan yang Benar

Bersihkan permukaan heatsink dan baseplate dari sisa pasta lama, debu, dan minyak. Pakai kain bersih dan larutan pembersih yang tidak meninggalkan residu. Jangan menggosok dengan amplas kasar karena goresan dalam justru menjadi jalur udara.

Pasang modul tanpa pasta dulu untuk memeriksa dudukan. Pastikan tidak ada serpihan logam, ring baut, atau bekas sealant yang menonjol. Setelah itu angkat modul dan beri pasta tipis di bagian tengah baseplate. Pemasangan awal ini membantu melihat apakah modul duduk rata.

Kencangkan baut secara bertahap, bukan langsung ke torsi akhir. Mulai dari baut tengah atau pola silang sesuai petunjuk datasheet, dengan torsi sekitar setengah nilai akhir. Ulangi pola yang sama pada tahap kedua, lalu tahap ketiga sampai torsi penuh. Pola bertahap mendorong baseplate turun merata, bukan menekuk satu sisi lebih dulu.

Gunakan torque wrench yang sudah dikalibrasi. Kunci pas biasa tidak memberi kepastian angka. Untuk baut terminal daya, periksa juga apakah ring dan busbar sudah duduk rapi. Torsi terminal yang kurang membuat sambungan panas, sedangkan torsi berlebih bisa merusak ulir atau isolasi dalam modul.

## Ketebalan Pasta Thermal dan Risiko Berlebih

Pasta thermal mengisi mikrocelah antara dua permukaan logam. Lapisan yang dibutuhkan sangat tipis, umumnya puluhan mikrometer setelah modul ditekan. Pasta bukan perekat dan bukan pengganti permukaan yang tidak rata. Kalau lapisan terlalu tebal, pasta justru menjadi hambatan thermal karena konduktivitasnya jauh di bawah aluminium.

Banyak teknisi mengoles pasta seperti selai karena khawatir kurang. Cara itu keliru. Pasta berlebih akan keluar ke tepi saat baut dikencangkan, dan sebagian terperangkap di tengah. Udara yang ikut terjebak membuat kontak tidak konsisten. Pada siklus panas, pasta yang terlalu tebal juga lebih mudah mengering dan memompa keluar dari celah.

Sebarkan pasta dengan spatula tipis atau kartu plastik. Arahkan lapisan merata, tidak perlu tebal. Untuk modul dengan baseplate besar, pola garis tipis di beberapa titik lebih mudah diratakan daripada satu gumpalan besar. Setelah modul ditekan, periksa tepi baseplate. Pasta yang keluar berlebihan menandakan takaran awal terlalu banyak.

Jenis pasta juga perlu diperhatikan. Pasta berbasis silikon umum dipakai, tetapi ada pasta dengan konduktivitas lebih tinggi untuk aplikasi daya. Pilih produk yang tahan suhu kerja dan tidak cepat mengering. Jangan mencampur dua merek pasta berbeda dalam satu pemasangan karena sifatnya bisa berubah.

## Memeriksa Kerataan Baseplate dan Heatsink

Baseplate yang melengkung tidak selalu terlihat mata. Letakkan penggaris baja atau straight edge di permukaan heatsink dan lihat apakah ada celah. Pemeriksaan sederhana ini cukup untuk menyaring heatsink yang sudah rusak. Heatsink bekas bongkaran sering tergores, teroksidasi, atau tidak rata di area kontak.

Kerataan heatsink memengaruhi umur modul pengganti. Kalau heatsink lama sudah tidak rata, modul baru akan mengulang masalah yang sama. Ganti heatsink atau lakukan perataan sesuai prosedur yang aman. Jangan mengandalkan pasta tebal untuk menutupi celah, karena solusi itu hanya bertahan sebentar.

Periksa juga ulir baut dan insert mounting. Ulir yang sudah aus membuat torsi tidak tercapai meskipun kunci menunjukkan angka. Baut dengan panjang berlebih bisa menembus dasar heatsink dan merusak modul. Gunakan baut sesuai spesifikasi dan ring yang disarankan.

| Aspek | Pasta thermal tipis | Pasta thermal tebal |
|---|---|---|
| Fungsi | Mengisi mikrocelah antara baseplate dan heatsink | Menjadi hambatan thermal karena konduktivitasnya di bawah aluminium |
| Ketebalan | Umumnya puluhan mikrometer setelah modul ditekan | Berlebih, keluar ke tepi saat baut dikencangkan |
| Risiko | Tidak menutup celah mikro bila terlalu tipis | Udara terjebak, kontak tidak konsisten, pasta mengering dan memompa keluar |
| Pola oles | Disarankan tipis merata, bisa garis tipis di beberapa titik untuk baseplate besar | Gumpalan besar di tengah |

## Tanda Pemasangan yang Gagal

Suhu case yang naik cepat saat beban menengah adalah tanda awal kontak thermal buruk. Bandingkan dengan modul lain di panel yang sama. Kalau satu modul lebih panas, periksa torsi dan pasta sebelum menyimpulkan modul rusak. Termokamera membantu melihat titik panas, tetapi jangan hanya mengandalkan gambar visual.

Bekas pasta yang tidak merata di baseplate bekas bongkaran memberi petunjuk. Area yang tidak tersentuh pasta berarti tidak pernah kontak dengan heatsink. Pola seperti itu sering ditemukan pada modul yang bautnya dikencangkan dari satu sisi sampai kencang. Baseplate melengkung dan hanya bagian tepi yang menekan.

Kerusakan solder di sekitar chip juga bisa muncul sebagai retak halus. Modul yang mengalami siklus panas berlebih akan menunjukkan perubahan warna pada logam di dekat sambungan. Kalau modul sudah short circuit, penggantian saja tidak cukup. Heatsink, torsi, dan aliran udara harus diperbaiki supaya modul baru tidak bernasib sama.

## Checklist Sebelum Menutup Panel

Sebelum panel ditutup, periksa torsi semua baut mounting dan terminal. Pastikan tidak ada pasta yang menempel di terminal atau isolasi. Periksa kebersihan sirip heatsink dan arah aliran udara. Nyalakan panel tanpa beban penuh, lalu pantau suhu case selama beberapa menit.

Catat tanggal pemasangan, tipe modul, dan nilai torsi yang dipakai. Catatan ini berguna saat perawatan berikutnya. Teknisi berikutnya tidak perlu menebak apakah modul sudah pernah dibuka. Untuk kebutuhan modul pengganti, lihat arsip [IGBT Modules](/ca/igbt-modules/) dan brand [Semikron](/ma/semikron/), [Infineon](/ma/infineon/), serta [Mitsubishi Electric](/ma/mitsubishi-electric/).

Baca juga panduan [mengganti modul IGBT Semikron SKM dan BSM](/blog/panduan-mengganti-modul-igbt-semikron-skm-dan-bsm/) untuk urutan pelepasan modul dari panel. Kalau butuh modul pengganti atau konsultasi torsi sesuai datasheet, hubungi tim Alfa Elektrindo melalui WhatsApp di 0812-682-6672.

## Pertanyaan yang sering muncul

### Kenapa baut modul tidak boleh langsung dikencangkan ke torsi akhir?

Baut yang dikencangkan langsung atau dari satu sisi membuat baseplate melengkung dan hanya sebagian bidang menyentuh heatsink. Kencangkan bertahap dalam pola silang: mulai sekitar setengah torsi akhir, ulangi pola yang sama, lalu naik ke torsi penuh agar baseplate turun merata.

### Berapa tebal pasta thermal yang benar?

Lapisan yang dibutuhkan sangat tipis, umumnya puluhan mikrometer setelah modul ditekan. Pasta bukan perekat dan bukan pengganti permukaan yang tidak rata. Kalau pasta keluar berlebihan di tepi baseplate saat baut dikencangkan, berarti takaran awal terlalu banyak.

### Bagaimana memeriksa baseplate atau heatsink yang melengkung?

Letakkan penggaris baja atau straight edge di permukaan heatsink dan lihat apakah ada celah. Heatsink bekas bongkaran sering tergores, teroksidasi, atau tidak rata. Kalau sudah tidak rata, modul baru akan mengulang masalah yang sama; pasta tebal tidak menyelesaikan itu.

### Apakah pasta thermal boleh dicampur mereknya?

Jangan. Mencampur dua merek pasta berbeda dalam satu pemasangan bisa mengubah sifat pasta. Pilih produk yang tahan suhu kerja dan tidak cepat mengering, lalu oleskan merata dengan spatula tipis atau kartu plastik.

### Tanda apa yang menunjukkan modul gagal karena pemasangan?

Suhu case naik cepat saat beban menengah, dibandingkan modul lain di panel yang sama. Pada modul bekas bongkaran, bekas pasta yang tidak merata menunjukkan area yang tidak pernah kontak dengan heatsink. Periksa torsi dan pasta sebelum menyimpulkan modulnya rusak.
