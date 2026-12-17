# RENCANA OPTIMASI SEMIKONDUKTOR DAYA
## Kategori & Brand Target untuk SEO dan Generative Engine Optimization (GEO)

Disusun 2026-12-17. Seluruh angka katalog diverifikasi langsung dari `src/content/parts/*.md` (627 part, menjadi 616 setelah 10 judul duplikat digabung 2026-12-18) dan `src/content/blog/*.md` (103 artikel, 4 draft).

---

## 1. Ringkasan Eksekutif

### 1.1 Tujuan

Menguasai pencarian kategori dan brand semikonduktor daya di pasar Indonesia (Batam, Jakarta, Surabaya, Karawang, Bekasi, Medan, Makassar) dengan tiga lapis:

1. **Katalog (transaksional)** — setiap halaman `/part/<slug>` dengan schema `Product`, `Organization`, `BreadcrumbList`.
2. **Arsip kategori (informasional-komersial)** — halaman `/ca/<slug>` dengan ItemList schema dan deskripsi unik.
3. **Artikel pilar (edukasi + GEO)** — konten non-komoditas yang menjawab pertanyaan teknis lalu menaut ke part dan arsip.

### 1.2 Kondisi Katalog Saat Ini

| Lapis | Jumlah | Catatan |
|---|---:|---|
| Part total | 616 | 74 kategori, 74 brand (627 sebelum penggabungan duplikat 2026-12-18) |
| Part semikonduktor daya | ~300 | 48% dari total |
| Artikel blog | 103 | 4 draft: `resistor-pre-charge-pengisian-kapasitor-dc-link`, `memilih-pemegang-sekring-panel-industri`, `pentanahan-panel-inverter-dan-modul-daya`, `snubber-rc-modul-thyristor-dan-dioda` |
| Artikel yang menyentuh semikonduktor daya | 29 | dari 103 (termasuk 4 draft) |

### 1.3 Kedua Puluh Satu Brand Target dan Statusnya

| Brand target | Part di katalog | Status |
|---|---:|---|
| Infineon | 64 | Aktif, terkuat |
| Semikron | 44 | Aktif, terkuat |
| IXYS | 37 | Aktif |
| Fuji Electric | 17 | Aktif |
| Mitsubishi Electric | 16 | Aktif |
| Powerex | 10 | Aktif |
| ABB | 10 | Sebagian besar di luar semikonduktor daya |
| Starpower | 8 | Aktif |
| Vishay | 8 | Aktif |
| Microchip Technology | 7 | 1 part IGBT, sisanya di kategori lain |
| SanRex | 5 | Aktif |
| STMicroelectronics | 5 | 1 thyristor |
| **International Rectifier** | **0** | **Belum ada** (diakuisisi Infineon 2015) |
| **Hitachi Power Semiconductor** | **0** | **Belum ada** |
| **Toshiba** | **0** | **Belum ada** |
| **Micro Commercial Components (MCC)** | **0** | **Belum ada** |
| **ON Semiconductor** | **0** | **Belum ada** (juga dikenal sebagai onsemi) |
| **WeEn Semiconductors** | **0** | **Belum ada** |
| **Siemens Semiconductor** | **0** | **Belum ada** |
| **EUPEC** | **0** | **Belum ada sebagai brand** (dulu Siemens, sejak 1999 di bawah Infineon) |
| **Danfoss** | **0** | **Belum ada sebagai brand** (sejak 2022 bergabung dengan Semikron jadi Semikron Danfoss) |

**Temuan penting:** 9 dari 21 brand target belum punya part sama sekali. Enam di antaranya (International Rectifier, Hitachi Power Semiconductor, Toshiba, Micro Commercial Components, ON Semiconductor, WeEn Semiconductors) adalah brand yang benar-benar dicari pembeli Indonesia, sehingga prioritas pertama rencana ini adalah **mengisi katalog**, bukan langsung menulis artikel. Tiga sisanya (Siemens Semiconductor, EUPEC, Danfoss) adalah label lama yang sudah menyatu ke Infineon dan Semikron, jadi cukup ditangani artikel relasi merek.

Nama **Power Device** sudah dikeluarkan dari daftar brand target atas keputusan pemilik (2026-12-17) dan dari `kategori-manufacture.md`.

---

## 2. GAP D1 — Kategori Target vs Kategori Nyata di Taksonomi

Ini masalah terbesar yang harus diselesaikan sebelum konten apa pun ditulis. Tujuh kategori target pemilik belum semuanya ada di `/ca/[slug]`, sehingga sinyal kategori tidak bisa ditangkap Google.

| Kategori target (pemilik) | Status di taksonomi | Padanan kanonik | Jumlah part | Tindakan |
|---|---|---:|---:|---|
| IGBT Modules | Ada | `IGBT Modules` | 108 | Siap optimasi |
| Thyristor Modules | Ada | `Thyristor Modules` | 37 | Siap optimasi |
| Rectifiers | **Tidak ada** | `Bridge Rectifiers` (14) + `Diodes` (44) | 58 | Mapping redirect, bukan kategori baru |
| SCR Modules | **Tidak ada** | `Thyristor Modules` (37) | 37 | Mapping redirect, bukan kategori baru |
| Intelligent Power Modules | **Tidak ada** | `IGBT Modules` (108) | 108 | Sub-filter + artikel; jangan buat kategori baru |
| Bridge Rectifiers | Ada | `Bridge Rectifiers` | 14 | Siap optimasi |
| Diode Modules | **Tidak ada** | `Diodes` (44) | 44 | Mapping redirect, bukan kategori baru |

