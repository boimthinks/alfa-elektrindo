---
title: "Power Supply Hengfu 26 Volt"
slug: "power-supply-hengfu-keluaran-26-volt-bukan-24-volt"
long_title: "Power Supply Hengfu Berkeluaran 26 Volt, Bukan 24 Volt"
date: "2026-11-24T08:00:00.000Z"
kategori: "Blog"
fifu_image_url: "/img/power-supply-hengfu-keluaran-26-volt-bukan-24-volt.webp"
meta_description: "HF150W-SDR-26A berkeluaran 26 V DC, bukan 24 V. Selisih 2 volt itu mengubah cara menghitung rugi jalur, derating suhu, dan pilihan sekring DC."
img_prompt: "Photorealistic close-up photograph of an Indonesian panel technician adjusting the trim potentiometer on a DIN rail switching power supply inside an industrial control cabinet, digital multimeter probes on the output terminals showing a reading, terminal blocks and relays nearby, warm cabinet lighting, no text, no logos."
pendahuluan: "Power supply Hengfu seri HF150W memakai keluaran 26 V DC, bukan 24 V. Selisih dua volt terlihat kecil, tetapi mengubah perhitungan susut tegangan di jalur, batas derating suhu kabinet, dan pemilihan pengaman sisi DC."
draft: false
---

Power supply yang ditawarkan dengan label "24 V" jarang benar-benar 24,0 V. Sebagian besar bisa disetel antara 22 dan 28 V DC untuk mengompensasi susut tegangan di kabel. Hengfu HF150W-SDR-26A mengambil jalan lain: keluarannya ditetapkan 26 V DC dengan arus 6 A dan daya 156 W.

Angka itu tercantum di spesifikasi katalog, bersama tegangan input 230 V AC dengan rentang 187 sampai 264 V AC, arus input 1,6 A, frekuensi 50 sampai 60 Hz, rentang suhu operasi -10 sampai 50 derajat Celsius, koneksi screw terminal block, dan proteksi IP20.

## Mengapa dua puluh enam volt bukan dua puluh empat volt

Selisih 2 volt punya arti praktis. Beban yang menarik 6 A pada kabel sepanjang 10 meter dengan penampang 1,5 mm persegi akan kehilangan tegangan sebanding arus dan resistansi kabel. Pada kabel tembaga, susut itu bisa mencapai 1 volt lebih.

Jika catu awalnya 24 V, beban di ujung kabel menerima sekitar 23 V. Sebagian perangkat seperti relai, solenoid, atau modul input masih bertahan, sebagian mulai bekerja tidak konsisten. Dengan catu 26 V, beban di ujung kabel masih menerima sekitar 25 V.

Karena itu power supply 26 V sering dijumpai pada panel yang jalurnya panjang atau yang menyuplai banyak titik tersebar. Keputusan memakai 26 V alih-alih 24 V biasanya diambil oleh perancang panel, bukan oleh pembeli komponen. Kalau unit lama bertuliskan 26 V, sebaiknya diganti dengan angka yang sama agar perhitungan jalur tetap berlaku.

Yang perlu diperiksa sebelum memesan: pastikan seluruh beban di panel memang dirancang untuk 26 V. Perangkat dengan batas maksimum 24 V plus minus 10 persen masih dalam rentang, tetapi perangkat dengan batas ketat bisa melewatinya.

## Dua varian seratus lima puluh watt dengan bodi berbeda

Katalog kami mencantumkan dua part yang sama-sama berkapasitas 150 watt dan sama-sama berkeluaran 26 V:

| Parameter | HF150W-SDR-26A | HF150W-SDR-26C |
|---|---|---|
| Tegangan keluaran | 26 V DC | 26 V |
| Arus keluaran | 6 A | 5,77 A |
| Daya keluaran | 156 W | 150 W |
| Rentang input | 187 sampai 264 V AC | 90 sampai 264 V AC |
| Frekuensi input | 50 sampai 60 Hz | 47 sampai 63 Hz |
| Efisiensi | Tidak tercantum di katalog | Di atas 88 persen |
| Dimensi | 108,4 x 84 x 109 mm | 159 x 97 x 38 mm |
| Perlindungan | IP20 | OVP, OCP, short circuit |
| Keandalan | Tidak tercantum di katalog | MTBF di atas 50.000 jam |

