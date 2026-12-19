---
title: "Kelas Tegangan Modul IGBT"
slug: "memilih-kelas-tegangan-modul-igbt-bus-dc"
long_title: "Memilih Kelas Tegangan Modul IGBT untuk Bus DC Inverter"
date: "2026-12-07"
kategori: "Blog"
fifu_image_url: "/img/memilih-kelas-tegangan-modul-igbt-bus-dc.webp"
meta_description: "Panduan memilih kelas tegangan modul IGBT 600 V, 1200 V, dan 1700 V berdasarkan tegangan bus DC inverter, margin lonjakan switching, dan pemakaian motor."
img_prompt: "Photorealistic industrial photograph of an open three-phase inverter cabinet showing a large IGBT module on a heatsink, DC bus capacitors and busbars visible, an Indonesian engineer holding a clamp meter in the background, cool panel lighting, no text, no logos."
pendahuluan: "Salah memilih kelas tegangan modul IGBT membuat penggantian terlihat berhasil di awal lalu gagal beberapa minggu kemudian. Kelas tegangan ditentukan oleh tegangan bus DC, bukan hanya tegangan motor yang tertulis di nameplate. Panduan ini memaparkan cara menghitungnya dengan margin yang wajar."
draft: false
---

Modul IGBT 600 V dan 1200 V kadang tampak serupa dari sisi arus dan ukuran. Yang membedakan adalah batas tegangan kolektor-emitor yang sanggup ditahan saat saklar mati. Pada inverter 3 fasa 400 V AC, memakai modul kelas 600 V bukan penghematan, melainkan kegagalan yang tinggal menunggu waktu.

Kesalahan ini sering terjadi ketika teknisi mencari pengganti hanya berdasarkan arus pada label lama. Kode modul yang sudah pudar membuat orang mengambil asumsi bahwa semua modul 100 A bisa saling menggantikan. Padahal kelas tegangan adalah syarat pertama yang harus cocok sebelum arus, housing, dan konfigurasi diperiksa.

## Mengapa Kelas Tegangan Bukan Sekadar Angka

Tegangan pada modul IGBT tidak hanya ditentukan oleh sumber listrik. Saat IGBT memutus arus, energi yang tersimpan di induktansi jalur menambah lonjakan tegangan di atas tegangan bus. Lonjakan ini datang dari busbar, kabel motor, dan induktansi internal modul.

Karena itu, modul tidak pernah dipilih tepat pada tegangan bus nominal. Ada margin yang harus disisakan untuk lonjakan, variasi tegangan jaringan, dan kondisi puncak saat motor berhenti mendadak. Margin inilah yang membedakan modul 600 V dari 1200 V pada aplikasi yang terlihat mirip.

Kelas tegangan juga mempengaruhi rugi daya. Modul dengan tegangan lebih tinggi umumnya memiliki tegangan jenuh sedikit lebih besar. Memilih kelas jauh di atas kebutuhan menambah rugi konduksi, sementara memilih kelas di bawah kebutuhan menghilangkan margin keselamatan.

## Menghitung Tegangan Bus DC dari Tegangan Motor

Inverter 3 fasa menyearahkan tegangan AC menjadi DC sebelum diolah kembali menjadi AC dengan frekuensi dan tegangan variabel. Pada kondisi tanpa beban dan jaringan normal, tegangan bus DC mendekati nilai puncak tegangan jala-jala.

Untuk jaringan 400 V AC antar fasa, puncak tegangannya sekitar 565 V. Angka ini berasal dari 400 V dikalikan akar dua. Pada jaringan 230 V AC antar fasa, tegangan bus berada di kisaran 325 V. Untuk jaringan 690 V AC, tegangan bus mendekati 975 V.

Angka tersebut belum memperhitungkan toleransi jaringan. Jaringan yang naik 10 persen membuat bus DC pada sistem 400 V mendekati 620 V. Inilah sebabnya modul 600 V tidak layak dipakai pada inverter 400 V, meski pada kertas tegangan bus terlihat hanya 565 V.

