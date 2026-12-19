---
title: "Uji IGBT dengan Multimeter"
slug: "cara-menguji-modul-igbt-dengan-multimeter"
long_title: "Cara Menguji Modul IGBT dengan Multimeter Sebelum Dipasang"
date: "2026-12-05"
kategori: "Blog"
fifu_image_url: "/img/cara-menguji-modul-igbt-dengan-multimeter.webp"
meta_description: "Langkah menguji modul IGBT dengan multimeter sebelum dipasang, dari uji dioda dan VCE pasif sampai menangkap tanda modul rusak yang tidak terlihat."
img_prompt: "Photorealistic photograph of an Indonesian technician using a digital multimeter in diode test mode on a large IGBT power module placed on a wooden workbench, red and black probes touching module terminals, notebook with handwritten readings beside it, warm workshop light, no text, no logos."
pendahuluan: "Modul IGBT baru belum tentu sehat dan modul lama sering dianggap rusak sebelum diuji. Pemeriksaan pasif dengan multimeter memberi gambaran awal yang cukup untuk menyaring modul cacat sebelum masuk ke panel. Panduan ini memaparkan urutan pengujian dan batas kemampuan alat yang perlu dipahami."
draft: false
---

Mengganti modul IGBT tanpa menguji lebih dulu adalah kebiasaan yang mahal. Modul lama dilepas karena inverter trip, modul baru dipasang, dan unit kembali mati dengan kode gangguan yang sama. Di banyak kasus, masalah sebenarnya ada di driver gerbang atau jalur busbar, bukan di modulnya.

Multimeter digital tidak bisa menggantikan uji beban pada inverter, tetapi alat ini cukup untuk memeriksa jalur dioda, mendeteksi short circuit antar terminal, dan memastikan modul pengganti dari stok gudang tidak rusak akibat penanganan yang buruk. Instrumen murah di toolbox teknisi, kalau dipakai dengan urutan yang benar, dapat menghemat satu siklus pemesanan modul.

## Batas Kemampuan Multimeter pada Modul IGBT

Multimeter hanya memberi tegangan beberapa volt pada mode dioda. Tegangan itu terlalu rendah untuk membuka gerbang IGBT yang memerlukan sekitar 5 sampai 6,4 V sebagai tegangan ambang. Karena itu, pengujian gerbang ke emitter pada modul utuh tidak akan menunjukkan konduksi seperti pada MOSFET yang bisa dibuka dengan tegangan probe.

Yang bisa diperiksa secara pasif adalah jalur dioda freewheeling dan integritas sambungan antar terminal. Pada modul dual, setiap lengan punya dioda paralel antara kolektor dan emitter. Polaritas dioda inilah yang memberi pola pengukuran berulang dan mudah dibandingkan antar lengan.

Multimeter mode dioda juga tidak dapat mendeteksi modul yang gerbangnya sudah short circuit menuju emitter kalau jalur gerbang tidak terekspos. Untuk modul dengan terminal gerbang tersedia, pengukuran tambahan tetap memberi informasi berharga. Ini juga berlaku pada modul IPM yang terminal gerbang dan drivernya tertanam di dalam resin.

## Menyiapkan Modul dan Alat Pengujian

Lepaskan modul dari panel dan letakkan di permukaan isolasi. Tunggu sampai suhu modul mendekati suhu ruang agar nilai VF tidak terdistorsi. Pilih mode uji dioda pada multimeter, bukan mode resistansi, karena mode resistansi memakai tegangan lebih rendah dan sulit memberi pola yang konsisten.

Pastikan probe merah dan hitam bersih. Ujung probe yang beroksidasi membuat pembacaan melompat dan mengaburkan hasil. Catat angka pada kertas, jangan mengandalkan ingatan, karena pengujian modul dual melibatkan minimal enam pengukuran per unit.

Periksa juga apakah modul memiliki dioda NTC. Beberapa modul IGBT menyertakan NTC pada baseplate untuk pemantauan suhu. Pengukurannya berbeda dengan dioda, dan hasilnya dipakai sebagai pembanding antara modul lama dan baru.