Perbedaan yang paling menentukan justru bukan arusnya. HF150W-SDR-26C punya rentang input jauh lebih lebar, 90 sampai 264 V AC, sehingga lebih tahan terhadap tegangan jaringan yang turun. HF150W-SDR-26A dengan rentang 187 sampai 264 V AC lebih sensitif terhadap penurunan tegangan.

Bentuk bodinya juga berbeda. Varian C berbentuk pipih dengan lebar 38 mm dan panjang 159 mm, sedangkan varian A lebih tinggi dengan ukuran 108,4 x 84 x 109 mm. Di kabinet yang sudah terpasang, perbedaan ini menentukan apakah unit pengganti bisa masuk ke ruang yang sama. Selalu cocokkan dimensi sebelum memesan, karena keduanya sering disebut "HF150W" saja.

## Derating suhu yang sering diabaikan

HF150W-SDR-26A mencantumkan rentang suhu operasi -10 sampai 50 derajat Celsius. Angka 50 derajat itu batas lingkungan, bukan batas kemampuan penuh.

Power supply switching umumnya mampu memberikan daya penuh sampai suhu tertentu, lalu menurunkan kemampuan keluarannya seiring suhu naik. Di dalam kabinet tertutup, suhu udara di sekitar unit bisa 10 sampai 15 derajat lebih tinggi dari suhu ruangan. Pabrik yang ruangannya 35 derajat akan membuat kabinet mencapai 45 sampai 50 derajat, tepat di batas atas.

Akibatnya unit bekerja pada suhu maksimum hampir sepanjang hari. Gejala yang muncul bukan kegagalan langsung, tetapi usia pakai yang memendek. Kapasitor elektrolit di sisi output adalah komponen pertama yang terpengaruh.

Cara paling murah mengatasi ini bukan membeli unit dengan watt lebih besar, melainkan memperbaiki sirkulasi udara kabinet: memberi jarak minimal 20 mm di atas dan bawah unit, memastikan ventilasi kabinet tidak tertutup debu, dan memasang unit pada posisi yang tidak menerima panas dari kontaktor atau inverter di bawahnya.

## Proteksi beban dan pemilihan sekring sisi DC

Power supply ini memiliki perlindungan internal terhadap hubung singkat dan arus lebih. Perlindungan internal tidak menggantikan pengaman sisi beban. Jika satu jalur DC mengalami hubung singkat di ujung kabel, unit akan membatasi arus, tetapi jalur lain ikut turun tegangannya sampai proteksi bekerja.

Untuk panel dengan beberapa jalur keluaran, setiap jalur sebaiknya punya pengaman sendiri. Pemilihan rating sekring DC berbeda dari sekring AC karena tidak ada titik nol alami yang memadamkan busur. Sekring yang dipakai harus berating tegangan DC yang memadai, bukan sekring AC yang dipasang pada jalur DC.

Untuk jalur 26 V DC dengan arus beberapa ampere, sekring tipe blade atau cartridge dengan rating tegangan DC sesuai sudah cukup. Yang penting, rating arusnya dipilih berdasarkan arus jalur, bukan arus total unit.

## Varian lain dalam keluarga yang sama

Katalog Hengfu di Alfa Elektrindo cukup lebar, dan tidak semuanya bisa dipakai bergantian:

- HF150W-SDR-26A dan HF150W-SDR-26C, keduanya 26 V, sudah dibahas di atas.
- HF100W-S dengan keluaran 12 V DC 8,5 A, input 90 sampai 264 V AC, diameter kabel 2 m, dan pendinginan konveksi.
- HF35W-D-B dengan input 90 sampai 264 V AC atau 127 sampai 370 V DC, keluaran 12 V DC 2,9 A, efisiensi di atas 84 persen, dan ukuran 99 x 82 x 30 mm.
- HF240W-SF-24 dengan keluaran 24 V DC 10 A dan input 100 sampai 240 V AC.
- HF350W-S-68 dengan keluaran 68 V dan daya 350 W.
- HF55W-T-B dengan tipe keluaran triple, catu 220 V, dan arus 0,9 A.
- FSP250-60ATV(PF) dengan daya 250 watt, PFC aktif di atas 0,95, dan pendinginan pasif tanpa kipas.

