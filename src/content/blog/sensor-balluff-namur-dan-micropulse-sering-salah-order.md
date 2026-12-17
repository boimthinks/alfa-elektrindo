---
title: "Sensor Balluff NAMUR"
slug: "sensor-balluff-namur-dan-micropulse-sering-salah-order"
long_title: "Sensor Balluff NAMUR dan Micropulse yang Sering Salah Order"
date: "2026-11-22T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/sensor-balluff-namur-dan-micropulse-sering-salah-order.webp"
meta_description: "Sensor Balluff NAMUR butuh penguat sinyal, bukan 24 V PLC. Transduser Micropulse butuh magnet dan ruang mati. Ini bedanya sebelum Anda memesan."
img_prompt: "Photorealistic photograph of an Indonesian maintenance engineer comparing two Balluff sensors on a steel workbench, a small stainless steel inductive sensor with M12 connector beside a long aluminum rod style position transducer with a ring magnet, hydraulic cylinder in background, workshop lighting, no text, no logos."
pendahuluan: "Dua sensor Balluff bisa terlihat sama-sama silinder stainless dan sama-sama berlabel M12, tetapi yang satu butuh penguat sinyal NAMUR dan yang lain butuh magnet posisi. Salah order satu langkah berarti sensor tidak pernah menyala di panel."
draft: false
---

Pesanan sensor Balluff yang datang salah biasanya berawal dari satu kebiasaan: memilih berdasarkan bentuk dan ukuran, bukan berdasarkan antarmuka sinyalnya. Pada sensor biner, kesalahan terlihat cepat karena sensor tidak menyala. Pada transduser posisi, kesalahan baru terasa saat mesin dijalankan dan posisi tidak pernah terbaca benar.

Katalog Balluff di Alfa Elektrindo mencakup dua keluarga yang sering tertukar dalam percakapan pembelian: sensor induktif BES dan transduser posisi magnetostriktif BTL. Keduanya bukan barang yang bisa saling menggantikan.

## Dua keluarga produk yang tidak boleh dicampur

Sensor BES menjawab pertanyaan ada atau tidak ada. Sensor ini mengeluarkan sinyal biner ketika logam masuk zona deteksinya. Contohnya M18MI-PSC50B-S04G, sensor induktif M18 dengan jarak deteksi 5 mm, tegangan 10 sampai 30 V DC, output PNP, konektor M12 4-pin, housing stainless steel, dan rating IP67.

Transduser BTL menjawab pertanyaan di posisi berapa. Sensor ini mengukur jarak secara absolut sepanjang batang dan mengirimkan nilai posisi dalam milimeter. BTL7-A501-M0300-P-S32 misalnya punya rentang pengukuran 300 mm, resolusi hingga 1 mikron, ketepatan ulang plus minus 10 mikron, dan keluaran analog 0 sampai 10 V.

Kalau kebutuhan Anda adalah "silinder hidrolik sudah sampai ujung atau belum", BES cukup. Kalau kebutuhannya "seberapa jauh silinder sudah bergerak", BTL yang dipakai. Membeli BES untuk kebutuhan kedua akan berakhir dengan banyak sensor limit di sepanjang langkah, dan itu bukan pekerjaan kecil.

## Sensor NAMUR dan kesalahan catu dua puluh empat volt

Satu part di katalog, BES 516-300-S318-S4-N, memakai antarmuka NAMUR dengan tegangan operasi 7,7 sampai 9 V DC. Angka itu bukan salah cetak. Sensor NAMUR dirancang untuk dipasang di area dengan klasifikasi Ex, dan sinyalnya dibaca oleh penguat sinyal atau barrier khusus, bukan langsung oleh kartu input PLC 24 V.

Sekilas sensor ini mirip sensor induktif biasa: housing stainless M12, pemasangan flush, jarak deteksi 1,5 mm, konektor M12 4-pin, rentang suhu -45 sampai 70 derajat Celsius. Tetapi ada dua angka lain yang menentukan pemakaiannya. Rating tekanan maksimum 500 bar menunjukkan sensor ini memang untuk ujung silinder hidrolik bertekanan tinggi. Kategori Ex ATEX 2G dan 3G menunjukkan area pemakaiannya.

Konsekuensi praktisnya sederhana. Jika sensor NAMUR disambungkan ke catu 24 V dan input digital biasa, sinyalnya tidak akan terbaca konsisten dan sensornya bisa rusak. Yang perlu dipesan bersamaan adalah penguat sinyal NAMUR yang sesuai, atau modul barrier bila area memang berklasifikasi.

Untuk pemakaian umum di panel yang tidak berklasifikasi Ex, M18MI-PSC50B-S04G lebih tepat: 10 sampai 30 V DC, output PNP, arus maksimum 200 mA, langsung masuk input PLC.

## Angka M pada tipe BTL adalah panjang pengukuran

