---
title: "Resistor Pre-Charge DC Link"
slug: "resistor-pre-charge-pengisian-kapasitor-dc-link"
long_title: "Resistor Pre-Charge Pengisian Kapasitor DC Link Inverter"
date: "2026-12-16T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/resistor-pre-charge-pengisian-kapasitor-dc-link.webp"
meta_description: "Fungsi resistor pre-charge saat inverter pertama kali dinyalakan, cara menghitung nilai dan dayanya, serta gejala yang muncul kalau komponen ini dilewati."
img_prompt: "Photorealistic photograph of an Indonesian technician in a navy work shirt connecting a ceramic wirewound resistor across a contactor on a DC link capacitor bank inside an industrial inverter panel, screwdriver in hand, capacitor bank and busbar visible behind, cool workshop lighting, no text, no logos."
pendahuluan: "Saat inverter dinyalakan, kapasitor DC link masih kosong dan bertindak seperti korsleting sesaat. Resistor pre-charge yang menahan arus awal itu sering dianggap komponen pelengkap, padahal tanpanya kontaktor dan sekring bisa rusak dalam hitungan milidetik."
draft: true
---

Inverter yang baru dinyalakan tidak langsung bekerja seperti saat beroperasi. Ada satu momen singkat di mana kapasitor DC link masih kosong, dan pada momen itu arus yang mengalir bisa berkali-kali lipat arus normalnya. Resistor pre-charge adalah komponen yang mengatur momen tersebut.

Banyak panel inverter tua masih berfungsi dengan resistor pre-charge yang terpasang sejak awal. Masalah muncul ketika panel direkondisi: resistor dilepas karena dianggap tidak perlu, atau diganti dengan nilai sembarang karena yang lama sudah pecah. Beberapa minggu kemudian kontaktor utama lengket atau sekring putus berulang.

## Kenapa kapasitor kosong berbahaya

Kapasitor DC link menyimpan energi untuk menyuplai modul IGBT saat switching. Pada inverter dengan daya puluhan kilowatt, kapasitornya bisa mencapai ribuan mikrofarad. Saat tegangan belum ada, kapasitor berperilaku seperti kawat yang dihubungkan singkat.

Begitu kontaktor utama menutup dan tegangan tiga fasa masuk, arus pengisian mengalir sebesar tegangan dibagi resistansi total jalur. Resistansi jalur itu sangat kecil, hanya kabel, busbar, dan resistansi internal kapasitor. Hasilnya arus puncak yang sangat tinggi dalam waktu sangat singkat.

Arus puncak ini punya dua efek. Pertama, kontaktor menerima lonjakan arus pada kontaknya. Kontak yang berulang kali menutup dengan lonjakan tinggi akan mengalami pitting, lalu lengket. Kedua, sekring semikonduktor yang melindungi modul bisa terputus karena arus pengisian dianggap gangguan.

Resistor pre-charge memperlambat pengisian dengan membatasi arus, sehingga kapasitor terisi dalam waktu yang terkendali.

## Cara kerja rangkaian pre-charge

Rangkaian pre-charge sederhana terdiri dari resistor yang dihubungkan seri dengan jalur pengisian, lalu sebuah kontaktor atau relay yang mem-bypass resistor setelah pengisian selesai.

Urutan kerjanya seperti ini: saat panel diberi tegangan kontrol, kontaktor pre-charge menutup dan arus masuk melalui resistor. Kapasitor terisi perlahan sampai tegangan DC mendekati tegangan puncak jala-jala. Setelah waktu tunda tertentu, kontaktor utama menutup dan mem-bypass resistor. Sejak titik itu, arus berjalan langsung tanpa hambatan resistor.

Ada juga desain yang memakai resistor secara permanen pada jalur pengisian untuk panel daya kecil. Untuk panel besar, resistor permanen akan menghasilkan panas terus-menerus sehingga tidak ekonomis dan tidak aman.