## Urutan Pengujian Terminal Daya

Mulai dari pengukuran antara emitor dan kolektor pada setiap lengan. Hubungkan probe hitam ke emitor dan probe merah ke kolektor untuk membaca dioda freewheeling. Modul sehat akan menunjukkan jatuh tegangan sekitar 0,4 V sampai 0,6 V. Balik probe dan pembacaan harus kosong atau tak terhingga.

Lanjutkan ke pengukuran antara kolektor dan emitor dengan polaritas berlawanan untuk memastikan tidak ada jalur pendek. Bila pada kedua arah ditemukan angka mendekati nol, modul sudah short circuit. Bila pada kedua arah ditemukan angka tak terhingga, ada kemungkinan modul terbuka karena ikatan kawat internal putus.

Pada modul sixpack atau PIM, pengujian dilakukan antara terminal P, N, U, V, dan W. Setiap kombinasi memberi informasi tentang satu jalur dioda atau satu lengan IGBT. Catat nilai per pasangan terminal agar perbedaan yang mencolok antar lengan langsung terlihat.

Untuk modul dual, uji setiap lengan secara terpisah. Modul dengan dua lengan yang sehat akan menunjukkan nilai hampir sama di kedua sisi. Selisih lebih dari 0,1 V pada modul yang sama patut dicurigai, meski belum tentu berarti modul rusak sebelum diuji lebih lanjut.

## Tanda Modul IGBT yang Sudah Rusak

Short circuit antar kolektor dan emitter adalah tanda paling jelas. Pada modul yang meledak atau terpapar lonjakan arus besar, jalur ini hampir selalu terhubung. Modul seperti ini tidak boleh dipasang kembali meski hanya satu lengan yang bermasalah, karena kerusakan satu lengan menandakan substrat sudah pernah menerima tekanan termal ekstrem.

Tanda kedua berupa residu hitam atau tanda terbakar di sekitar kapsul resin, heatsink, atau busbar. Kalau ada bekas percikan di permukaan modul, jangan mencoba menguji dan memasangnya kembali. Uap logam yang dihasilkan ledakan biasanya sudah mencemari isolasi permukaan.

Tanda ketiga adalah perubahan pembacaan yang tidak stabil. Probe yang digerakkan sedikit bisa mengubah angka dari 0,5 V ke nilai tak terhingga. Gejala ini muncul kalau ikatan solder atau kawat internal sudah retak. Modul dengan gejala ini bisa berfungsi saat dingin, tetapi gagal begitu suhu naik.

## Membandingkan Modul Lama dengan Modul Pengganti

Cara paling praktis untuk memvalidasi modul baru adalah menguji keduanya dengan metode sama. Modul lama yang diduga rusak dipakai sebagai pembanding untuk melihat pola yang normal, meskipun lengan tertentu sudah short. Lengan yang masih sehat memberi referensi nilai VF.

Kalau modul lama benar-benar semua lengannya rusak, gunakan modul dari unit lain yang masih beroperasi atau datasheet dari pabrikan sebagai acuan nilai tipikal. Nilai VF di datasheet biasanya dicantumkan untuk suhu tertentu, sehingga pembacaan di ruang ber-AC akan lebih tinggi dari suhu kerja normal.

Jangan membandingkan nilai VF antar merek sebagai penentu utama. Modul dari pabrikan berbeda bisa menunjukkan angka 0,45 V dan 0,55 V pada kondisi sehat. Yang penting adalah pola simetri antar lengan dan tidak adanya lengan yang terbuka total.

| Pengukuran | Probe merah | Probe hitam | Hasil modul sehat | Arti bila menyimpang |
|---|---|---|---|---|
| Dioda freewheeling | Kolektor | Emitor | Sekitar 0,4 V sampai 0,6 V | Di bawah 0,4 V atau nol mengarah short |
| Dioda freewheeling dibalik | Emitor | Kolektor | Tidak ada bacaan atau tak terhingga | Ada bacaan berarti jalur bocor atau short |
| Kolektor ke emitor dua arah | Kolektor lalu emitor | Emitor lalu kolektor | Tidak ada jalur pendek di kedua arah | Mendekati nol di kedua arah berarti short; tak terhingga di kedua arah berarti terbuka |
| Antar lengan modul dual | Setiap lengan | Setiap lengan | Nilai VF hampir sama | Selisih lebih dari 0,1 V patut dicurigai |

