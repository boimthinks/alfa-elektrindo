---
title: "Kode Sensor Telemecanique XS"
slug: "membaca-kode-sensor-proximity-telemecanique-xs"
long_title: "Membaca Kode Sensor Proximity Telemecanique Seri XS"
date: "2026-11-23T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/membaca-kode-sensor-proximity-telemecanique-xs.webp"
meta_description: "Kode XS1, XS4, XS6, XS7, dan XS8 menentukan bentuk dan jarak deteksi sensor Telemecanique. Salah baca satu digit berarti sensor tidak muat di braket."
img_prompt: "Photorealistic photograph of an Indonesian maintenance technician holding a Telemecanique inductive proximity sensor next to an open electrical cabinet, a second rectangular plastic sensor and a barrel sensor resting on the panel shelf, caliper and datasheet on the bench, cool factory lighting, no text, no logos."
pendahuluan: "Sensor proximity Telemecanique jarang salah karena merek, lebih sering salah karena bentuknya. Kode XS menyimpan informasi bodi, ukuran, dan jarak deteksi dalam beberapa digit, dan braket di mesin tidak bisa menyesuaikan diri dengan salah baca."
draft: false
---

Di gudang komponen, sensor Telemecanique OsiSense XS sering disimpan dalam satu kotak besar karena dianggap sejenis. Padahal bodi silinder M18, bodi kotak 40 kali 40 milimeter, dan bodi pendek untuk silinder pneumatik tidak bisa saling menggantikan di braket yang sudah dibor.

Akibatnya kerap terjadi begini: sensor pengganti datang dengan spesifikasi listrik yang benar, tetapi tidak masuk lubang pemasangan. Mesin berhenti lebih lama daripada waktu yang dihemat saat memesan.

## Digit pertama bukan nomor urut

Seri XS memakai pola yang konsisten. Dua digit pertama menandakan keluarga bentuk, digit berikutnya menunjukkan ukuran atau jarak deteksi, dan sisanya mengunci tipe output serta koneksi.

Contoh paling mudah dibandingkan di katalog kami:

| Part | Bentuk | Jarak deteksi | Output | Catu |
|---|---|---|---|---|
| XS1N18PA349D | Silinder M18 | 10 mm | PNP NO | 24 V DC |
| XS4P12AB110 | Silinder M12 | 4 mm | Analog | 24 sampai 48 V DC |
| XS618B1MAL2 | Silinder M18, kabel | 8 mm | NO | 12 sampai 48 V DC |
| XS7C1A1PBM8 | Kotak datar 40 x 40 x 15 | Zona 0 sampai 12 mm | PNP, 1 NC | 12 sampai 24 V DC |
| XS8E1A1PAL01M12 | Kotak, blok | 40 dan 60 mm | PNP NO | 12 sampai 24 V DC |
| XS9C4A2A1P20 | Silinder logam | 4 mm | PNP NO | 10 sampai 30 V DC |

Yang menarik dari tabel ini: dua sensor dengan angka 18 di kodenya, XS1N18PA349D dan XS618B1MAL2, punya jarak deteksi berbeda, 10 mm dan 8 mm. Jadi angka pada kode tidak boleh dibaca sebagai jarak deteksi.

## Bodi silinder dan bodi kotak punya batas ruang

Sensor silinder seperti XS1N18PA349D dipasang dengan mur pengunci pada braket berlubang. Keunggulannya, posisi bisa digeser maju mundur setelah braket terpasang. Untuk aplikasi yang memerlukan penyetelan halus, bentuk ini paling praktis.

Sensor kotak seperti XS7C1A1PBM8 dan XS8E1A1PAL01M12 dipakai saat arah deteksi harus sejajar permukaan mesin. Bodi XS7 yang berbentuk datar 40 kali 40 kali 15 milimeter dengan zona kerja 0 sampai 12 milimeter memungkinkan pemasangan menempel pada plat, sesuatu yang tidak bisa dilakukan sensor silinder.

XS8 dengan jarak deteksi 40 sampai 60 milimeter masuk kategori lain lagi. Sensor ini dipakai ketika objek yang dideteksi tidak bisa didekatkan ke sensor, misalnya palang pintu pengaman atau benda kerja berukuran besar di konveyor.

Kesalahan yang sering terjadi adalah mengganti XS7 dengan XS6 karena kode terlihat mirip. Bodi kotak XS7 yang datar tidak sama dengan bodi silinder XS6. Braket yang sudah ada akan sia-sia.

## Output analog yang sering disangka digital

XS4P12AB110 punya keluaran analog, bukan digital. Ini tercantum di spesifikasi: output type analogue, switching current 10 mA, rentang deteksi 4 milimeter, pemasangan non-flush, dan catu 24 sampai 48 V DC.