## Menambahkan Margin untuk Lonjakan Switching

Saat IGBT memutus arus, tegangan kolektor-emitor bisa melonjak jauh di atas tegangan bus. Besarnya lonjakan bergantung pada induktansi jalur dan kecepatan perubahan arus. Busbar yang panjang, kabel motor yang terlalu panjang, atau sambungan yang longgar memperbesar lonjakan ini.

Praktik umum di industri memakai margin sekitar dua kali tegangan bus untuk memilih kelas modul. Pada sistem 400 V dengan bus 565 V, modul 1200 V memberi margin yang memadai. Pada sistem 230 V dengan bus 325 V, modul 600 V masih masuk akal karena marginnya mendekati dua kali.

Margin juga dipengaruhi suhu. Datasheet modul mencantumkan penurunan kemampuan menahan tegangan pada suhu tinggi. Modul yang diuji di laboratorium pada suhu ruang bisa tampak aman, tetapi di panel bersuhu 60 °C batasnya menurun.

## Tabel Kelas Tegangan dan Pemakaian

Tabel berikut merangkum pemetaan kelas tegangan terhadap aplikasi yang umum dijumpai di lapangan, beserta contoh part dari katalog.

| Kelas modul | Tegangan bus khas | Aplikasi | Contoh part |
| --- | --- | --- | --- |
| 600 V | Sekitar 325 V | Inverter 230 V AC, drive kecil, peralatan rumah tangga industri | [SKM195GB066D](/part/skm195gb066d/), [CM600E3U-12NF](/part/cm600e3u-12nf/), [6MBP50RA060](/part/6mbp50ra060/) |
| 1200 V | Sekitar 565 V | Inverter 400 V AC, drive motor pabrik, UPS, kompresor | [FF300R12KT4](/part/ff300r12kt4/), [SKM200GB12T4](/part/skm200gb12t4/), [CM300DY-24T](/part/cm300dy-24t/) |
| 1700 V | Sekitar 975 V | Inverter 690 V AC, aplikasi tambang dan industri berat | [FS150R17KE3FG-S1](/part/fs150r17ke3fg-s1/) |

Angka pada tabel adalah titik awal, bukan patokan mutlak. Aplikasi dengan kabel motor sangat panjang atau beban regeneratif membutuhkan margin lebih besar dan sering memakai snubber tambahan. Sebaliknya, aplikasi bertegangan rendah dengan bus stabil bisa memakai kelas paling dekat selama perhitungan lonjakan menunjukkan margin cukup.

## Akibat Memilih Kelas Terlalu Rendah

Modul dengan kelas tegangan terlalu rendah bisa bertahan saat commissioning karena beban masih ringan. Kerusakan biasanya muncul ketika motor berhenti mendadak, beban berubah cepat, atau jaringan naik pada jam sibuk. Pada saat itu, lonjakan tegangan menembus batas modul dan avalanche terjadi di dalam chip.

Gejala kerusakan sering tidak langsung berupa ledakan. Modul bisa mengalami kebocoran arus yang meningkat, sehingga suhu naik perlahan dan inverter trip overheat. Pada pemeriksaan, modul tampak baik secara mekanis, tetapi tahanan isolasinya sudah menurun.

Kerusakan juga bisa merembet ke kapasitor DC link dan dioda penyearah. Lonjakan yang tidak tertahan modul akan mencari jalur lain di sirkuit. Karena itu, mengganti modul dengan kelas yang salah bisa menimbulkan biaya perbaikan berlapis.

## Cara Memilih Saat Kode Modul Asli Hilang

Mulai dari nameplate motor dan tegangan jaringan, bukan dari kode modul yang tersisa. Hitung tegangan bus, tambahkan toleransi jaringan, lalu terapkan margin lonjakan. Setelah kelas tegangan ditentukan, baru cari modul dengan arus yang sesuai pada suhu case kerja.

