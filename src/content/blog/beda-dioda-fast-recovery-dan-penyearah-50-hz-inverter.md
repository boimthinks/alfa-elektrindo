---
title: "Dioda Fast Recovery vs Penyearah"
slug: "beda-dioda-fast-recovery-dan-penyearah-50-hz-inverter"
long_title: "Beda Dioda Fast Recovery dan Penyearah 50 Hz di Inverter"
date: "2026-12-26T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/beda-dioda-fast-recovery-dan-penyearah-50-hz-inverter.webp"
meta_description: "Perbedaan dioda fast recovery seperti IXYS DSEI2X dengan dioda penyearah 50 Hz seperti SKKD dan MDD agar tidak salah pasang di sirkuit inverter."
img_prompt: "Photorealistic close-up photograph of an Indonesian electrical technician inspecting an IXYS SOT-227B fast recovery diode module next to a Semikron SEMIPACK rectifier diode module on an industrial workbench, digital multimeter and heatsink in the background, warm workshop lighting, no text, no logos."
pendahuluan: "Ketika membaca datasheet modul dioda, teknisi sering hanya menyamakan rating tegangan 1200 V dan arus rata-rata 100 A. Padahal mengganti dioda fast recovery dengan dioda penyearah jala-jala 50 Hz di sisi DC-DC atau freewheeling inverter menyebabkan dioda kepanasan ekstrem dan langsung merusak modul IGBT pasangannya."
draft: true
---

Di kategori [Diodes](/ca/diodes/), dua modul bisa memiliki kapasitas arus dan tegangan yang tampak serupa di permukaan. Namun dari sisi kecepatan memutus arus balik, dioda penyearah frekuensi jala-jala 50 Hz berbeda total dengan dioda pemulihan cepat atau Fast Recovery Epitaxial Diode (FRED). Menukar kedua jenis ini saat perbaikan inverter atau mesin las industri berujung pada kegagalan komponen dalam hitungan menit.

## Apa Itu Reverse Recovery Time pada Dioda

Saat dioda menghantarkan arus maju (forward bias) lalu tegangan tiba-tiba berbalik arah (reverse bias), dioda tidak serta-merta langsung memblokir arus pada detik nol. Muatan listrik yang masih tersimpan di sambungan semikonduktor harus dikosongkan dulu, sehingga muncul arus balik singkat yang disebut arus reverse recovery. Lama waktu sampai arus balik ini turun kembali mendekati nol disebut reverse recovery time atau trr.

Pada jaringan AC 50 Hz atau 60 Hz, satu siklus berlangsung selama 16,6 hingga 20 milidetik, sehingga waktu pemulihan beberapa mikrodetik tidak menjadi masalah besar. Sebaliknya, pada rangkaian switching [IGBT Modules](/ca/igbt-modules/), konverter DC-DC, atau brake chopper yang bekerja pada frekuensi 4 kHz hingga puluhan kilohertz, pergantian siklus terjadi dalam hitungan mikrodetik. Jika dioda lambat menutup saat IGBT menyala, arus hubung singkat dari DC bus mengalir langsung melewati dioda yang belum pulih dan membakar chip IGBT serta diodanya sekaligus.

## Peran Dioda Penyearah 50 Hz di Tahap Input Jala Jala

Dioda penyearah standar (line rectifier) dirancang khusus untuk menangani arus besar pada frekuensi rendah 50 Hz atau 60 Hz di sisi input panel, seperti mengubah sumber 380 V AC tiga fasa menjadi tegangan DC link. Fokus desainnya adalah tegangan jatuh maju (VF) serendah mungkin untuk menekan panas konduksi dan ketahanan arus lonjakan puncak (IFSM) serta nilai I2t yang besar saat terjadi gangguan sesaat.