Sistem yang dikendalikan PLC atau board kontrol biasanya punya logika: cek tegangan DC, tunggu sampai ambang tertentu, baru tutup kontaktor utama. Kalau logika ini tidak ada, urutan pre-charge harus dijalankan manual atau oleh timer.

## Menghitung nilai resistor

Perhitungan nilai resistor pre-charge dimulai dari dua hal: tegangan DC link dan kapasitansi total.

Konstanta waktu pengisian adalah resistansi dikali kapasitansi. Untuk kapasitor 2200 mikrofarad dan resistor 100 ohm, konstanta waktunya 0,22 detik. Dalam praktik, pengisian dianggap selesai setelah tiga sampai lima konstanta waktu, yaitu sekitar satu detik. Waktu inilah yang harus dicocokkan dengan timer atau logika kontrol di panel.

Nilai resistor juga menentukan arus puncak awal. Pada tegangan DC 560 volt dan resistor 100 ohm, arus awal sekitar 5,6 ampere. Angka ini jauh lebih kecil dibanding arus pengisian langsung yang bisa mencapai ratusan ampere, dan masih dalam kemampuan kontaktor serta sekring.

Kalau resistor terlalu kecil, arus awal tetap terlalu tinggi. Kalau terlalu besar, pengisian terlalu lama dan resistor menerima beban panas lebih lama.

## Menghitung daya dan memilih tipe resistor

Resistor pre-charge bekerja singkat tetapi menerima energi yang tidak kecil. Energi yang diserap saat pengisian adalah setengah kali kapasitansi dikali kuadrat tegangan. Untuk kapasitor 2200 mikrofarad pada 560 volt, energinya sekitar 345 joule.

Energi itu dilepas dalam waktu kurang dari satu detik. Daya sesaatnya bisa mencapai ratusan watt meskipun rata-ratanya kecil. Karena itu resistor yang dipakai bukan resistor film biasa, melainkan resistor wirewound keramik yang mampu menahan lonjakan energi.

Nilai daya pada bodi resistor, misalnya 50 watt atau 100 watt, menunjukkan kemampuan disipasi berkelanjutan, bukan kemampuan menahan lonjakan sesaat. Datasheet resistor wirewound biasanya mencantumkan kurva energi pulsa yang menunjukkan berapa joule yang bisa diserap dalam durasi tertentu.

Prinsip aman: pilih resistor dengan kemampuan pulsa minimal dua kali energi pengisian yang dihitung. Lebih besar tidak apa-apa selama dimensi dan tata letak panel memungkinkan.

## Gejala ketika pre-charge dilewati atau salah nilai

Ada beberapa gejala yang muncul saat rangkaian pre-charge bermasalah, dan gejalanya sering disalahartikan sebagai kerusakan modul.

Kontaktor utama lengket adalah gejala paling umum. Kontak yang menutup dengan arus pengisian tinggi mengalami pitting, lalu menempel. Operator mengeluhkan panel tidak bisa dimatikan atau muncul alarm kontaktor.

Sekring semikonduktor putus berulang juga sering terjadi. Sekring diganti, panel sempat jalan, lalu putus lagi tanpa sebab yang jelas. Kalau sekring putus tepat saat inverter dinyalakan, bukan saat beban penuh, pre-charge perlu dicurigai.

Gejala lain adalah board kontrol mati mendadak atau relay pada board kontrol rusak. Lonjakan arus pengisian bisa menurunkan tegangan kontrol sesaat, dan relay yang memutus-menyambung cepat akan cepat aus.

Pada panel dengan kapasitor besar, kontaktor utama bisa mengeluarkan bunyi "pop" keras saat menutup. Bunyi itu adalah tanda lonjakan arus, bukan tanda kontaktor berkualitas buruk.

