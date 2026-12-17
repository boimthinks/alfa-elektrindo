---
title: "Photo Sensor Autonics"
slug: "photo-sensor-autonics-salah-pasang-diffuse-retroreflective"
long_title: "Sensor Autonics Salah Pasang Diffuse dan Retroreflective"
date: "2026-11-21T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/photo-sensor-autonics-salah-pasang-diffuse-retroreflective.webp"
meta_description: "Sensor Autonics sering gagal stabil bukan karena rusak, tetapi karena tipe diffuse dan retroreflective tidak cocok dengan kondisi lini di Batam."
img_prompt: "Photorealistic close-up photograph of an Indonesian technician kneeling beside a conveyor frame in a factory, holding a photoelectric sensor with a red LED beam pointed at a reflective target, reflective tape on the conveyor sticker visible, another diffuse sensor mounted nearby, dim warehouse lighting, shallow depth of field, no text, no logos."
pendahuluan: "Sensor Autonics yang gagal stabil jarang rusak. Lebih sering tipenya tidak cocok dengan kondisi lini: diffuse dipakai di permukaan mengkilap, retroreflective dipakai menembus uap. Membedakan keduanya sebelum membeli menyelamatkan operator dari false trigger yang sulit dilacak."
draft: false
---

Sensor fotoelektrik Autonics seperti BEN5M-MDT dan BRQM400-DDTA bekerja dengan dua pendekatan berbeda. Tipe diffuse membaca pantulan langsung dari objek, sedangkan retroreflective mengandalkan reflektor tetap sebagai acuan. Kitab datasheet menyebut keduanya sama-sama "photoelectric", padahal masalah di lini produksi berbeda.

Pemilihan salah satu tipe tanpa memeriksa permukaan objek, jarak, dan debu di sekitar sensor biasanya berakhir dengan alarm palsu. Sensor diganti tiga kali, hasilnya tetap sama.

## Cara sensor diffuse membaca objek

Sensor diffuse memancarkan cahaya dan mendeteksi pantulan dari permukaan objek di depannya. Jarak deteksinya, misalnya 100 mm pada BR100-DDT-P atau 400 mm pada BRQM400-DDTA, diukur pada target standar putih dengan reflektansi tertentu.

Angka di datasheet bukan janji. Permukaan hitam doff bisa menyerap sebagian besar cahaya, sehingga jarak efektifnya lebih pendek dari nominal. Permukaan mengkilap melihatkan cahaya menjauh dari penerima, sehingga deteksi putus-putus. Pada BRQM400-DDTA-C, sumber cahayanya LED merah dan housing plastik ABS, cocok untuk objek opaque di konveyor pendek.

Sensor diffuse unggul untuk pemasangan satu sisi. Pemancar dan penerima ada di satu rumah, tidak perlu reflektor dan tidak butuh kabel ke seberang. Kelemahannya, perubahan warna produk atau debu yang menempel di lensa menggeser sensitivitas.

## Retroreflective dan batas jangkauannya

Sensor retroreflective seperti BEN5M-MDT memancarkan berkas ke reflektor khusus dan membaca pantulan baliknya. Objek yang lewat di antara keduanya memutus berkas. Jarak operasi 0 sampai 5 meter dan waktu respons di bawah 1 ms membuat tipe ini stabil untuk deteksi lintasan panjang.

Karena acuannya reflektor tetap, warna objek tidak memengaruhi keputusan. Itu sebabnya retroreflective lebih aman dipakai di jalur dengan warna produk berganti-ganti. Tetapi ada syarat yang sering dilanggar di pabrik: reflektor harus bersih dan bidang pantulnya tegak lurus terhadap sensor. Reflektor yang berdebu atau miring membuat sinyal melemah dan sensor dirombak saat beban sedang tinggi.

## Jarak deteksi berubah karena faktor lapangan

Faktor pengurang jarak deteksi berlaku untuk kedua tipe, walaupun besarnya berbeda. Debu halus yang menempel di lensa depan menyerap cahaya, sehingga sinyal pantul melemah. Uap dari mesin cuci komponen atau sisa cairan pendingin menciptakan lapisan tipis yang efeknya sama.

Suhu juga memengaruhi. Rentang operasi BRQM400-DDTA adalah -25 sampai 55 derajat Celsius. Jika sensor terpasang dekat area pengering, suhu casing bisa melewati batas atas walau sensor tidak pernah menyentuh api. Kerusakan tidak langsung, tetapi deteksi mulai tidak konsisten.