**Keputusan taksonomi yang direkomendasikan:**

1. **Jangan membuat 4 kategori baru.** Membuat `/ca/rectifiers`, `/ca/scr-modules`, `/ca/intelligent-power-modules`, `/ca/diode-modules` akan memecah 300 part menjadi serpihan tipis dan melanggar standar taksonomi di `PRIORITAS-OPTIMASI-KATALOG.md` bagian 2A ("Setiap halaman arsip `/ca/[slug]` dan `/ma/[slug]` cukup berbobot").
2. **Tangkap istilah pasar lewat artikel pilar + alias di halaman arsip**, bukan lewat duplikat kategori. Pembaca yang mencari "SCR module" atau "diode module" harus mendarat di halaman `Thyristor Modules` dan `Diodes` via artikel yang judulnya memakai istilah itu.
3. **Tambahkan blok "Dikenal juga sebagai"** di keempat halaman arsip tersebut (lihat bagian 5.2), berisi istilah pasar yang dicari: SCR, silicon controlled rectifier, rectifier module, bridge rectifier, IPM, intelligent power module, diode module, fast recovery diode.
4. **Redirect 301** untuk URL tebakan yang mungkin sudah indeks atau akan diketik manual:
   - `/ca/scr-modules/` → `/ca/thyristor-modules/`
   - `/ca/rectifiers/` → `/ca/bridge-rectifiers/`
   - `/ca/ipm/` dan `/ca/intelligent-power-modules/` → `/ca/igbt-modules/`
   - `/ca/diode-modules/` → `/ca/diodes/`

---

## 3. GAP D2 — Brand Kosong dan Brand Salah Label

### 3.1 Brand yang belum punya halaman arsip

| Brand | Part | Keterangan |
|---|---:|---|
| International Rectifier (IR) | 0 | **Prioritas 1.** Brand dikenal di pasar Batam/Jakarta. Seri IRKD, IRKE, IRKT, IRKH, IRKL, IRKJ, IRKC adalah modul dioda dan thyristor yang masih dicari. Diakuisisi Infineon 2015, tetapi pembeli masih mencari nama lamanya, jadi **arsip `/ma/international-rectifier/` layak dibuat** setelah 8 part masuk, dengan artikel 19 yang menjelaskan relasi ke Infineon. |
| Toshiba | 0 | **Prioritas 1.** Seri 2SK, 2SJ, GT60N321, 50JR22 masih beredar. |
| Hitachi Power Semiconductor | 0 | **Prioritas 2.** Modul IGBT traksi dan kereta. |
| Micro Commercial Components (MCC) | 0 | **Prioritas 2.** Dioda diskrit, bridge SMD, zener. Beberapa part MCC sudah tercampur di kategori `Diodes` sebagai merek lain (nomor seri MCC26, MCC310). |
| ON Semiconductor | 0 | **Prioritas 3.** Dioda daya dan MOSFET. |
| WeEn Semiconductors | 0 | **Prioritas 3.** Thyristor (warisan Philips/NXP). |
| Siemens Semiconductor | 0 | **Prioritas 4.** Brand lama; sebaiknya diarahkan ke Infineon karena lini semikonduktor Siemens dijual. |
| EUPEC | 0 | **Prioritas 2.** EUPEC berdiri 1990 sebagai joint venture AEG dan Siemens, menjadi milik Siemens 1996, lalu menyatu ke Infineon sejak 1999. Sudah ada satu part `eTD630N16P60 SFH756V` yang menyebut EUPEC di body tapi brand-nya Infineon. Sebaiknya **jangan buat arsip `/ma/eupec/`**; tetap di `/ma/infineon/` dengan artikel yang menjelaskan relasi EUPEC-Infineon. |
| Danfoss | 0 | **Prioritas 3.** Sejak 22 Agustus 2022 Semikron dan Danfoss Silicon Power bergabung menjadi Semikron Danfoss. Part lama masih ada yang menyebut Danfoss di body (mis. SKB52/18, SKT1200/16E). Sebaiknya **jangan buat arsip terpisah**; tetap di `/ma/semikron/` dengan artikel relasi Semikron Danfoss. |

### 3.2 Brand salah label yang perlu dikoreksi