| Gejala | Bagian yang perlu dicurigai | Penyebab umum |
|---|---|---|
| Kontaktor utama lengket | Kontak kontaktor | Lonjakan arus pengisian tinggi membuat kontak mengalami pitting lalu menempel |
| Sekring semikonduktor putus saat start | Sekring seri seperti 170M6148 | Arus pengisian terlalu tinggi sehingga dianggap gangguan |
| Board kontrol mati mendadak atau relay rusak | Relai pada board kontrol | Lonjakan arus pengisian menurunkan tegangan kontrol sesaat |
| Bunyi pop keras saat kontaktor menutup | Rangkaian pre-charge | Arus pengisian mengalir tanpa hambatan resistor |
| Resistor berubah warna, retak, atau pecah | Resistor wirewound | Kemampuan menahan pulsa energi kurang atau daya terlalu kecil |

## Memeriksa resistor pre-charge di lapangan

Pemeriksaan dimulai dari visual. Resistor wirewound yang pernah menyerap lonjakan berlebih biasanya menunjukkan perubahan warna pada bodi, retak pada lapisan keramik, atau bekas panas pada kabel di sekitarnya.

Ukur resistansi dengan multimeter setelah panel dimatikan dan kapasitor benar-benar kosong. Baca nilai pada bodi, lalu bandingkan. Resistansi yang naik jauh dari nilai aslinya menandakan resistor sudah mengalami degradasi.

Periksa juga sambungan. Kabel yang longgar pada resistor pre-charge akan menambah resistansi dan menimbulkan panas di terminal. Terminal yang menghitam adalah tanda sambungan longgar atau arus berlebih.

Periksa kontaktor bypass. Kontak yang menghitam atau berbekas leleh menandakan kontaktor bekerja saat arus masih tinggi, mungkin karena timer terlalu cepat atau logika kontrol tidak membaca tegangan DC dengan benar.

## Kesalahan yang sering terjadi saat rekondisi panel

Rekondisi panel inverter sering menghilangkan komponen yang dianggap tidak perlu. Resistor pre-charge termasuk yang paling sering hilang, karena bentuknya sederhana dan fungsinya tidak terlihat saat panel beroperasi normal.

Kesalahan kedua adalah mengganti resistor dengan nilai yang lebih kecil agar "pengisian lebih cepat". Panel memang menyala lebih cepat, tetapi kontaktor dan sekring menerima arus yang tidak dirancang untuknya.

Kesalahan ketiga adalah memakai resistor dengan daya lebih kecil karena ruang terbatas. Resistor akan gagal terbuka setelah beberapa kali pengisian, atau pecah karena panas.

Kesalahan keempat adalah meninggalkan kontaktor bypass selalu tertutup. Ini menghilangkan fungsi pre-charge sepenuhnya dan membuat panel berperilaku seperti inverter tanpa proteksi arus awal.

## Kapan pengisian lambat justru berbahaya

Pengisian yang terlalu lambat terdengar lebih aman, tetapi ada batasnya. Kalau resistor terlalu besar, tegangan DC link naik terlalu lama. Pada panel yang memakai logika kontrol dengan batas waktu, pengisian yang tidak selesai dalam batas itu akan memicu alarm dan panel gagal start.

Selain itu, pengisian lambat membuat kontaktor pre-charge menutup lebih lama. Kontak yang terus menerima arus pengisian dalam waktu panjang akan panas. Kontaktor pre-charge umumnya dipilih untuk beban sesaat, bukan beban berkelanjutan.

Untuk panel dengan operasi start-stop sering, misalnya mesin yang dinyalakan pagi dan dimatikan sore, pengisian terjadi sekali per siklus dan tidak menjadi masalah. Tetapi pada panel yang sering dimatikan dan dinyalakan ulang dalam satu shift, resistor dan kontaktor bekerja lebih keras.

## Hubungan dengan modul IGBT dan komponen lain

Resistor pre-charge melindungi komponen di sekitarnya, bukan dirinya sendiri. Kalau resistor gagal, komponen berikutnya yang menanggung beban adalah kontaktor, sekring, dan akhirnya modul IGBT.

Pada panel yang memakai sekring semikonduktor seperti seri [170M6148](/part/b170m6148/) untuk melindungi modul, arus pengisian yang terlalu tinggi akan terlihat sebagai gangguan lebih dulu di sekring sebelum modul rusak. Ini sebenarnya perlindungan yang bekerja benar, tetapi sering disalahartikan sebagai sekring yang terlalu kecil.

