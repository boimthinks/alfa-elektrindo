---
title: "Kapasitor Bank PFC Epcos"
slug: "kapasitor-bank-pfc-epcos-dan-reaktor-detuned"
long_title: "Kapasitor Bank PFC Epcos dan Reaktor Detuned untuk Pabrik"
date: "2026-12-09"
kategori: "Blog"
fifu_image_url: "/img/kapasitor-bank-pfc-epcos-dan-reaktor-detuned.webp"
meta_description: "Panduan kapasitor bank PFC Epcos dan reaktor detuned untuk panel faktor daya pabrik, dari overpressure disconnector sampai penentuan kvar dan step."
img_prompt: "Photorealistic photograph inside an industrial power factor correction panel showing three cylindrical Epcos capacitor cans with stud terminals mounted on a metal frame, detuned reactor coils below, contactors and thermal relay visible, Indonesian electrician inspecting with a thermal camera, no text, no logos."
pendahuluan: "Kapasitor bank yang meledak di panel faktor daya pabrik sering berawal dari pemilihan yang terlalu cepat. Kapasitas kvar harus dihitung dari profil beban, bukan dari tagihan listrik bulan terakhir. Panduan ini membahas kapasitor Epcos dan peran reaktor detuned dalam menjaga bank tetap hidup."
draft: false
---

Panel faktor daya yang dipasang tanpa perhitungan sering berakhir dengan kontaktor yang berbunyi terus, kapasitor yang menggelembung, dan sekring yang putus berulang. Gejala ini bukan tanda komponen murah, melainkan tanda kapasitansi yang tidak cocok dengan profil beban dan harmonisa di jaringan.

Pabrik yang memiliki banyak inverter dan soft starter menghasilkan harmonisa arus yang bisa mempercepat penuaan kapasitor. Tanpa reaktor, arus harmonisa mengalir ke kapasitor dan menaikkan suhu internal. Kapasitor yang dirancang untuk 50.000 jam bisa gagal dalam dua sampai tiga tahun kalau dipasang di jaringan yang tidak bersih.

## Fungsi Kapasitor Bank dalam Panel Faktor Daya

Kapasitor bank menyediakan daya reaktif yang dibutuhkan beban induktif seperti motor dan trafo. Dengan kompensasi ini, arus yang ditarik dari penyedia listrik berkurang dan faktor daya naik. Beban jaringan menjadi lebih ringan, dan kapasitas trafo bisa dipakai untuk beban aktif lebih banyak.

Kompensasi bisa dipasang secara fixed jika beban relatif stabil, atau otomatis jika beban berubah sepanjang hari. Pada sistem otomatis, kapasitor dibagi ke beberapa step dan dinyalakan oleh kontaktor sesuai perintah pengendali faktor daya. Jumlah step dan besar setiap step menentukan kehalusan kompensasi.

Yang penting dipahami, kapasitor tidak menghemat energi secara langsung. Kapasitor mengurangi arus reaktif di jalur suplai, sehingga rugi daya pada kabel dan trafo menurun. Penghematan terbesar biasanya datang dari pengurangan biaya kelebihan pemakaian kvar dan peningkatan kapasitas jaringan.

## Mengenal Kapasitor Epcos di Katalog

Katalog Alfa Elektrindo memuat beberapa seri kapasitor Epcos yang dipakai di panel faktor daya dan rangkaian daya. Salah satu contoh utama adalah [B44066T3850E408](/part/b44066t3850e408/), kapasitor koreksi faktor daya tiga fasa dengan nilai 50 kvar pada 400 V dan 50 Hz.

Kapasitor ini memakai teknologi film metalisasi kering, sehingga tidak memerlukan oli dielektrik. Bagian dalamnya dilengkapi overpressure disconnector yang memutus sambungan internal saat tekanan gas meningkat. Fitur ini penting, karena kapasitor yang menua bisa mengalami kegagalan lokal di dalam film dan menimbulkan gas. Tanpa disconnector, tekanan bisa membuat tabung pecah.