| Part | Brand sekarang | Masalah | Brand seharusnya |
|---|---|---|---|
| `PM100RSA060` (`pm100rsa060`) | Powerex | Dua file dengan judul sama. `pm100rsa060` (Powerex) dan `pm100rsa060-2` (Mitsubishi Electric). | **Mitsubishi Electric** untuk keduanya; hapus salah satu atau gabung 301. |
| `PM100RSA060` (`pm100rsa060-2`) | Mitsubishi Electric | Duplikat | — |
| `BSM50GP120` (`bsm50gp120`) | Infineon | Dua file, judul sama. | Gabung atau bedakan dengan suffix varian. |
| `BSM50GP120` (`bsm50gp120-2`) | Infineon | Duplikat | — |
| `eTD630N16P60 SFH756V` | Infineon | Brand di frontmatter benar (Infineon), tapi body menyebut EUPEC. | Tambah catatan "EUPEC, sekarang Infineon" di `penjelasan_spesifikasi`; jangan buat arsip EUPEC. |
| `M50100TB1600` (`m50100tb1600`, `-2`, `-3`) | Crydom | Tiga file judul sama | Gabung jadi satu. |
| `SKB52/18` (`skb52-18`) | Semikron | Body menyebut Danfoss. | Tetap Semikron; tambahkan catatan kepemilikan Danfoss. |
| `SKT1200/16E` | Semikron | Body menyebut Danfoss. | Tetap Semikron. |

### 3.3 Duplikat part dan slug aneh

- **46 slug berawalan aneh** tercatat di audit (mis. `powerex-ld431650`, `v160mt160kb`, `a6di75a-050`, `mitsubishi-cm300dy1-24nf`). Sebagian besar adalah slug resmi part yang memang diawali huruf seri, jadi tidak perlu diganti karena sudah terindeks. Konsistenkan pembuatan slug untuk part baru: slug = judul part lowercase tanpa prefix brand.
- **10 judul duplikat (11 file berlebih)** di katalog setelah `PM100RSA060` digabung pada 2026-12-17. Yang tersisa dan masih menyentuh 7 kategori target hanya `BSM50GP120`. Sisanya (QUINT-PS, 3RW3014, XSAV11801, A06B-6079-H201, 3RW4038, A06B-6290-H208, 2080-LC30-24QBB, TCD2M20080CMX, M50100TB1600) bukan bagian rencana ini.

---

## 4. RENCANA ARTIKEL — 35 JUDUL

### 4.1 Klaster dan Urutan

| Klaster | Fokus | Judul | Halaman dituju |
|---|---|---:|---|
| K1. Thyristor Modules | Topologi, kelas tegangan, aplikasi, troubleshooting | 5 | `/ca/thyristor-modules/`, 37 part |
| K2. Bridge Rectifiers | Penyearah, perbandingan seri, aplikasi las | 5 | `/ca/bridge-rectifiers/`, 14 part |
| K3. Diodes | SKKD/SKKE, DSEI, freewheeling, kelas tegangan | 4 | `/ca/diodes/`, 44 part |
| K4. Servis dan pemilihan lintas kategori | Uji, proteksi, substitusi, stok | 4 | `/ca/igbt-modules/`, 108 part |
| K5. Brand kosong yang dicari pasar | IR, Toshiba, Hitachi | 3 | `/ca/diodes/`, `/ca/igbt-modules/` sampai arsip brand terisi |
| K6. Relasi merek | EUPEC, Semikron Danfoss, Infineon, Mitsubishi | 4 | `/ma/infineon/`, `/ma/semikron/`, `/ma/mitsubishi-electric/` |
| K7. Kategori lain yang perlu istilah pasar | Penyearah, thyristor, SCR, diode module | 3 | `/ca/thyristor-modules/`, `/ca/diodes/`, `/ca/bridge-rectifiers/` |
| K8. Keandalan dan pengadaan modul daya | Umur simpan, suhu, komponen palsu | 4 | `/ca/igbt-modules/` |
| K9. Substituksi merek kosong | MCC, ON Semiconductor, WeEn | 3 | `/ca/diodes/`, `/ca/thyristor-modules/` sampai arsip brand terisi |
| **Total** | | **35** | |

### 4.2 Daftar Judul Lengkap

Semua judul sudah divalidasi panjang 50-60 karakter, tidak ada duplikat slug dengan 103 artikel yang ada, tanpa titik dua, tanpa angka Arab/Romawi.

#### K1. Thyristor Modules (5 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 1 | Perbedaan SKKT SKKH SKKL dan SKMT pada Modul Semikron | 53 | `perbedaan-skkt-skkh-skkl-dan-skmt-pada-modul-semikron` | perbedaan SKKT SKKH, topologi modul semikron | `/ca/thyristor-modules/`, `/part/skkt-57-16-e/`, `/part/skkh-72-16-e/`, `/part/skkq-430-14-e/` |
| 2 | Thyristor Infineon Seri TT untuk Penyearah Jembatan | 51 | `thyristor-infineon-seri-tt-untuk-penyearah-jembatan` | thyristor infineon TT, modul thyristor 1600V | `/part/tt142n16kof/`, `/part/tt285n16kof/`, `/part/tt500n16kof/` |
| 3 | Cara Memilih Kelas Tegangan Thyristor dari Jaringan | 51 | `cara-memilih-kelas-tegangan-thyristor-dari-jaringan` | kelas tegangan thyristor, VRRM VDRM | `/ca/thyristor-modules/` |
| 4 | Thyristor atau IGBT pada Soft Starter Mana yang Dipakai | 55 | `thyristor-atau-igbt-pada-soft-starter-mana-yang-dipakai` | soft starter thyristor vs IGBT | `/ca/thyristor-modules/`, `/ca/igbt-modules/` |
| 5 | Menguji Thyristor Short dan Open dengan Multimeter | 50 | `menguji-thyristor-short-dan-open-dengan-multimeter` | cara menguji thyristor, thyristor short | `/ca/thyristor-modules/` |