Untuk panel dengan modul besar seperti [FF300R12KT4](/part/ff300r12kt4/), kapasitor DC link biasanya juga besar sehingga energi pengisiannya tinggi. Panel seperti ini paling merasakan manfaat pre-charge, dan paling merasakan dampaknya kalau rangkaian itu dihilangkan.

Kalau panel Anda memakai kapasitor bank PFC di sisi masuk, prinsip pengisian kapasitor juga berlaku. Rangkaian pre-charge untuk kapasitor PFC dibahas terpisah karena kapasitornya bekerja pada tegangan AC dan punya kontaktor sendiri.

## Panduan singkat menyusun rangkaian pre-charge

Untuk panel yang sedang diperbaiki, langkah penyusunan ulang rangkaian pre-charge bisa dimulai dari data yang sudah ada: tegangan DC link, kapasitansi total, dan jenis kontaktor yang dipakai.

Hitung energi pengisian, pilih resistor wirewound dengan kemampuan pulsa dua kali energi itu, lalu tentukan konstanta waktu yang masuk akal untuk kapasitor tersebut. Cocokkan dengan timer kontrol atau logika PLC yang tersedia.

Pastikan kontaktor bypass punya rating kontak yang sesuai arus operasi panel, bukan hanya arus pengisian. Kontaktor yang menutup saat kapasitor sudah terisi tidak menerima lonjakan, tetapi tetap harus mampu mengalirkan arus beban penuh.

Terakhir, dokumentasikan nilai resistor dan waktu tunda di gambar panel. Ketika teknisi lain melakukan perawatan tahun berikutnya, data ini mencegah penggantian komponen dengan nilai yang salah.

Kalau Anda sedang memperbaiki panel inverter dan perlu memastikan nilai resistor pre-charge sesuai kapasitas DC link, tim Alfa Elektrindo bisa membantu pengecekan spesifikasi. Hubungi WhatsApp 0812-682-6672 untuk konsultasi komponen panel Anda.

## Pertanyaan yang Sering Diajukan Seputar Resistor Pre-Charge Pengisian Kapasitor DC Link

### Kenapa kapasitor DC link yang kosong berbahaya saat inverter dinyalakan?

Karena saat kosong kapasitor berperilaku seperti kawat yang menghubungkan singkat. Arus pengisian mencapai berkali-kali arus normal dalam waktu singkat, sehingga kontak kontaktor utama mengalami pitting dan sekring semikonduktor bisa terputus.

### Bagaimana cara menghitung nilai resistor pre-charge?

Konstanta waktunya adalah resistansi dikali kapasitansi, misalnya kapasitor 2200 mikrofarad dengan resistor 100 ohm menghasilkan konstanta 0,22 detik sehingga pengisian dianggap selesai setelah sekitar satu detik. Pada tegangan DC 560 volt, resistor 100 ohm membatasi arus awal sekitar 5,6 ampere.

### Berapa daya resistor yang dibutuhkan?

Energi pengisian adalah setengah kali kapasitansi dikali kuadrat tegangan, untuk 2200 mikrofarad pada 560 volt sekitar 345 joule. Pilih resistor wirewound keramik dengan kemampuan pulsa minimal dua kali energi itu dan daya berkelanjutan yang sesuai.

### Apa akibatnya kalau nilai resistor diganti lebih kecil?

Arus pengisian tetap terlalu tinggi, kontaktor dan sekring menerima lonjakan di luar rancangan, dan risiko kontaktor lengket atau sekring putus berulang tetap ada.

### Kapan panel perlu memakai resistor pre-charge?

Pada semua panel dengan kapasitor DC link besar, terutama panel yang sering start-stop dalam satu shift. Fungsi utamanya melindungi kontaktor, sekring, dan modul IGBT dari arus pengisian awal, bukan hanya melindungi dirinya sendiri.