Lingkungan cahaya di luar sensor sering diabaikan. Data BR100-DDT-P menyebut batas pencahayaan matahari 11.000 lux dan lampu filamen pada jarak tertentu. Lampu halogen di atas konveyor dengan sudut datang tepat ke lensa penerima bisa menaikkan arus bocor dan memicu sinyal palsu. Pemasangan kubah karet atau pelindung baja berlaku sebagai solusi sementara.

## Memilih tipe tanpa salah beli

Urutan pemeriksaan di lapangan yang saya pakai saat pelanggan meminta pengganti:

1. Periksa permukaan objek. Jika warna dan kilau bervariasi (misalnya kemasan mengkilap dan kemasan matt lewat bergantian), pilih retroreflective.
2. Ukur jarak pemasangan. Diffuse hanya jika jarak yang tersedia lebih pendek dari jangkauan nominalnya.
3. Lihat kondisi lensa. Ladang debu dan uap memerlukan tipe dengan cadangan sinyal lebih besar, biasanya retroreflective dengan reflektor besar.
4. Cocokkan tegangan. BEN5M-MDT bekerja pada 12 sampai 24 V DC; PDT (24-240 VAC/DC) tersedia untuk tegangan lebih tinggi hingga 240 V AC/DC.
5. Cek output. Tipe NPN pada BEN5M-MDT cocok untuk input PLC sourcing, tipe PNP pada BR100-DDT-P cocok untuk input sinking. Salah pilih berarti sensor berfungsi tetapi sinyal tidak sampai ke PLC.

Untuk yang masih bingung antara model-model Autonics yang ada di katalog, halaman [sensor fotoelektrik](/ca/photoelectric-sensors/) memuat daftar part lengkap dengan tipe output dan jangkauannya.

## Pemasangan yang sering memicu false trigger

Pemasangan flush di permukaan yang memantul adalah penyebab paling umum. Sensor diffuse yang menempel di plat logam mengkilap akan melihat pantulan bodi sendiri. Jarak aman minimal dua kali panjang housing dari bidang seperti itu, dan sudut kemiringan 10 sampai 15 derajat membantu.

Kabel sensor yang terlalu dekat dengan kabel motor inverter juga sering bermasalah. Induksi dV/dt dari kabel VFD masuk ke kabel sensor dan membuat output berkedip. Solusinya memisahkan rute kabel kontrol dan daya, atau memakai kabel shielded dengan selubung grounding di satu ujung.

Untuk sensor retroreflective, aturan yang sering lupa: jangan menempatkan sensor dan reflektor pada satu rel yang sama dengan beban yang bergetar keras. Pergeseran beberapa milimeter sudah cukup membuat berkas meleset.

## Sensor Autonics yang tersedia di katalog

Katalog Alfa Elektrindo mencakup beberapa model yang sering diminta untuk lini di Batam:

| Part | Tipe | Jarak deteksi | Output | Catatan |
|---|---|---|---|---|
| BEN5M-MDT | Retroreflective | 0 sampai 5 meter | NPN | Respons di bawah 1 ms, IP67 |
| BR100-DDT-P | Diffuse | 100 mm | PNP open collector | Target opaque dan transparan |
| BRQM400-DDTA | Diffuse | 400 mm | PNP dan NPN | Housing ABS, sertifikasi CE dan UL |
| BRQM400-DDTA-C | Diffuse | 400 mm | Desain berbeda | LED merah, sertifikasi CE dan RoHS |
| BRQM100-DDTA-P | Diffuse | 100 mm | PNP open collector | Kabel 2 m, diameter 4 mm |
| PDT (24-240 VAC/DC) | Through-beam atau separate | 0 sampai 20 meter | PNP atau NPN | Tegangan AC/DC, IP67 |

Jika tipe yang terpasang sekarang tidak ditemukan, kirim foto label sensor dan posisi pemasangannya ke WhatsApp kami. Tim akan bantu mencocokkan model pengganti berdasarkan tiga hal: jenis pantulan, jarak, dan tegangan suplai.

## Penutup

Sensor foto Autonics tidak mahal, tetapi downtime lini karena alarm palsu jauh lebih mahal dari harganya. Sebelum memesan pengganti, pastikan masalahnya benar pada tipe sensor, bukan pada pemasangan.

Konsultasi stok dan penawaran untuk sensor Autonics bisa dilakukan lewat WhatsApp [0812-682-6672](https://wa.me/628126826672) atau email mail@elektrindo.co.id. Kami melayani pengiriman ke seluruh kawasan industri di Kepulauan Riau dan sekitarnya.