Rentang suhu operasinya -40 sampai 55 °C dengan terminal berdiameter 8 mm dan pemasangan stud mount. Umur acuannya mencapai 100.000 jam pada kondisi operasi yang sesuai. Angka itu dicapai kalau suhu ruangan terkendali dan tegangan tidak melebihi rating secara terus-menerus.

Seri lain seperti [B25673A](/part/b25673a/) juga dipakai untuk koreksi faktor daya pada kelas tegangan 400 V AC. Sementara [B25667C4237A375](/part/b25667c4237a375/) dengan kapasitansi 375 µF lebih sering muncul di rangkaian filter dan konverter daripada di bank kompensasi. Mencampur fungsi ini tanpa pemeriksaan bisa membuat kapasitor bekerja di luar desainnya.

## Mengapa Reaktor Detuned Dibutuhkan

Reaktor detuned dipasang seri dengan kapasitor untuk menggeser frekuensi resonansi rangkaian LC ke bawah frekuensi harmonisa dominan. Pada sistem dengan harmonisa orde 5, frekuensi resonansi diatur ke kisaran 189 Hz dengan faktor detuning sekitar 7 persen. Angka ini membuat rangkaian tidak beresonansi dengan harmonisa yang dihasilkan peralatan nonlinier.

Tanpa reaktor, kapasitor dan induktansi jaringan bisa membentuk resonansi di sekitar harmonisa orde 5 atau 7. Arus harmonisa yang diperkuat mengalir ke kapasitor dan kontaktor, menaikkan suhu dan mempercepat kegagalan. Gejalanya sering berupa kapasitor yang menggelembung meski tegangan jala-jala terlihat normal.

Reaktor juga menurunkan tegangan efektif di kapasitor. Karena sebagian tegangan jatuh di reaktor, kapasitor sebaiknya dipilih pada rating tegangan lebih tinggi, misalnya 440 V atau 480 V untuk sistem 400 V. Memakai kapasitor 400 V dalam rangkaian detuned membuatnya bekerja di atas rating dan memperpendek umur.

| Aspek | Tanpa reaktor | Dengan reaktor detuned |
|---|---|---|
| Frekuensi resonansi | Berisiko resonansi dengan harmonisa orde 5 atau 7 | Digeser ke bawah harmonisa dominan, misalnya 189 Hz dengan detuning 7 persen |
| Suhu dan umur kapasitor | Arus harmonisa mempercepat pemanasan dan kegagalan | Arus harmonisa dibatasi, umur kapasitor lebih panjang |
| Rating tegangan kapasitor | Kapasitor 400 V cukup untuk sistem 400 V | Sebaiknya 440 V atau 480 V karena sebagian tegangan jatuh di reaktor |
| Gejala kegagalan | Kapasitor menggelembung meski tegangan jala-jala normal | Tetap perlu pemeriksaan berkala pada terminal dan suhu panel |

## Menentukan Besaran kvar dan Jumlah Step

Perhitungan kebutuhan kvar dimulai dari data pengukuran, bukan asumsi. Ambil data arus, tegangan, dan faktor daya pada jam sibuk dan jam sepi. Dari data ini, hitung daya reaktif yang harus dikompensasi untuk mencapai target faktor daya yang diinginkan, umumnya 0,95 atau lebih.

Bagi total kvar ke beberapa step untuk mengikuti perubahan beban. Panel yang hanya memakai satu step besar akan berkedip antara kompensasi penuh dan nol. Panel dengan banyak step kecil bisa mengikuti beban secara halus, tetapi biaya kontaktor dan pengendali menjadi lebih tinggi.

Periksa juga kapasitas trafo dan arus beban minimum. Jangan pernah memasang kapasitansi lebih besar dari yang dibutuhkan, karena kompensasi berlebih menimbulkan tegangan naik dan bisa memicu resonansi. Pada kondisi beban sangat ringan, sebagian step harus diblokir oleh pengendali.

## Pemasangan dan Perawatan yang Benar

Saat memasang kapasitor, bersihkan terminal dan gunakan torsi yang sesuai. Terminal yang longgar menimbulkan panas lokal dan mempercepat penuaan. Pasang kapasitor pada rak yang memungkinkan aliran udara, jangan menumpuk rapat di dalam ruang sempit.