## Setelah Multimeter, Tetap Butuh Uji Aktif

Multimeter tidak dapat memastikan modul berfungsi penuh. Modul yang lolos uji pasif masih bisa gagal saat diberi tegangan gerbang dan beban. Karena itu, setelah modul terpasang dan bus DC dinaikkan, lakukan pengujian dengan beban ringan lebih dulu.

Pantau gelombang keluaran dengan osiloskop jika tersedia. Periksa bentuk sinyal gate, waktu naik dan waktu turun, serta kesimetrian pulsa antar lengan. Suhu heatsink juga harus stabil dalam beberapa menit pertama. Kenaikan suhu yang cepat pada satu titik menandakan pasta termal tidak rata atau kontak pendingin buruk.

Untuk modul pengganti yang dipesan dalam jumlah besar, uji pasif bisa menjadi filter awal. Modul yang gagal pada uji dioda langsung dikembalikan ke pemasok sebelum masuk ke lini perakitan. Praktik ini menghemat waktu teknisi dan menurunkan risiko kerusakan inverter akibat modul yang memang sudah cacat dari awal.

Modul IGBT pengganti dari seri IGBT Modules tersedia di katalog Alfa Elektrindo, termasuk seri Infineon, Semikron, Fuji, Mitsubishi, dan Starpower. Butuh bantuan memastikan kode modul yang tepat? Hubungi WhatsApp 0812-682-6672 dengan melampirkan foto label modul dan hasil pengukuran multimeter Anda.

## Pertanyaan yang sering muncul

### Kenapa gerbang IGBT tidak bisa diuji dengan multimeter?

Tegangan probe mode dioda hanya beberapa volt, terlalu rendah untuk membuka gerbang IGBT yang memerlukan sekitar 5 sampai 6,4 V sebagai tegangan ambang. Karena itu, uji gerbang ke emitor pada modul utuh tidak menunjukkan konduksi. Mengukur terminal gerbang yang terekspos tetap memberi informasi, tetapi modul IPM yang gerbangnya tertanam di resin tidak bisa diperiksa dengan cara ini.

### Mode apa yang harus dipakai pada multimeter?

Mode uji dioda, bukan mode resistansi. Mode resistansi memakai tegangan lebih rendah dan sulit memberi pola yang konsisten. Pastikan ujung probe bersih dan modul sudah mendekati suhu ruang agar nilai VF tidak terdistorsi.

### Berapa nilai VF yang wajar pada modul sehat?

Pada pengukuran emitor ke kolektor, modul sehat menunjukkan jatuh tegangan sekitar 0,4 V sampai 0,6 V. Balik probe dan pembacaan harus kosong atau tak terhingga. Perbedaan antar lengan lebih dari 0,1 V pada modul yang sama patut dicurigai meski belum tentu rusak.

### Apakah modul yang lolos uji multimeter pasti aman?

Belum tentu. Modul yang lolos uji pasif masih bisa gagal saat diberi tegangan gerbang dan beban. Setelah terpasang dan bus DC dinaikkan, lakukan uji dengan beban ringan lebih dulu, pantau gelombang keluaran dengan osiloskop jika tersedia, dan periksa suhu heatsink selama beberapa menit pertama.

### Tanda fisik apa yang langsung menandakan modul rusak?

Residu hitam atau bekas terbakar di kapsul resin, heatsink, atau busbar. Modul dengan bekas percikan seperti ini tidak boleh diuji lalu dipasang kembali. Pembacaan yang tidak stabil saat probe digerakkan sedikit juga menandakan ikatan solder atau kawat internal sudah retak.