#### K2. Bridge Rectifiers (5 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 6 | Modul Penyearah DDB dan VVZ atau SKB Cara Membedakan | 52 | `modul-penyearah-ddb-dan-vvz-atau-skb-cara-membedakan` | modul penyearah DDB, VVZ, SKB | `/part/ddb6u104n16rr/`, `/part/vvz-40-16io1/`, `/part/skb52-18/` |
| 7 | Penyearah Jembatan Satu Fasa dan Tiga Fasa pada Panel | 53 | `penyearah-jembatan-satu-fasa-dan-tiga-fasa-pada-panel` | bridge rectifier 3 fasa, penyearah jembatan | `/ca/bridge-rectifiers/` |
| 8 | SanRex DF Series dan Penyearah untuk Las Industri Tiga Fasa | 59 | `sanrex-df-series-dan-penyearah-untuk-las-industri-tiga-fasa` | SanRex DF, diode module las | `/part/df100aa160/`, `/part/df150aa160/`, `/part/df50aa160/` |
| 9 | Memilih Penyearah Jembatan dari Arus DC Bus Inverter | 52 | `memilih-penyearah-jembatan-dari-arus-dc-bus-inverter` | penyearah inverter, arus DC bus | `/ca/bridge-rectifiers/`, `/ca/igbt-modules/` |
| 10 | Perbedaan SKKD dan SKKE Dua Topologi Modul Dioda Semikron | 57 | `perbedaan-skkd-dan-skke-dua-topologi-modul-dioda-semikron` | SKKD vs SKKE, diode module semikron | `/part/skkd-100-16/`, `/part/skke-162-16/` |

#### K3. Diodes (4 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 11 | Dioda Fast Recovery DSEI dan DLA pada Inverter Industri | 55 | `dioda-fast-recovery-dsei-dan-dla-pada-inverter-industri` | fast recovery diode DSEI, DLA | `/part/dsei2x101-12a/`, `/part/dla60i1200ha/` |
| 12 | Dioda Freewheeling dan Perannya pada Modul IGBT Panel | 53 | `dioda-freewheeling-dan-perannya-pada-modul-igbt-panel` | diode freewheeling IGBT | `/ca/diodes/`, `/ca/igbt-modules/` |
| 13 | Cara Membaca Kode Kelas Tegangan pada Dioda Modul Daya | 54 | `cara-membaca-kode-kelas-tegangan-pada-dioda-modul-daya` | kode tegangan dioda modul, VRRM | `/ca/diodes/` |
| 14 | Dioda Stud dan Modul Mana yang Dipakai di Rectifier | 51 | `dioda-stud-dan-modul-mana-yang-dipakai-di-rectifier` | dioda stud, SKN SKR, rectifier | `/part/skn-100-16/`, `/part/skr-100-16/` |

#### K4. Servis dan pemilihan lintas kategori (4 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 15 | Proteksi IPM Overcurrent Short Circuit dan Overheat | 51 | `proteksi-ipm-overcurrent-short-circuit-dan-overheat` | IPM proteksi, intelligent power module | `/ca/igbt-modules/`, `/part/pm75cg1b120/` |
| 16 | IPM atau IGBT dengan Driver Diskrit untuk Panel Baru | 52 | `ipm-atau-igbt-dengan-driver-diskrit-untuk-panel-baru` | IPM vs IGBT driver | `/ca/igbt-modules/` |
| 17 | Alarm IPM Fuji dan Cara Membaca Kode Trip di Panel | 50 | `alarm-ipm-fuji-dan-cara-membaca-kode-trip-di-panel` | alarm IPM Fuji, 6MBP alarm | `/part/6mbp50ra060/`, `/part/7mbp100ra060/` |
| 18 | Mengganti IPM Mitsubishi dengan Seri Pengganti Setara | 53 | `mengganti-ipm-mitsubishi-dengan-seri-pengganti-setara` | ganti IPM Mitsubishi, PM75CG1B120 | `/part/pm75cg1b120/`, `/part/pm200cg1c065/` |

#### K5. Brand kosong yang dicari pasar (3 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 19 | International Rectifier IRKD dan IRKE Modul Dioda Lama | 54 | `international-rectifier-irkd-dan-irke-modul-dioda-lama` | International Rectifier, IRKD, IRKE | `/ma/international-rectifier/`, `/ca/diodes/` (setelah 8 part IR masuk) |
| 20 | Toshiba IGBT Module dan IPM yang Masih Dicari Pasar | 51 | `toshiba-igbt-module-dan-ipm-yang-masih-dicari-pasar` | Toshiba IGBT module, Toshiba IPM | `/ca/igbt-modules/` (target isi part Toshiba saat masuk) |
| 21 | Hitachi Power Semiconductor dan Modul IGBT untuk Traksi | 55 | `hitachi-power-semiconductor-dan-modul-igbt-untuk-traksi` | Hitachi IGBT module, modul IGBT traksi | `/ca/igbt-modules/` (target isi part Hitachi saat masuk) |