Untuk panel yang memerlukan catu 24 V murni, varian HF240W-SF-24 lebih tepat daripada memaksa HF150W-SDR-26A turun ke 24 V. Menurunkan tegangan keluaran di bawah spesifikasi biasanya memerlukan penyetelan yang tidak selalu tersedia pada unit berpemutus tetap.

Halaman [power supplies](/ca/power-supplies/) memuat daftar lengkap, dan halaman brand [Hengfu](/ma/hengfu/) membantu melihat semua part dalam satu tampilan.

## Penutup

Dua volt pada label tidak boleh diabaikan saat mengganti power supply. Hal yang wajib dicocokkan ada tiga: tegangan keluaran, dimensi bodi, dan rentang tegangan input.

Jika unit lama sudah tidak terbaca labelnya, kirim foto nameplate dan foto posisi pemasangan di kabinet ke WhatsApp [0812-682-6672](https://wa.me/628126826672) atau email mail@elektrindo.co.id. Kami akan bantu memilih varian Hengfu yang sesuai, lalu mengirimkannya dari Batam.

## Pertanyaan yang sering muncul

### Kenapa power supply HF150W-SDR-26A memakai 26 V, bukan 24 V?

Karena susut tegangan di kabel panjang. Beban 6 A pada kabel 10 meter berpenampang 1,5 mm persegi bisa kehilangan lebih dari 1 V. Jika catu 24 V, beban di ujung kabel menerima sekitar 23 V dan sebagian perangkat bisa bekerja tidak konsisten. Dengan catu 26 V, beban masih menerima sekitar 25 V. Pastikan seluruh beban panel memang dirancang untuk 26 V.

### Apa beda HF150W-SDR-26A dan HF150W-SDR-26C?

Keduanya 26 V dan 150 watt. Varian A memiliki arus keluaran 6 A, daya 156 W, rentang input 187 sampai 264 V AC, dimensi 108,4 x 84 x 109 mm, dan proteksi IP20. Varian C memiliki arus 5,77 A, daya 150 W, rentang input 90 sampai 264 V AC, frekuensi 47 sampai 63 Hz, efisiensi di atas 88 persen, dimensi 159 x 97 x 38 mm, serta perlindungan OVP, OCP, dan short circuit dengan MTBF di atas 50.000 jam.

### Berapa jarak bebas ventilasi yang disarankan di kabinet?

Beri jarak minimal 20 mm di atas dan bawah unit, pastikan ventilasi kabinet tidak tertutup debu, dan jangan memasang unit di atas komponen yang memancarkan panas seperti kontaktor atau inverter. Suhu udara di kabinet tertutup bisa 10 sampai 15 derajat lebih tinggi dari suhu ruangan, sementara rentang operasi HF150W-SDR-26A -10 sampai 50 derajat Celsius.

### Apakah proteksi internal power supply menggantikan sekring sisi DC?

Tidak. Jika satu jalur DC mengalami hubung singkat di ujung kabel, unit akan membatasi arus tetapi jalur lain ikut turun tegangannya. Setiap jalur keluaran sebaiknya punya pengaman sendiri berupa sekring berating tegangan DC yang memadai, bukan sekring AC, karena pada DC tidak ada titik nol alami yang memadamkan busur.

### Varian Hengfu apa yang cocok untuk kebutuhan 24 V murni?

Untuk panel yang memerlukan catu 24 V murni, pilih HF240W-SF-24 dengan keluaran 24 V DC 10 A dan input 100 sampai 240 V AC, bukan memaksa HF150W-SDR-26A turun ke 24 V. Pilihan lain di katalog meliputi HF100W-S (12 V DC 8,5 A), HF35W-D-B (12 V DC 2,9 A), HF350W-S-68 (68 V, 350 W), HF55W-T-B (triple, 220 V, 0,9 A), dan FSP250-60ATV(PF) (250 watt, PFC aktif di atas 0,95, pendinginan pasif).
