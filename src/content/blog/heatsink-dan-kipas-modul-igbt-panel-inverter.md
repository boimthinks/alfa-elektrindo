---
title: "Heatsink dan Kipas IGBT"
slug: "heatsink-dan-kipas-modul-igbt-panel-inverter"
long_title: "Memilih Heatsink dan Kipas Modul IGBT Panel Inverter"
date: "2026-12-11"
kategori: "Blog"
fifu_image_url: "/img/heatsink-dan-kipas-modul-igbt-panel-inverter.webp"
meta_description: "Panduan memilih heatsink dan kipas untuk modul IGBT panel inverter, dari thermal resistance dan aliran udara sampai tanda sirip yang sudah mampet."
img_prompt: "Photorealistic photograph of an Indonesian technician in a dark blue polo shirt cleaning dust from aluminum heatsink fins inside an industrial inverter cabinet with a soft brush and compressed air nozzle, two cooling fans and IGBT modules visible on the heatsink, overhead workshop light, no text, no logos."
pendahuluan: "Modul IGBT yang benar tidak otomatis dingin kalau heatsink dan kipasnya tidak dirancang dengan baik. Aliran udara yang tertahan debu atau kipas yang berputar lemah membuat suhu naik tanpa alarm. Panduan ini membahas cara menilai heatsink dan kipas dari sisi praktik panel."
draft: false
---

## Peran Heatsink dalam Siklus Hidup Modul

Modul IGBT mengubah sebagian daya menjadi panas. Panas itu harus keluar dari chip ke baseplate, ke heatsink, lalu ke udara. Setiap sambungan punya hambatan thermal, dan hambatan terbesar biasanya ada di sisi udara. Heatsink yang terlalu kecil tetap dingin di awal, tetapi suhu junction naik cepat saat beban penuh.

Datasheet modul mencantumkan thermal resistance junction ke case. Angka itu tidak termasuk heatsink. Untuk menghitung kebutuhan heatsink, jumlahkan resistansi junction ke case, resistansi case ke heatsink, dan resistansi heatsink ke udara. Angka akhir dibandingkan dengan suhu lingkungan di dalam panel, bukan suhu ruangan pabrik.

Di Batam, suhu dalam panel sering lebih tinggi dari perkiraan karena panel berada di area produksi tanpa pendingin. Udara lembap dan panas memperburuk pelepasan panas. Heatsink yang dipilih untuk iklim sejuk perlu dinilai ulang kalau dipasang di lingkungan seperti itu.

## Membaca Spesifikasi Heatsink

Heatsink diukur dari kemampuan membuang panas per derajat kenaikan suhu. Nilai ini bergantung pada ukuran sirip, ketebalan, dan luas permukaan. Heatsink dengan sirip rapat punya luas lebih besar, tetapi membutuhkan aliran udara yang cukup untuk melewati celah sempit. Tanpa kipas, sirip rapat justru menahan udara panas di antaranya.

Heatsink yang dipasang di panel dengan kipas perlu memperhatikan arah sirip. Sirip sejajar arah aliran udara memberi hasil lebih baik daripada sirip melintang. Posisi modul di heatsink juga berpengaruh. Modul yang diletakkan dekat ujung masuk udara lebih dingin daripada yang berada di ujung buang.

Gunakan heasink dengan permukaan kontak yang rata. Goresan kasar, cat, dan sisa pasta lama meningkatkan hambatan kontak. Material aluminium umum dipakai karena ringan dan cukup konduktif. Paduan tertentu lebih tahan korosi di udara lembap, yang penting untuk panel di dekat area produksi basah.

## Memilih Kipas yang Sesuai Kebutuhan

Spesifikasi kipas bukan hanya ukuran dan tegangan. Aliran udara yang dinyatakan dalam satuan kubik per menit menentukan berapa banyak udara yang dipindahkan. Tekanan statis menentukan kemampuan kipas mendorong udara melewati sirip rapat atau filter. Kipas dengan aliran besar tetapi tekanan statis rendah bisa gagal di heatsink bersirip rapat.

Tegangan kipas biasanya 24 V DC atau 230 V AC, tergantung panel. Kipas DC lebih mudah dikontrol, misalnya dengan thermostat. Kipas AC lebih sederhana dan sering dipakai di panel lama. Pastikan jalur daya kipas punya proteksi sendiri supaya kipas yang rusak tidak memadamkan rangkaian kontrol.

Tingkat kebisingan juga perlu diperhatikan di area yang dekat operator. Kipas berkecepatan tinggi memang mendinginkan lebih baik, tetapi getaran dan suara bisa mengganggu. Untuk panel di ruang produksi, kipas dengan bantalan bola lebih tahan lama daripada bantalan sleeve yang cepat mengering di suhu tinggi.

## Filter, Debu, dan Aliran Udara di Panel

Debu adalah penyebab tersembunyi panas berlebih. Filter yang kotor mengurangi aliran udara dan membuat kipas bekerja lebih keras. Di pabrik dengan serbuk logam atau serat, filter bisa tersumbat dalam beberapa minggu. Jadwal pembersihan filter sebaiknya ditentukan dari kondisi lapangan, bukan hanya dari jadwal perawatan tahunan.

Periksa juga posisi kipas masuk dan keluar. Kipas masuk di bagian bawah dan keluar di bagian atas memanfaatkan aliran udara panas yang naik. Kalau posisinya terbalik, udara panas mengalir melewati modul sebelum keluar dan pendinginan jadi tidak merata. Pastikan tidak ada kabel atau busbar yang menghalangi jalur udara.