#### K6. Relasi merek (4 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 22 | EUPEC dan Jejaknya pada Modul Infineon yang Beredar | 51 | `eupec-dan-jejaknya-pada-modul-infineon-yang-beredar` | EUPEC IGBT, eupec sekarang infineon | `/ma/infineon/`, `/part/etd630n16p60-sfh756v/` |
| 23 | Semikron Danfoss Setelah Penggabungan dan Stok Lama Pasar | 57 | `semikron-danfoss-setelah-penggabungan-dan-stok-lama-pasar` | Semikron Danfoss, SKB52/18 | `/ma/semikron/`, `/part/skb52-18/`, `/part/skt1200-16e/` |
| 24 | Infineon FF FS FP dan FZ Empat Topologi Modul IGBT | 50 | `infineon-ff-fs-fp-dan-fz-empat-topologi-modul-igbt` | Infineon FF FS FP FZ, topologi IGBT | `/ma/infineon/` |
| 25 | Membaca Kode Modul Mitsubishi CM QM dan PM Intellimod | 53 | `membaca-kode-modul-mitsubishi-cm-qm-dan-pm-intellimod` | kode Mitsubishi CM, PM Intellimod | `/ma/mitsubishi-electric/`, `/part/cm300dy-24t/`, `/part/pm75cg1b120/` |

#### K7. Istilah pasar untuk kategori yang namanya berbeda (3 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 26 | SCR dan Thyristor Istilah Pasar dan Lembar Data Teknis | 54 | `scr-dan-thyristor-istilah-pasar-dan-lembar-data-teknis` | SCR module, SCR thyristor Indonesia | `/ca/thyristor-modules/`, `/ca/thyristors/` |
| 27 | Rectifier Module dan Diode Module Cara Membedakan Istilah | 57 | `rectifier-module-dan-diode-module-cara-membedakan-istilah` | rectifier module, diode module | `/ca/bridge-rectifiers/`, `/ca/diodes/` |
| 28 | Intelligent Power Module dan IPM Mengapa Disebut Modul IGBT | 59 | `intelligent-power-module-dan-ipm-mengapa-disebut-modul-igbt` | intelligent power module, IPM | `/ca/igbt-modules/` |

#### K8. Keandalan dan pengadaan modul daya (4 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 29 | Modul Semikonduktor Daya dan Umur Simpan di Gudang | 50 | `modul-semikonduktor-daya-dan-umur-simpan-di-gudang` | umur simpan modul daya, stok gudang | `/ca/igbt-modules/` |
| 30 | Memilih Modul Daya dari Suhu Kabinet dan Heatsink Lini | 54 | `memilih-modul-daya-dari-suhu-kabinet-dan-heatsink-lini` | derating suhu modul, heatsink | `/ca/igbt-modules/`, `/ca/thyristor-modules/` |
| 31 | Komponen Palsu pada Modul Daya dan Cara Mengenalinya | 52 | `komponen-palsu-pada-modul-daya-dan-cara-mengenalinya` | modul IGBT palsu, komponen palsu | `/ca/igbt-modules/` |
| 32 | Menyimpan Modul Daya agar Tidak Rusak Sebelum Dipakai | 53 | `menyimpan-modul-daya-agar-tidak-rusak-sebelum-dipakai` | cara menyimpan modul IGBT | `/ca/igbt-modules/` |

#### K9. Substituksi merek kosong (3 judul)

| No | Judul | Karakter | Slug | Keyword utama | Halaman dituju |
|---:|---|---:|---|---|---|
| 33 | Micro Commercial Components untuk Dioda Diskrit Impor | 53 | `micro-commercial-components-untuk-dioda-diskrit-impor` | MCC diode, micro commercial components | `/ca/diodes/` (target isi part MCC saat masuk) |
| 34 | ON Semiconductor dan Dioda Daya untuk Panel Industri | 52 | `on-semiconductor-dan-dioda-daya-untuk-panel-industri` | ON Semiconductor diode, onsemi | `/ca/diodes/` (target isi part onsemi saat masuk) |
| 35 | WeEn Semiconductors dan Thyristor Warisan Philips NXP | 53 | `ween-semiconductors-dan-thyristor-warisan-philips-nxp` | WeEn thyristor, WeEn Semiconductors | `/ca/thyristor-modules/` (target isi part WeEn saat masuk) |


---

## 5. RENCANA NON-ARTIKEL (WAJIB SEBELUM ARTIKEL)

### 5.1 Redirect 301

Sudah dipasang di `public/.htaccess`, digabung dengan blok kategori lama (duplikat aturan lama dirapikan). Terverifikasi lewat Apache lokal: 200 untuk halaman tujuan, tidak ada loop.

```
RewriteRule ^ca/scr-modules/?$ /ca/thyristor-modules/ [R=301,L]
RewriteRule ^ca/rectifiers/?$ /ca/bridge-rectifiers/ [R=301,L]
RewriteRule ^ca/rectifier-module/?$ /ca/bridge-rectifiers/ [R=301,L]
RewriteRule ^ca/penyearah-jembatan/?$ /ca/bridge-rectifiers/ [R=301,L]
RewriteRule ^ca/ipm/?$ /ca/igbt-modules/ [R=301,L]
RewriteRule ^ca/intelligent-power-modules/?$ /ca/igbt-modules/ [R=301,L]
RewriteRule ^ca/pim/?$ /ca/igbt-modules/ [R=301,L]
RewriteRule ^ca/diode-modules/?$ /ca/diodes/ [R=301,L]
RewriteRule ^ca/diode-modul/?$ /ca/diodes/ [R=301,L]
RewriteRule ^part/pm100rsa060-2/?$ /part/pm100rsa060/ [R=301,L]
```