Periksa tahun produksi kapasitor. Epcos mencetak informasi tanggal pada label, dan kapasitor yang disimpan terlalu lama akan kehilangan sebagian kemampuannya. Untuk penggantian bertahap, jangan mencampur kapasitor baru dengan kapasitor yang sudah beroperasi bertahun-tahun di satu step yang sama, karena pembagian arusnya tidak seimbang.

Perawatan rutin mencakup pemeriksaan suhu panel, pengencangan terminal, dan pengukuran arus tiap step. Pantau juga bunyi kontaktor dan kondisi kontak. Kontak yang menghitam menandakan arus kapasitif besar sudah berkali-kali memicu busur, dan kontaktor seperti ini perlu diganti sebelum merusak kapasitor.

## Checklist Sebelum Mengganti Kapasitor Bank

- Ukur profil faktor daya pada jam sibuk dan jam sepi.
- Hitung total kvar dan bagi ke jumlah step yang sesuai.
- Periksa kadar harmonisa arus dan pakai reaktor detuned bila perlu.
- Pilih rating tegangan kapasitor lebih tinggi dari tegangan sistem.
- Cocokkan dimensi, terminal, dan jenis pemasangan dengan rak yang ada.
- Periksa kontaktor, sekring, dan kabel sebelum kapasitor baru dipasang.

Kapasitor Epcos untuk panel faktor daya tersedia di halaman [Capacitors](/ca/capacitors/), [Power Factor Correction](/ca/power-factor-correction/), dan [Epcos](/ma/epcos/) Alfa Elektrindo. Untuk konsultasi penggantian kapasitor bank dan pemilihan reaktor, hubungi WhatsApp 0812-682-6672 dengan melampirkan data panel serta foto kapasitor lama. Pengiriman melayani Batam, Kepulauan Riau, dan wilayah sekitarnya.

## Pertanyaan yang sering muncul

### Berapa besar kapasitas satu kapasitor Epcos di katalog?

Contohnya B44066T3850E408, kapasitor koreksi faktor daya tiga fasa dengan nilai 50 kvar pada 400 V dan 50 Hz. Kapasitor ini memakai film metalisasi kering, terminal stud 8 mm, rentang suhu operasi -40 sampai 55 °C, dan umur acuan hingga 100.000 jam.

### Kenapa kapasitor bank perlu reaktor detuned?

Reaktor menggeser frekuensi resonansi rangkaian LC ke bawah harmonisa dominan, misalnya ke kisaran 189 Hz pada harmonisa orde 5 dengan detuning 7 persen. Tanpa reaktor, kapasitor dan induktansi jaringan bisa beresonansi dengan harmonisa orde 5 atau 7 lalu mempercepat kegagalan.

### Kenapa rating tegangan kapasitor harus lebih tinggi saat memakai reaktor?

Karena sebagian tegangan jatuh di reaktor. Pada sistem 400 V, kapasitor sebaiknya dipilih rating 440 V atau 480 V. Memakai kapasitor 400 V dalam rangkaian detuned membuatnya bekerja di atas rating dan memperpendek umur.

### Bagaimana menentukan jumlah step kapasitor?

Bagi total kebutuhan kvar ke beberapa step agar mengikuti perubahan beban. Panel satu step besar akan berkedip antara kompensasi penuh dan nol, sedangkan banyak step kecil mengikuti beban lebih halus tetapi menambah biaya kontaktor dan pengendali. Kapasitansi tidak boleh melebihi kebutuhan karena kompensasi berlebih menaikkan tegangan.

### Kapan kapasitor bank perlu diganti?

Saat kapasitor menggelembung, terminal menghitam, atau kontaktor berulang kali menghitam akibat arus kapasitif besar. Periksa juga tahun produksi karena kapasitor yang disimpan terlalu lama kehilangan sebagian kemampuannya, dan jangan mencampur kapasitor baru dengan yang sudah beroperasi bertahun-tahun dalam satu step.