Karena outputnya analog, sensor ini tidak bisa langsung dipakai sebagai input on atau off di PLC tanpa modul pembaca yang sesuai. Kalau dipasang ke kartu input digital, hasilnya bisa terbaca sebagai sinyal yang selalu aktif atau tidak pernah aktif, tergantung ambang tegangan kartu.

Sebaliknya, sensor dengan output PNP seperti XS1N18PA349D dan XS7C1A1PBM8 tidak memerlukan konverter apa pun untuk masuk kartu input sourcing. Yang perlu diperiksa hanya polaritas dan logika NO atau NC yang dipakai mesin.

XS7C1A1PBM8 tercatat sebagai 1 NC, artinya kontak normalnya tertutup. Jika dipasang pada rangkaian yang mengharapkan NO, mesin akan membaca kebalikan dari keadaan sebenarnya. Ini kesalahan yang sulit dilacak karena sensor tetap menyala dengan benar.

## Flush dan non-flush menentukan jarak ke logam

Pemasangan flush berarti kepala sensor boleh tertanam rata pada braket logam. Pemasangan non-flush memerlukan ruang bebas di sekeliling kepala sensor, biasanya selebar beberapa kali diameter bodi.

XS7C1A1PBM8 terdaftar sebagai flush mountable, sedangkan XS4P12AB110 non-flush. Menukar keduanya pada braket logam yang sama akan mengubah jarak deteksi secara drastis. Sensor non-flush yang dipasang tertanam cenderung mendeteksi braketnya sendiri dan mengeluarkan sinyal terus-menerus.

Untuk mesin yang braketnya sudah terlanjur dibuat, solusi paling murah adalah menambah spacer plastik atau mengganti braket dengan bahan non-logam. Mengganti sensor menjadi tipe flush hanya menambah biaya tanpa menyelesaikan geometri pemasangan.

## Koneksi dan panjang kabel

XS1N18PA349D memakai kabel, sedangkan XS7C1A1PBM8 memakai konektor M8 3-pin dan XS9C4A2A1P20 memakai konektor M12. Perbedaan ini terlihat sepele sampai kabel di panel ternyata tidak punya konektor yang cocok.

Untuk sensor dengan kabel tetap, panjang kabel menentukan titik terminasi. Sensor yang dipasang di ujung lengan robot memerlukan kabel lebih panjang dari perkiraan karena harus melewati rangka. Menyambung kabel sensor di tengah jalur yang bergerak bukan solusi yang tahan lama.

Untuk sensor berkonektor, pastikan tipe konektor dan jumlah pin sesuai. Konektor M8 3-pin tidak bisa menerima kabel M12 4-pin tanpa adaptor, dan adaptor menambah satu titik kontak yang bisa longgar saat mesin bergetar.

Beberapa hal di sekitar sensor yang perlu diperiksa sebelum memasang, terutama jika sensor baru menggantikan unit lama dengan merek berbeda, dibahas lebih rinci di artikel [troubleshooting sensor proximity Telemecanique OsiSense XS](/blog/troubleshooting-sensor-proximity-telemecanique-osisense-xs/).

## Empat hal yang perlu dicatat sebelum memesan

Dari pengalaman menangani permintaan pengganti, ada empat data yang paling sering tidak lengkap saat pesanan masuk:

1. Bentuk bodi dan ukuran ulir, misalnya silinder M18 atau kotak datar 40 kali 40.
2. Jarak deteksi yang dibutuhkan, bukan jarak deteksi sensor lama yang kebetulan terbaca di label.
3. Tipe output dan logika: PNP atau NPN, NO atau NC, digital atau analog.
4. Jenis koneksi: kabel tetap dengan panjang tertentu, atau konektor M8 dan M12.

Foto braket pemasangan lebih membantu daripada kode part saja, karena braket menentukan bentuk bodi yang bisa dipakai.

Halaman [sensor proximity](/ca/proximity-sensors/) memuat varian Telemecanique dan merek lain yang tersedia, sedangkan [halaman brand Telemecanique](/ma/telemecanique/) mencakup limit switch dan saklar tekanan dari keluarga yang sama.

## Penutup

Membaca kode XS dengan benar menghemat satu putaran pengiriman dan satu hari henti mesin. Polanya tidak rumit, hanya perlu dibiasakan.

Jika part yang terpasang sekarang tidak lagi tersedia, kirim foto label sensor beserta braketnya ke WhatsApp [0812-682-6672](https://wa.me/628126826672) atau email mail@elektrindo.co.id. Tim kami akan mencarikan padanan yang cocok dari sisi bentuk maupun spesifikasi listrik, lalu mengirimkannya dari Batam ke lokasi Anda.