### 5.2 Deskripsi dan istilah pasar di halaman arsip

Ganti `metaDescription` generik di `src/pages/ca/[slug].astro` dengan deskripsi yang menyebut istilah pasar:

| Halaman | Meta description baru (110-160 karakter) | Istilah pasar yang dicantumkan |
|---|---|---|
| `/ca/igbt-modules/` | Modul IGBT, IPM, PIM, dan six-pack dari Infineon, Semikron, Fuji Electric, dan Mitsubishi. Cek stok dan minta penawaran via WhatsApp. | IGBT module, IPM, PIM, intelligent power module |
| `/ca/thyristor-modules/` | Modul thyristor dan SCR: SKKT, SKKH, MCC, MCD, TT, SKT. Distributor di Batam untuk soft starter, penyearah, dan kontrol fasa. | SCR module, silicon controlled rectifier, thyristor module |
| `/ca/diodes/` | Diode module, dioda fast recovery, stud diode SKN SKR, dan dioda diskrit. Stok lengkap untuk rectifier dan inverter industri. | diode module, fast recovery diode, stud diode |
| `/ca/bridge-rectifiers/` | Bridge rectifier satu dan tiga fasa: DDB6U, VVZ, SKB, DF, 160MT. Penyearah jembatan untuk inverter, UPS, dan las industri. | bridge rectifier, rectifier module, penyearah jembatan |

Tambahkan di bawah narasi `SeoGenerator` blok tiga baris "Dikenal juga sebagai" (`SCR module`, `silicon controlled rectifier`, `rectifier module`, `diode module`, `intelligent power module`) agar sinonim tercakup secara natural tanpa keyword stuffing.

### 5.3 Schema

- `/ca/[slug]` dan `/ma/[slug]` sudah punya `BreadcrumbList` dan `ItemList`. Tambahkan `CollectionPage` di `@graph` sebagai pembungkus agar Google membaca halaman arsip sebagai koleksi, bukan sekadar daftar.
- `/part/[slug]` tetap memakai schema `Product` + `Organization` + `WebPage` + `BreadcrumbList` yang sudah ada. Field `offers.price` biarkan kosong sampai harga riil tersedia.
- Artikel baru: `Article` (sudah otomatis) + tautan internal ke minimal 3 part dan 1 arsip kategori.

### 5.4 Katalog: part yang wajib masuk sebelum artikel ditulis

| Prioritas | Brand | Series | Jumlah | Kategori kanonik | Catatan |
|---:|---|---|---:|---|---|
| 1 | International Rectifier | IRKD, IRKE, IRKT, IRKH, IRKL, IRKJ, IRKC | 8 | `Diodes` / `Thyristor Modules` | Dicari pasar Batam, cocok dengan artikel 19 |
| 1 | Toshiba | 2SK, 2SJ, GT60N321, 50JR22, 2MBI | 6 | `IGBT Transistors` / `IGBT Modules` / `Diodes` | Menyiapkan arsip `/ma/toshiba/` |
| 2 | Hitachi Power Semiconductor | Modul IGBT traksi (mis. seri MBM) | 4 | `IGBT Modules` | Menyiapkan arsip `/ma/hitachi-power-semiconductor/` |
| 2 | Micro Commercial Components | Bridge SMD, zener, dioda diskrit | 6 | `Diodes` | Menyiapkan arsip `/ma/micro-commercial-components/` |
| 3 | ON Semiconductor | Dioda daya, MOSFET | 5 | `Diodes` | Merebut pencarian "onsemi" |
| 3 | WeEn Semiconductors | Thyristor BT151, BT152 | 4 | `Thyristors` | Menyiapkan arsip `/ma/ween-semiconductors/` |
| 4 | Siemens Semiconductor | Alihkan ke Infineon | — | — | Jangan buat arsip terpisah |
| 4 | EUPEC, Danfoss | Tidak ada part baru; cukup artikel relasi | — | — | Jangan buat arsip terpisah |

**Aturan penambahan part:** setiap part baru wajib pakai nama kanonik di `PRIORITAS-OPTIMASI-KATALOG.md` bagian 2A, slug = judul part lowercase tanpa prefix brand, dan gambar lokal `/img/<slug>.webp` atau `/placeholder-product.png` sampai foto tersedia. Setelah part masuk, arsip brand otomatis muncul di `/ma/[slug]/`.

---

## 6. PEMETAAN KATEGORI KE BRAND TARGET

Matriks berikut menunjukkan brand mana yang relevan untuk kategori mana. Sel "kosong" adalah gap yang harus diisi katalog.