Bagian yang paling mudah dibaca dari kode BTL adalah angka setelah huruf M. BTL7-A501-M0300-P-S32 berarti panjang pengukuran 300 mm. BTL5-E17-M1750-P-S32 berarti 1750 mm. BTL5-A11-M0300-P-S32 berarti 300 mm.

Angka itu bukan panjang total batang. Panjang total selalu lebih panjang karena ada area mati di kedua ujung yang tidak bisa membaca posisi. Datasheet selalu mencantumkan area mati ini, dan pembelian yang mengabaikannya akan berakhir dengan transduser yang tidak bisa membaca 40 sampai 60 mm pertama langkah mesin.

Sisanya adalah kode antarmuka. BTL7-A501 pada katalog mengirim tegangan analog 0 sampai 10 V dengan konektor M16 8-pin. BTL5-A11 mengirim SSI atau pulsa. BTL5-E17 mengirim Profibus. Ketiganya tidak saling tukar tanpa mengubah perangkat penerima di panel.

## Magnet bukan aksesori opsional

Transduser BTL membaca posisi lewat magnet yang bergerak di sepanjang batang. Tanpa magnet, transduser tidak menghasilkan nilai apa pun. Magnet ini part terpisah, contohnya BAM013J BTL-P-1012-4R, magnet ring dengan diameter luar 25 mm dan tebal 8 mm, terbuat dari aluminium anodized hitam, kompatibel dengan batang seri BTL5, BTL6, dan BTL7.

Magnet yang hilang saat perbaikan mesin adalah kejadian yang cukup sering. Teknisi melepas silinder, magnet tertinggal di bengkel, dan transduser dipesan ulang padahal transdusernya masih sehat. Menyimpan satu magnet cadangan di gudang komponen lebih murah daripada mengganti transduser.

Jarak antara magnet dan batang juga punya batas. Magnet yang dipasang terlalu jauh dari batang, misalnya karena braket bengkok, membuat sinyal melemah atau hilang di bagian tertentu langkah.

## Instalasi sinyal yang menentukan hasil

Untuk keluaran analog 0 sampai 10 V seperti BTL7-A501, kualitas grounding menentukan. Kabel sinyal yang dibundel bersama kabel motor inverter akan membawa noise dan membuat pembacaan bergeser beberapa milimeter. Kabel shielded dengan selubung dibumikan di satu ujung adalah syarat minimum, bukan peningkatan opsional.

Untuk SSI dan Profibus, syaratnya berbeda lagi. SSI membutuhkan pasangan clock dan data sebagai twisted pair, dan panjang kabel punya batas yang bergantung pada laju clock. Profibus membutuhkan terminasi aktif di kedua ujung segmen serta alamat node yang benar. Transduser Profibus yang alamatnya bentrok akan tampak mati total walau catu dayanya normal.

Pada sensor BES, hal yang paling sering dilanggar adalah jarak bebas logam. Sensor flush seperti M18MI-PSC50B-S04G aman dipasang rata dengan braket logam, tetapi sensor non-flush memerlukan ruang bebas di sekeliling kepala sensor. Bracket yang menutup sebagian kepala sensor membuat jarak deteksi turun dari 5 mm menjadi jauh lebih pendek.

## Cara memesan tanpa mengulang kesalahan

Empat pertanyaan yang sebaiknya dijawab sebelum memesan:

1. Keluaran apa yang dibaca panel: biner, analog 0 sampai 10 V, SSI, atau Profibus.
2. Untuk transduser, berapa panjang langkah yang harus dibaca, dan berapa area mati yang bisa ditoleransi.
3. Apakah area pemasangan berklasifikasi Ex, sehingga perlu sensor NAMUR beserta penguatnya.
4. Untuk sensor biner, tegangan catu dan tipe output: PNP atau NPN.

Jika magnet atau penguat sinyal tidak ada dalam daftar pesanan, tanyakan. Dua komponen itu yang paling sering membuat sensor baru tidak berfungsi.

Halaman [transduser Micropulse](/ca/micropulse-transducer/) memuat seri BTL yang tersedia, sedangkan [sensor proximity](/ca/proximity-sensors/) memuat varian BES. Untuk membandingkan seluruh part Balluff, halaman brand [Balluff](/ma/balluff/) menampilkan daftar lengkapnya.

## Penutup

Sensor Balluff yang tepat jarang menimbulkan masalah setelah terpasang. Masalahnya hampir selalu muncul di tahap pemesanan, ketika antarmuka sinyal dan kelengkapan aksesori tidak diperiksa.

Tim kami bisa membantu mencocokkan tipe BES atau BTL berdasarkan kondisi mesin di lapangan. Kirim foto label sensor lama atau kode part yang tertera di bodi ke WhatsApp [0812-682-6672](https://wa.me/628126826672), atau email ke mail@elektrindo.co.id. Pengiriman dilakukan dari Batam ke seluruh kawasan industri di Indonesia.