Periksa juga konfigurasi modul lama. Modul dual, sixpack, dan PIM tidak bisa saling menggantikan meski kelas tegangannya sama. Untuk modul PIM, kelas tegangan harus dibaca bersama konfigurasi penyearah internalnya. Artikel [panduan modul PIM Infineon FP series](/blog/panduan-memilih-modul-pim-infineon-fp-series/) membahas cara membaca kode tersebut.

Kalau unit sudah dimodifikasi sebelumnya, jangan percaya pada modul yang terpasang. Bisa jadi modul itu sendiri sudah salah kelas sejak penggantian sebelumnya. Telusuri tegangan kerja inverter dari dokumen manual atau dari trafo suplai yang melayani panel.

## Checklist Memilih Kelas Tegangan

- Catat tegangan jaringan dan tegangan motor dari nameplate.
- Hitung tegangan bus DC dari nilai puncak tegangan jaring-jaring.
- Tambahkan toleransi jaringan minimal 10 persen.
- Perhitungkan lonjakan switching dari panjang busbar dan kabel motor.
- Cocokkan konfigurasi modul, bukan hanya kelas tegangan dan arus.
- Bandingkan ketahanan tegangan pada suhu kerja, bukan hanya pada 25 °C.

Modul IGBT dengan kelas tegangan yang tepat adalah fondasi perbaikan inverter yang tahan lama. Katalog [IGBT Modules](/ca/igbt-modules/) di Alfa Elektrindo memuat pilihan kelas 600 V, 1200 V, dan 1700 V dari beberapa pabrikan. Untuk konsultasi kecocokan modul, hubungi WhatsApp 0812-682-6672 dengan menyertakan data nameplate motor dan tegangan jaringan panel.

## Pertanyaan yang sering muncul

### Bagaimana menghitung tegangan bus DC dari tegangan jaringan?

Kalikan tegangan AC antar fasa dengan akar dua. Untuk jaringan 400 V AC, tegangan bus DC sekitar 565 V. Untuk 230 V AC sekitar 325 V, dan untuk 690 V AC sekitar 975 V. Tambahkan toleransi jaringan minimal 10 persen, misalnya jaringan 400 V yang naik 10 persen mendekati bus 620 V.

### Kenapa modul 600 V tidak layak untuk inverter 400 V?

Karena tegangan bus 565 V ditambah toleransi jaringan dan lonjakan switching saat IGBT memutus arus sudah mendekati atau melewati batas 600 V. Praktik umum memakai margin sekitar dua kali tegangan bus, sehingga sistem 400 V memakai modul 1200 V.

### Apa akibat memilih kelas tegangan terlalu rendah?

Modul bisa bertahan saat commissioning beban ringan, tetapi rusak ketika motor berhenti mendadak atau beban berubah cepat. Lonjakan menembus batas modul dan terjadi avalanche di dalam chip. Kerusakan bisa berupa kebocoran arus yang menaikkan suhu, lalu merembet ke kapasitor DC link dan dioda penyearah.

### Kelas tegangan apa saja yang tersedia di katalog?

Kelas 600 V untuk inverter 230 V AC seperti SKM195GB066D, CM600E3U-12NF, dan 6MBP50RA060. Kelas 1200 V untuk inverter 400 V AC seperti FF300R12KT4, SKM200GB12T4, dan CM300DY-24T. Kelas 1700 V untuk sistem 690 V AC seperti FS150R17KE3FG-S1.

### Bagaimana memilih jika kode modul lama sudah hilang?

Mulai dari nameplate motor dan tegangan jaringan, bukan dari kode yang tersisa. Hitung tegangan bus, tambahkan toleransi jaringan dan margin lonjakan, baru cari modul dengan arus sesuai pada suhu case kerja. Jangan percaya pada modul yang terpasang karena bisa jadi sudah salah kelas sejak penggantian sebelumnya.