| Brand | IGBT Modules | Thyristor Modules | Bridge Rectifiers | Diodes | Thyristors |
|---|---:|---:|---:|---:|---:|
| Infineon | 41 | 6 | 5 | 4 | 4 |
| Semikron | 15 | 11 | 1 | 13 | 3 |
| IXYS | 2 | 17 | 4 | 11 | 2 |
| Fuji Electric | 17 | 0 | 0 | 0 | 0 |
| Mitsubishi Electric | 14 | 0 | 0 | 0 | 0 |
| Powerex | 5 | 1 | 0 | 4 | 0 |
| ABB | 2 | 0 | 0 | 0 | 0 |
| Starpower | 8 | 0 | 0 | 0 | 0 |
| Vishay | 0 | 1 | 2 | 4 | 1 |
| Microchip Technology | 1 | 0 | 0 | 0 | 0 |
| SanRex | 1 | 1 | 2 | 0 | 0 |
| STMicroelectronics | 0 | 0 | 0 | 0 | 1 |
| International Rectifier | 0 | 0 | 0 | 0 | 0 |
| Toshiba | 0 | 0 | 0 | 0 | 0 |
| Hitachi Power Semiconductor | 0 | 0 | 0 | 0 | 0 |
| Micro Commercial Components | 0 | 0 | 0 | 0 | 0 |
| ON Semiconductor | 0 | 0 | 0 | 0 | 0 |
| WeEn Semiconductors | 0 | 0 | 0 | 0 | 0 |
| Siemens Semiconductor | 0 | 0 | 0 | 0 | 0 |
| EUPEC | 0 | 0 | 0 | 0 | 0 |
| Danfoss | 0 | 0 | 0 | 0 | 0 |

**Bacaan matriks:**
- **Infineon dan Semikron** sudah kuat di 4-5 kategori; fokus artikel adalah memperdalam topologi dan pemilihan, bukan menambah part.
- **IXYS** kuat di Thyristor Modules dan Diodes; artikel 1, 10, 11 langsung mendorong halaman yang sudah ada.
- **Fuji Electric, Mitsubishi Electric, Starpower, ABB** hanya ada di IGBT Modules; artikel K4 dan K6 memperkuat.
- **SanRex, Vishay, STMicroelectronics** tipis di semua kategori; artikel 8 dan 25 menyentuh SanRex dan Vishay.
- **Powerex** punya 10 part tersebar di 3 kategori; artikel 19 (IR) dan 25 (Mitsubishi) tidak menyentuh Powerex, jadi pertimbangkan 1 artikel Powerex di gelombang berikutnya.

---

## 7. JADWAL EKSEKUSI BERTAHAP

### Gelombang 0 — Persiapan (1-2 hari kerja, tanpa artikel)

- [x] Tambah 5 redirect 301 di `public/.htaccess` (bagian 5.1). Selesai 2026-12-17, diuji dengan Apache lokal.
- [x] Ganti `metaDescription` 4 halaman arsip (bagian 5.2). Selesai 2026-12-17 lewat `src/lib/istilah-pasar.ts`.
- [x] Tambah blok "Dikenal juga sebagai" di halaman arsip. Selesai 2026-12-17, dirender dari `istilah-pasar.ts`.
- [x] Tambah `CollectionPage` di schema `/ca/[slug]` dan `/ma/[slug]`. Selesai 2026-12-17, termasuk `alternateName`.
- [x] Koreksi `PM100RSA060` (Powerex → Mitsubishi Electric) dan gabung duplikat `pm100rsa060`/`pm100rsa060-2`. Selesai 2026-12-17: `-2` dihapus, redirect 301 ke `/part/pm100rsa060/`, gambar diganti ke IPM Mitsubishi yang benar.
- [x] Gabung 10 judul duplikat (11 berkas berlebih) di `src/content/parts/`: M50100TB1600, BSM50GP120, QUINT-PS/1AC/24DC/10, 3RW3014-1BB04, XSAV11801, A06B-6079-H201, 3RW4038-1TB04, A06B-6290-H208, 2080-LC30-24QBB, TCD2M20080CMX. Selesai 2026-12-18; katalog 627 -> 616 part, 11 redirect 301 di `public/.htaccess` (blok D2), gambar diganti ke `/img/<slug>.webp`.
- [x] Perbarui `AGENTS.md` (bagian "Istilah Pasar dan Taksonomi Kanonik" + angka katalog 627 part, 4 draft). Selesai 2026-12-17.

### Gelombang 1 — Thyristor dan Penyearah (10 artikel)

Urutan: 1, 2, 3, 6, 10, 7, 8, 9, 14, 26.

Target: 10 artikel terbit dalam 10 hari, masing-masing dengan gambar 4:3, internal link ke minimal 3 part, dan 1 arsip kategori.

### Gelombang 2 — Dioda dan IPM (8 artikel)

Urutan: 11, 12, 13, 15, 16, 17, 18, 27.

Syarat: artikel 15-18 baru ditulis setelah part IPM Fuji dan Mitsubishi dicek ulang label gambarnya.

### Gelombang 3 — Brand kosong dan relasi merek (8 artikel)

Urutan: 19, 20, 21, 22, 23, 24, 25, 28.

Syarat: artikel 19, 20, 21 baru ditulis **setelah** part International Rectifier, Toshiba, dan Hitachi masuk katalog (bagian 5.4). Tanpa part, artikel akan menaut ke halaman kosong.

### Gelombang 4 — Keandalan dan substituksi (9 artikel)