Contoh di katalog dari brand [Semikron](/ma/semikron/) dan [IXYS](/ma/ixys/) adalah seri SEMIPACK [SKKD 100/16](/part/skkd-100-16/) (1600 V, 100 A, IFSM 2500 A), [SKKD 162/16](/part/skkd-162-16/) (1600 V, 160 A, IFSM 6000 A), [MDD 95-16N1B](/part/mdd-95-16n1b/) (1600 V, 120 A, paket TO-240AA), [MDD 162-16N1B](/part/mdd-162-16n1b/) (1600 V, 165 A), hingga [MDD 312-16N1](/part/mdd-312-16n1/) (1600 V, 310 A). Rincian arsitektur internal keluarga modul tersebut dapat dipelajari lebih lanjut di [panduan modul daya IXYS MCC MCD MDD dan penyearah VVZ](/blog/panduan-modul-daya-ixys-mcc-mcd-mdd-penyearah-vvz/) serta [panduan modul Semikron SEMIPACK](/blog/panduan-modul-semikron-semipack-skkt-skkh-skkd-skke/).

## Peran Dioda Fast Recovery di Sirkuit Switching Cepat

Dioda fast recovery seperti keluarga FRED dari IXYS dioptimalkan untuk meminimalkan muatan reverse recovery (Qrr) dengan waktu trr di kisaran puluhan nanodetik. Modul ini dipasang pada posisi yang berhadapan langsung dengan pensaklaran IGBT atau MOSFET berkecepatan tinggi, seperti dioda freewheeling eksternal, rangkaian clamp, mesin las inverter, suplai daya switching, serta jalur disipasi induktif brake chopper.

Di katalog Alfa Elektrindo tersedia beberapa varian miniBLOC (SOT-227B) dan diskrit daya seperti [DSEI2X101-12A](/part/dsei2x101-12a/) (1200 V, 2x 96 A atau 192 A paralel, trr 35 ns ultra-fast), [DSEI2X101-06A](/part/dsei2x101-06a/) (600 V, 2x 96 A, trr 35 ns), dan [DSEI2X31-06C](/part/dsei2x31-06c/) (600 V, 2x 30 A, trr 35 ns). Untuk kebutuhan kemasan TO-247, tersedia [DSEI2X61-12B](/part/dsei2x61-12b/) (1200 V, 120 A, trr 50 ns) dan [DLA60I1200HA](/part/dla60i1200ha/) (1200 V, 60 A). Pada bagian chopper pengereman yang menampung energi balik motor, kecocokan karakteristik dioda pemulihan cepat juga dibahas pada [fungsi brake chopper modul rectifier Infineon DDB6U](/blog/fungsi-brake-chopper-modul-rectifier-infineon-ddb6u/).

## Perbandingan Dioda Fast Recovery dan Penyearah Standar

Tabel berikut meringkas perbedaan karakter kedua kelompok dioda agar teknisi tidak tertukar saat memesan pengganti untuk bagian input dan bagian keluaran inverter.

| Parameter Teknis | Dioda Penyearah 50 Hz (Line Rectifier) | Dioda Fast Recovery / FRED |
|---|---|---|
| Waktu Pemulihan Balik (trr) | Lambat, kisaran mikrodetik hingga puluhan mikrodetik | Ultra-cepat, 35 ns hingga 50 ns |
| Frekuensi Kerja Ideal | 50 Hz sampai 400 Hz | Beberapa kHz sampai puluhan kHz |
| Kekuatan Lonjakan Arus (IFSM) | Sangat tinggi (misalnya 2500 A s.d. 9600 A pada SKKD/MDD) | Moderat, tidak dirancang untuk lonjakan charging jala-jala tanpa proteksi |
| Tegangan Jatuh Maju (VF) | Relatif lebih rendah untuk arus kontinu besar | Sedikit lebih tinggi, misalnya 1,25 V hingga 1,7 V pada seri DSEI2X |
| Contoh Part di Katalog | SKKD 100/16, SKKD 162/16, MDD 95-16N1B, MDD 162-16N1B | DSEI2X101-12A, DSEI2X101-06A, DSEI2X61-12B, DSEI2X31-06C |

## Risiko Salah Tukar dan Cara Memeriksanya