Kipas yang berputar lemah sering tidak terdeteksi sistem monitoring. Panel tetap bekerja, tetapi suhu naik perlahan. Pasang thermostat atau sensor suhu sederhana untuk memantau suhu dalam panel. Untuk panel dengan beberapa kipas, satu kipas mati bisa membuat modul di dekatnya bekerja lebih panas.

## Merawat Heatsink Secara Berkala

Bersihkan sirip heatsink dengan sikat lembut dan udara bertekanan rendah. Jangan memakai udara bertekanan tinggi yang mendorong debu lebih dalam atau merusak kipas. Lepas kipas sebelum ditiup supaya bantalan tidak berputar kencang tanpa pelumasan. Pakai masker dan pelindung mata karena debu di panel bisa berbahaya.

Periksa bekas pasta pada baseplate saat modul dilepas. Pola pasta yang tidak merata menunjukkan masalah torsi atau kerataan heatsink. Heatsink yang teroksidasi parah perlu dibersihkan dengan hati-hati. Jangan mengampelas sampai permukaan kontak berubah bentuk.

Untuk heatsink dengan dua modul berdampingan, periksa apakah panas dari satu modul memengaruhi yang lain. Jarak antar modul dan aliran udara perlu cukup. Pada beberapa panel, modul yang paling dekat dengan kipas buang sering lebih panas meskipun bebannya sama.

| Aspek | Sirip rapat | Sirip renggang |
|---|---|---|
| Luas permukaan | Lebih besar | Lebih kecil |
| Kebutuhan aliran udara | Tinggi, celah sempit mudah tertahan udara panas | Lebih longgar |
| Tanpa kipas | Udara panas tertahan di antara sirip | Pelepasan panas lebih lambat |
| Posisi modul | Modul dekat ujung masuk udara lebih dingin | Modul dekat ujung buang lebih panas |

## Tanda Heatsink atau Kipas Sudah Tidak Memadai

Kenaikan suhu case secara bertahap dalam hitungan minggu biasanya karena debu atau kipas melemah. Kalau suhu langsung tinggi setelah modul baru dipasang, masalahnya bisa pada torsi, pasta, atau ukuran heatsink. Bandingkan suhu antar modul pada beban yang sama untuk menemukan anomali.

Modul yang berulang kali gagal di posisi yang sama menandakan masalah pendinginan, bukan modul. Ganti modul tanpa memperbaiki aliran udara hanya menunda kerusakan. Periksa juga apakah inverter bekerja di atas beban nominal karena pengaturan yang tidak tepat.

Kipas yang berdecit, bergetar, atau berhenti sesaat perlu segera diganti. Jangan menunggu sampai berhenti total. Kipas cadangan dengan ukuran dan tegangan sama sebaiknya selalu tersedia di gudang.

## Checklist Memeriksa Pendinginan Modul

Periksa suhu case tiap modul, kebersihan sirip, kondisi kipas, dan filter panel. Pastikan arah aliran udara sesuai desain. Catat suhu dan kondisi kipas pada log perawatan. Lihat arsip [IGBT Modules](/ca/igbt-modules/) untuk mencari modul pengganti sesuai torsi dan dimensi housing.

Panduan terkait bisa dibaca di [mengganti modul IGBT Semikron SKM dan BSM](/blog/panduan-mengganti-modul-igbt-semikron-skm-dan-bsm/) dan [penyebab modul IGBT inverter meledak](/blog/penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian/). Kalau butuh modul IGBT atau kipas pengganti untuk panel, hubungi Alfa Elektrindo melalui WhatsApp di 0812-682-6672.

## Pertanyaan yang sering muncul

### Kenapa heatsink yang terlalu kecil tetap dingin di awal?

Karena panas belum menumpuk. Saat beban penuh, suhu junction naik cepat. Angka thermal resistance junction ke case di datasheet belum termasuk heatsink, sehingga kebutuhan heatsink dihitung dari jumlah resistansi junction ke case, case ke heatsink, dan heatsink ke udara, dibandingkan suhu lingkungan di dalam panel.

### Bagaimana cara memilih kipas yang sesuai?

Jangan hanya melihat aliran udara dalam satuan kubik per menit. Tekanan statis menentukan kemampuan kipas mendorong udara melewati sirip rapat atau filter. Kipas dengan aliran besar tetapi tekanan statis rendah bisa gagal pada heatsink bersirip rapat. Kipas 24 V DC lebih mudah dikontrol dengan thermostat, sedangkan kipas 230 V AC lebih sederhana untuk panel lama.

### Bagaimana menjadwalkan pembersihan filter?

Tentukan jadwal dari kondisi lapangan, bukan hanya jadwal tahunan. Di pabrik dengan serbuk logam atau serat, filter bisa tersumbat dalam beberapa minggu. Filter yang kotor mengurangi aliran udara dan membuat kipas bekerja lebih keras.

### Kenapa modul sering gagal di posisi yang sama?

Kalau modul berulang kali gagal di posisi yang sama, masalahnya ada pada pendinginan, bukan modul. Ganti modul tanpa memperbaiki aliran udara hanya menunda kerusakan. Periksa apakah inverter juga bekerja di atas beban nominal karena pengaturan yang tidak tepat.

### Apakah heatsink boleh dibersihkan dengan udara bertekanan tinggi?

Jangan. Udara bertekanan tinggi bisa mendorong debu lebih dalam atau merusak kipas. Lepas kipas lebih dulu supaya bantalan tidak berputar kencang tanpa pelumasan, lalu gunakan sikat lembut dan udara bertekanan rendah. Pakai masker dan pelindung mata.