Urutan: 29, 30, 31, 32, 33, 34, 35, 4, 5.

Syarat: artikel 33-35 menunggu part MCC, ON Semiconductor, dan WeEn masuk katalog.

### Ringkasan jadwal

| Gelombang | Artikel | Durasi target | Prasyarat |
|---|---:|---|---|
| 0 | 0 | 1-2 hari | — |
| 1 | 10 | 10 hari | Gelombang 0 selesai |
| 2 | 8 | 8 hari | Part IPM dicek labelnya |
| 3 | 8 | 8 hari | Part IR, Toshiba, Hitachi masuk |
| 4 | 9 | 9 hari | Part MCC, onsemi, WeEn masuk |
| **Total** | **35** | **±37 hari kerja** | |

---

## 8. RISIKO DAN MITIGASI

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Membuat kategori baru untuk SCR, IPM, Rectifiers, Diode Modules | Arsip tipis, kanibalisasi, melanggar standar taksonomi | Redirect + istilah pasar di artikel, bukan kategori baru |
| Artikel brand kosong (IR, Toshiba, Hitachi, MCC, onsemi, WeEn) menaut ke halaman kosong | Tautan internal rusak, pengalaman buruk | Tulis setelah part masuk katalog (gelombang 3-4) |
| Duplikat part `PM100RSA060` dengan brand berbeda | Dua halaman bersaing, schema ganda | Gabung dan koreksi brand sebelum artikel 25 ditulis |
| Istilah "harga" di judul | Melanggar larangan klaim harga absolut | Semua judul sudah bebas kata harga |
| Keyword stuffing istilah pasar | Penalti ringan, kualitas GEO turun | Istilah pasar dipakai natural di judul, H2, dan satu blok "Dikenal juga sebagai" |
| Artikel bertabrakan dengan 29 artikel semikonduktor daya yang sudah ada | Kanibalisasi | Semua judul sudah divalidasi tidak duplikat slug dan tidak menabrak keyword artikel lama |

---

## 9. INDIKATOR KEBERHASILAN

| Indikator | Sekarang | Target 60 hari |
|---|---:|---:|
| Artikel semikonduktor daya | 29 | 64 |
| Part brand target | 12 dari 21 | 18 dari 21 |
| Halaman arsip kategori dengan meta unik | 0 dari 4 | 4 dari 4 |
| Redirect 301 istilah pasar | 0 | 5 |
| Artikel yang menaut ke minimal 3 part | 5 | 35 |
| Query kategori baru di GSC (bulan berjalan) | — | +25% |

---

## 10. CATATAN DATA

- Seluruh jumlah part dihitung dari `src/content/parts/*.md` pada 2026-12-17.
- Kategori `Rectifiers`, `SCR Modules`, `Intelligent Power Modules`, `Diode Modules` tidak ada di taksonomi.
- Rujukan `/ca/.../` dan `/ma/.../` di bagian 2, 5.1, 5.2, dan 5.4 untuk slug yang belum ada sengaja ditulis sebagai target (redirect atau arsip yang akan muncul setelah part masuk). Seluruh rujukan `/part/.../` sudah dicek ada di `src/content/parts/`. Padanan terdekat tercatat di bagian 2.
- Aturan arsip brand lama: **EUPEC**, **Siemens Semiconductor**, dan **Danfoss** tidak dibuatkan arsip terpisah karena label itu sudah menyatu ke Infineon (EUPEC sejak 1999, lini semikonduktor Siemens sejak 1999) dan Semikron (Semikron Danfoss sejak 2022), serta hanya muncul di body part lama. Pencariannya ditangkap artikel relasi 22 dan 23.
- Sebaliknya, **International Rectifier**, **Toshiba**, **Hitachi Power Semiconductor**, **Micro Commercial Components**, **ON Semiconductor**, dan **WeEn Semiconductors** tetap layak punya arsip `/ma/<slug>/` karena pembeli masih mencari nama brand itu, bukan nama pemilik barunya. Part International Rectifier baru dicatat dengan `manufacturer: International Rectifier`, bukan Infineon, agar arsipnya muncul dan tidak menabrak 64 part Infineon yang sudah ada.
- Ejaan merek: Semikron menulis namanya dengan huruf kapital (SEMIKRON). Artikel dan dokumen ini memakai `Semikron` agar konsisten dengan artikel yang sudah terbit.
- Artikel yang sudah ada dan tidak boleh diduplikasi judulnya: `perbedaan-stud-diode-semikron-skn-dan-skr-pada-heatsink`, `panduan-modul-semikron-semipack-skkt-skkh-skkd-skke`, `panduan-modul-daya-ixys-mcc-mcd-mdd-penyearah-vvz`, `fungsi-brake-chopper-modul-rectifier-infineon-ddb6u`, `cara-membaca-kode-thyristor-kp-dan-memilih-kapsul`, `modul-igbt-ipm-mitsubishi-cm-dan-pm`, `panduan-memilih-modul-pim-infineon-fp-series`, `panduan-memilih-modul-igbt-fuji-electric-6mbp-rh-vs-ra`.
- 35 judul di atas sudah dicek panjang 50-60 karakter, bebas titik dua, bebas angka Arab/Romawi, dan tidak duplikat slug.