Jika dioda penyearah 50 Hz dipasang ke jalur freewheeling atau mesin las inverter berfrekuensi tinggi, arus reverse recovery akan memicu lonjakan panas besar di setiap siklus switching. Dioda cepat mengalami thermal runaway lalu short circuit, yang sering menyeret IGBT atau sekring semikonduktor ikut putus seketika. Sebaliknya, memaksa memakai dioda fast recovery berarus pas-pasan di sisi input jembatan jala-jala yang tidak dilengkapi pembatas arus awal bisa membuat dioda rusak saat terjadi lonjakan arus hubung singkat jaringan atau pengisian kapasitor.

Untuk memastikan penggantian tepat di lapangan, perhatikan empat hal berikut:

1. Telusuri posisi modul di dalam skema atau jalur kabel panel: apakah langsung terhubung ke input AC 380 V tiga fasa (tahap rectifier) atau terhubung ke rel DC bersama IGBT dan transformator frekuensi tinggi (tahap switching).
2. Jangan hanya membaca angka arus dan voltase pada bodi, tetapi periksa kode keluarga serinya. Huruf DSEI atau FRED menandakan tipe cepat, sedangkan SKKD, MDD, atau [stud diode Semikron SKN dan SKR](/blog/perbedaan-stud-diode-semikron-skn-dan-skr-pada-heatsink/) adalah tipe penyearah frekuensi jala-jala.
3. Periksa kondisi modul dengan mode dioda multimeter mengikuti prosedur pada panduan [cara menguji modul IGBT dengan multimeter](/blog/cara-menguji-modul-igbt-dengan-multimeter/), sebab pengujian mode dioda dasar tidak dapat mengukur kecepatan trr sehingga kode part di label tetap menjadi penentu utama.
4. Pastikan kekencangan baut terminal, torsi ke heatsink, dan kebersihan pasta thermal kembali sesuai standar agar tidak timbul hotspot pada baseplate.

Apabila tim perawatan pabrik Anda di Batam maupun wilayah lain di Indonesia membutuhkan pasokan dioda fast recovery IXYS DSEI, modul penyearah Semikron SKKD, atau konsultasi penggantian dioda industri yang sulit ditemukan, hubungi CV. Alfa Elektrindo melalui WhatsApp di 0812-682-6672 atau email mail@elektrindo.co.id.

## Pertanyaan yang Sering Diajukan Seputar Dioda Fast Recovery dan Penyearah

### Apakah dioda fast recovery boleh dipasang untuk menggantikan dioda penyearah 50 Hz

Secara fungsi penyearahan frekuensi rendah tetap bekerja, asalkan rating arus maju rata-rata, tegangan VRRM, dan ketahanan lonjakan arus IFSM mencukupi untuk beban masuk. Namun secara biaya biasanya lebih mahal, tegangan jatuh majunya sedikit lebih besar, dan ketahanan arus hubung singkat sesaatnya umumnya lebih rendah dibanding modul SKKD atau MDD berukuran setara.

### Apakah dioda penyearah biasa seperti MDD bisa dipakai di mesin las inverter

Tidak bisa pada tahap keluaran sekunder atau rangkaian inverter berfrekuensi puluhan kilohertz. Mesin las inverter membutuhkan dioda fast recovery berkecepatan puluhan nanodetik seperti seri DSEI2X; memakai dioda penyearah 50 Hz di sisi keluaran akan membuatnya langsung kepanasan dan pecah saat busur las menyala.

### Bagaimana cara membedakan dioda fast recovery dan dioda biasa hanya dengan multimeter

Multimeter standar hanya mampu mengukur tegangan jatuh maju (VF) dan memeriksa apakah dioda short atau putus, bukan mengukur parameter waktu pemulihan balik trr dalam satuan nanodetik. Untuk membedakannya secara pasti, selalu baca kode part number pada bodi komponen dan cocokkan dengan datasheet pabrikan.

### Kenapa pada modul DSEI2X101-12A tertulis arus 2x 96 A bukan langsung 192 A

Karena di dalam kemasan SOT-227B tersebut terdapat dua dioda terpisah secara elektrik (dual independent). Jika kedua dioda dipakai bersama secara paralel untuk satu jalur dengan pembagian arus yang simetris, kapasitas arusnya dapat mencapai 192 A, namun jika dipakai terpisah untuk dua jalur maka batas masing-masing sisi adalah 96 A pada suhu case acuan datasheet.
