# PRIORITAS-OPTIMASI-KATALOG.md — Rencana Pengoptimalan Trafik & Penjualan

Dokumen ini adalah **panduan kerja prioritas utama** di Alfa Elektrindo untuk mengoptimalkan trafik mesin pencari (Google SEO/GEO) dan konversi penjualan B2B terhadap brand serta series/part number kunci.

> **Catatan Pengerjaan**: Dokumen ini dikerjakan dan dilengkapi **secara bertahap**, bukan sekaligus. Setiap kali ada penambahan data katalog baru atau artikel pilar yang terbit, update status pada tabel di bawah ini.

---

## 0. PRIORITAS UTAMA: IGBT Modules (berlaku sejak 2026-11-17)

**Keputusan strategis: penjualan IGBT didorong lebih dahulu sebelum brand/kategori lain.** Kategori `IGBT Modules` adalah kategori terbesar (±96 part) dengan nilai transaksi tertinggi, dan 70% konversi B2B berasal dari exact part number. Seluruh kapasitas kerja (input part, gambar, artikel pilar) dialokasikan dulu ke klaster IGBT di bawah ini sebelum kembali ke thyristor, dioda, fuse, sensor, atau SPD.

### 0A. Pembersihan gambar placeholder IGBT (PRIORITAS #1 — 51 part teridentifikasi)
Audit 2026-12-21: masih ada **51 part kategori `IGBT Modules`** memakai `/placeholder-product.png` (40 part sebelum batch 2026-12-21 + 11 part baru batch 2026-12-21 yang belum ada fotonya). Daftar (per brand):

| Brand | Part placeholder |
|:---|:---|
| **Infineon** | `FF200R12KT4`, `FF200R17KE3`, `FF225R12ME4`, `FF300R12KS4`, `FF300R12ME4-B60`, `FF300R17KE3`, `FF400R12KT3`, `FF400R12KT4`, `FF450R12KE4`, `FF900R12IP4`, `FP10R12W1T4`†, `FP10R12YT3`, `FP15R12W1T4`†, `FP15R12W2T4`*, `FP25R12U1T4`, `FP25R12W2T4`, `FP25R12W2T4_B11`, `FP25R12W2T4P`†, `FP35R12W2T4`, `FP40R12KE3`, `FP50R12KT3`, `FP50R12KT4`, `FP50R12KT4G`*, `FP50R12W2T7`†, `FP75R12KT4-B15`, `FS150R17KE3FG-S1`, `FS225R12KE3`, `FS300R12KE3`, `FS30R06XE3`, `FS450R12KE3-S1`, `FZ2400R12HP4`, `FZ600R12KE3` |
| **Semikron** | `SKiiP 12AC12T4V1`†, `SKiiP 13AC12T4V1`*, `SKiiP 23AC12T4V1`*, `SKiiP 24AC12T4V1`†, `SKiiP 25AC12T4V1`†, `SKM100GB12T4`†, `SKM150GB12T4`*, `SKM200GB063D`†, `SKM200GB12T4`*, `SKM300GB12T4`†, `SKM400GB123D`*, `SKM400GB126D`*, `SKM75GB063D`† |
| **ABB** | `FS225R12KE3/AGDR-71C S`, `FS300R12KE3/AGDR-72C` |
| **IXYS** | `IXGN400N60A3`, `IXXN110N65B4H1` |
| **Mitsubishi Electric** | `CM300DY1-24NF` |
| **VINCOTECH** | `P830A3203` |

Tanda `*` = part baru batch 0B 2026-11-20; tanda `†` = part baru batch 0B 2026-12-21. Total placeholder seluruh kategori kini **126 part** (115 sebelum batch + 11 part baru).

Urutan pengerjaan: mulai dari **Infineon FF/FS** (sudah punya artikel pilar `penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian` sehingga trafiknya sudah berjalan), lalu **FP**, lalu **Semikron BSM/SKM/SKiiP**, **Mitsubishi CM**, **Starpower GD**, **IXYS**. Setiap part yang mendapat foto lokal wajib diperiksa labelnya terhadap part number (pola kerja seperti batch KP dan Fuji 2MBI300U2B-060-50).

### 0B. Input part number IGBT yang belum ada (PRIORITAS #2)
- ~~**Fuji Electric**: `6MBP50RTA060`, `6MBP50RTB060`, `7MBP50RA060`, `7MBP100RA060`.~~ ✅ Selesai 2026-11-18 (total Fuji kini 17 part).
- ~~**Infineon FP**: batch 1 (3 part) — `FP15R12W2T4`, `FP25R12W2T4` (ditulis ulang berbasis datasheet), `FP50R12KT4G`.~~ ✅ Selesai 2026-11-20. ~~Batch 2 (4 part) — `FP10R12W1T4`, `FP15R12W1T4`, `FP25R12W2T4P`, `FP50R12W2T7`.~~ ✅ Selesai 2026-12-21 (total FP 15 part, Infineon 67 part).
- ~~**Semikron SKM**: batch 1 (4 part) — `SKM150GB12T4`, `SKM200GB12T4`, `SKM400GB123D`, `SKM400GB126D`.~~ ✅ Selesai 2026-11-20. ~~Batch 2 (4 part) — `SKM100GB12T4`, `SKM300GB12T4`, `SKM75GB063D`, `SKM200GB063D`.~~ ✅ Selesai 2026-12-21 (total SKM 14 part).
- ~~**SKiiP / MiniSKiiP**: batch 1 (2 part) — `SKiiP 13AC12T4V1` (housing II 1), `SKiiP 23AC12T4V1` (housing II 2).~~ ✅ Selesai 2026-11-20. ~~Batch 2 (3 part) — `SKiiP 24AC12T4V1`, `SKiiP 25AC12T4V1`, `SKiiP 12AC12T4V1`.~~ ✅ Selesai 2026-12-21 (total SKiiP 6 part, Semikron 51 part).
- **Starpower GD**: varian lanjutan + konten substitusi ekonomis IGBT.

### 0C. Artikel pilar IGBT (PRIORITAS #3)
Klaster 3 diperluas menjadi klaster prioritas tunggal IGBT. Target artikel:
- ~~**Starpower**: artikel pilar pertama (substitusi ekonomis modul IGBT untuk pengganti Infineon/Mitsubishi).~~ ✅ Terbit 2026-11-18 (`modul-igbt-starpower-gd-series-pengganti-ekonomis`).
- ~~**Infineon FP series**: panduan memilih FP untuk drive kecil-menengah (belum ada artikel dedicated FP).~~ ✅ Terbit 2026-11-20 (`panduan-memilih-modul-pim-infineon-fp-series`).
- **Semikron SKM/BSM**: panduan penggantian modul IGBT SKM/BSM pada inverter lama.
- **Mitsubishi CM vs PM**: melengkapi artikel yang sudah terbit dengan sudut pandang substitusi.

### 0D. Brand/kategori lain (ditunda)
Semua item non-IGBT pada matriks bagian 2 (Semikron SKKT/SKKH/SKKD, SanRex PK, Thyristor KP tegangan tinggi & KK, MTL SD varian, varian TT/DDB, artikel SanRex) **ditunda sampai prioritas 0A-0C selesai**, kecuali ada permintaan pelanggan mendesak.

### 0E. Part lama era WordPress yang belum di-input (dari laporan 404 GSC, audit 2026-11-20)

Dari audit 122 URL 404 Google Search Console (2026-11-20), teridentifikasi **33 part number** yang pernah terindeks Google di era WordPress namun **belum ada di katalog Astro**. Saat ini semua URL lama tersebut dialihkan 301 ke arsip brand/kategori terdekat di `public/.htaccess` (blok F). **Setiap kali part di bawah ini di-input, tambahkan redirect 301 spesifik di bagian F `.htaccess`** (pola: `RewriteRule ^part/<slug-lama>/?$ /part/<slug-baru>/ [R=301,L]`) agar pengunjung dari Google jatuh langsung ke halaman part, bukan arsip.

Part dengan padanan slug polos yang sudah ada di katalog (tinggal tambah redirect spesifik): `FF300R12KT4` (`infineon-igbt-ff300r12kt4`), `HMCP050K2C` (`eaton-mccb-hmcp050k2c`), `DF100AA160` (`sanrex-igbt-df100aa160`), `SKM200GB125D` (`semikron-igbt-skm200gb125d`).

Daftar 33 part yang belum di-input (format: part number — brand kanonik — slug URL lama):

| Part Number | Brand kanonik | Kategori disarankan | Slug URL lama (WordPress) |
|:---|:---|:---|:---|
| `FS100R12KE3` | Infineon | IGBT Modules | `infineon-igbt-fs100r12ke3` |
| `FS75R12KE3` | Infineon | IGBT Modules | `infineon-igbt-fs75r12ke3` |
| `FF450R12KT4` | Infineon | IGBT Modules | `infineon-igbt-ff450r12kt4` |
| `6MBP150RTM060-10` | Fuji Electric | IGBT Modules | `fuji-electric-igbt-6mbp150rtm060-10` |
| `7MBR25SA120H-70` | Fuji Electric | IGBT Modules | `fuji-electric-igbt-7mbr25sa120h-70` |
| `2MBI300P-140-03` | Fuji Electric | IGBT Modules | `fuji-electric-igbt-2mbi300p-140-03` |
| `PTSA204176-01` | Fuji Electric | IGBT Modules | `fuji-electric-igbt-ptsa204176-01` |
| `SKB 30-16A1` | Semikron | Bridge Rectifiers | `semikron-bridge-rectifier-skb-30-16a1` |
| `SKKH 57/16` | Semikron | Thyristor Modules | `semikron-igbt-skkh57-16` |
| `SKKH 132/16E` | Semikron | Thyristor Modules | `semikron-igbt-skkh-132-16e` |
| `SKKT 57/08 E` | Semikron | Thyristor Modules | `semikron-thyristor-modules-skkt-57-08e` |
| `MWI100-12E8` | IXYS | Diodes | `ixys-diode-modules-mwi100-12e8` |
| `MCC312-18IO1` | IXYS | Thyristor Modules | `ixys-thyristor-modules-mcc312-18io1` |
| `DD240KB160` | SanRex | Diodes | `sanrex-diode-modules-dd240kb160` |
| `DF30AA160` | SanRex | Diodes | `sanrex-igbt-df30aa160` |
| `170M4258` | Eaton Bussmann | Fuses | `bussman-fuse-170m4258` |
| `170M5146` | Eaton Bussmann | Fuses | `bussmann-fuse-170m5146` |
| `M50100THA1600-8700` | Crydom | Solid State Relays | `crydom-solid-state-relay-m50100tha1600-8700` |
| `E6C2-CWZ6C` | Omron | Rotary Encoder | `omron-rotary-encoder-e6c2-cwz6c` |
| `DZ47sLE` | Delixi | Molded Case Circuit Breakers | `delixi-mcb-dz47sle` |
| `DCS800-S02-0450-05` | ABB | Drives | `abb-dc-converter-dcs800-s02-0450-05` |
| `CXA-P1212B-WJL` | TDK-Lambda | Power Supplies | `tdk-inverter-cxa-p1212b-wjl` |
| `6RX1240-0AK01` | Siemens | PLC | `siemens-communications-board-6rx1240-0ak01` |
| `PC00661B` | Vacon | Drives | `vacon-inverter-driver-broad-pc00661b` |
| `MFC200-18` | Hangzhou Touzhi | IGBT Modules | `hangzhou-touzhi-electric-power-module-mfc200-18` |
| `MDS100B-16` | Siling Electronics | IGBT Modules | `siling-electronics-igbt-mds100b-16` |
| `IRKT71/12` | IOR | Thyristor Modules | `ior-thyristor-modules-irkt-71-12` |
| `BKT0005-BKT-67M-005-U-S92` | Balluff | Proximity Sensors | `balluff-sensor-bkt0005-bkt-67m-005-u-s92` |
| `S5-5-A2-32` | Datalogic | Photoelectric Sensors | `datalogic-sensor-s5-5-a2-32` |
| `MJ2-1703` | Moujen | Limit Switches | `moujen-limit-switches-mj2-1703` |
| `HB2E-DC24V-2` | Panasonic | Industrial Relays | `nais-relay-hb2e-dc24v-2` |
| `A50L-1-0125A` | Toshiba | IGBT Transistors | `toshiba-transistor-module-a50l-1-0125a` |
| `CAL22SH` | Nagohari Industri | Pneumatic / Coupling | `nagohari-industri-quick-coupling-cal22sh` |

Catatan pengerjaan:
- Prioritaskan part IGBT/semikonduktor daya (Infineon FS/FF, Fuji 6MBP/2MBI, Semikron SKKH/SKKT, IXYS, SanRex) karena menyambung dengan Prioritas 0A-0C; part aksesori (sensor, relay, coupling) menyusul.
- Brand di atas yang belum punya arsip aktif (Delixi, Vacon, Datalogic, Moujen, Siling, IOR, Hangzhou Touzhi, Nagohari) akan otomatis muncul di `/ma/[slug]/` begitu part pertama di-input.
- Semua part baru wajib mengikuti taksonomi kanonik bagian 2A dan alur Tahap A-C.


---

## 1. Latar Belakang & Masalah
- **Kebutuhan**: Mengoptimalkan penjualan komponen spesifik untuk brand manufaktur industri terkemuka.
- **Karakteristik Pencarian Industri (B2B)**: 70% konversi berasal dari pencarian exact part number (`/part/[slug]`), 20% dari brand/kategori (`/ma/[slug]`, `/ca/[slug]`), dan 10% dari artikel edukasi teknis / troubleshooting (`/blog/[slug]`).
- **Strategi Utama**:
  1. **Lengkapi Database Katalog**: Part number yang dicari pembeli wajib ada di `src/content/parts/` agar memiliki URL transaksional dan schema `Product`.
  2. **Topic Cluster / Artikel Pilar**: Menulis artikel teknis non-komoditas per brand cluster untuk menangkap teknisi/purchasing yang mencari solusi kegagalan komponen, lalu mengarahkan link ke halaman part terkait.
  3. **Internal Linking**: Memanfaatkan autolink ke arsip brand dan rekomendasi produk terkait.

---

## 2. Matriks Audit Brand & Series Target

Total katalog awal saat audit: **548 part**. Kondisi akhir **2026-12-21**: **627 part**, **103 artikel blog** (100 terbit, 3 draft), **74 kategori**, **74 brand** (setelah konsolidasi taksonomi kategori & manufacturer, batch MTL, Fuji Electric, KP Thyristor, serta batch 0B IGBT Semikron/Infineon).

| No | Brand | Target Series / Prefix | Status di Website | Part yang Tersedia Saat Ini | Rencana Aksi Bertahap |
|:---|:---|:---|:---|:---|:---|
| 1 | **Semikron** | `SKN` (Stud Diode Anoda) | **Ada (3)** | `SKN 100/16`, `SKN 240-16`, `SKN 71/12 UNF` | Artikel pilar Klaster 2 terbit (`perbedaan-stud-diode-semikron-skn-dan-skr-pada-heatsink`) |
| | | `SKR` (Stud Diode Katoda) | **Ada (3)** | `SKR 100/16`, `SKR 26/16`, `SKR 71/16` | Artikel pilar Klaster 2 terbit (`perbedaan-stud-diode-semikron-skn-dan-skr-pada-heatsink`) |
| | | `SKM` (IGBT Module) | **Ada (14)** | `SKM75GB063D`, `SKM75GB12T4`, `SKM100GB12T4`, `SKM150GB12T4`, `SKM195GB066D`, `SKM200GB063D`, `SKM200GB12T4`, `SKM200GB125D`, `SKM300GB12T4`, `SKM400GAL12E4`, `SKM400GB066D`, `SKM400GB123D`, `SKM400GB125D`, `SKM400GB126D` | Batch 1 selesai 2026-11-20 (T4 1200 V 150/200 A + GB123D/GB126D 400 A). Batch 2 selesai 2026-12-21 (`SKM100GB12T4`, `SKM300GB12T4`, `SKM75GB063D`, `SKM200GB063D`) |
| | | `SKKT` (Thyristor Module) | **Ada (5)** | `SKKT 132/16 E`, `SKKT 57/16 E`, `SKKT 106/16 E`, `SKKT 162/16 E`, `SKKT 250/16 E` | Lengkap varian SEMIPACK 1, 2, 3 |
| | | `SKKH` (Thyristor/Diode) | **Ada (4)** | `SKKH 107/16 E`, `SKKH 72/16 E`, `SKKH 162/16 E`, `SKKH 250/16 E` | Lengkap varian SEMIPACK 1, 2, 3 |
| | | `SKKD` (Diode Module) | **Ada (3)** | `SKKD 46/16`, `SKKD 100/16`, `SKKD 162/16` | Lengkap varian SEMIPACK 1 & 2 |
| | | `SKIIP` (IPM / Intelligent) | **Ada (6)** | `SKiiP 12AC12T4V1`, `SKiiP 13AC12T4V1`, `SKiiP 23AC12T4V1`, `SKiiP 24AC12T4V1`, `SKiiP 25AC12T4V1`, `SKiiP 37AC12T4V1` | Batch 1 selesai 2026-11-20 (housing II 1 dan II 2, 1200 V / 25 A nom). Batch 2 selesai 2026-12-21 (`SKiiP 12AC12T4V1`, `SKiiP 24AC12T4V1`, `SKiiP 25AC12T4V1`) |
| | | `SKKE` (Diode Module) | **Ada (4)** | `SKKE 81/16`, `SKKE 162/16`, `SKKE 380/16`, `SKKE 600/16` | Selesai di-input (SEMIPACK 1, 2, 3, 4) |
| | | `SKVC` (Varistor Module) | **Ada (1)** | `SKVC 20A-460` | Selesai di-input (Modul proteksi MOV) |
| | | `SKKQ` (Thyristor Module) | **Ada (2)** | `SKKQ 430/14 E`, `SKKQ 560/14 E` | Selesai di-input (SEMIPACK 5 arus besar) |
| 2 | **IXYS** | `MCC` (Thyristor Module) | **Ada (8)** | `MCC 26`, `MCC 44 (16 & 18)`, `MCC 95`, `MCC 162`, `MCC 255`, `MCC 310`, `MCC 501` | Lengkap varian 26A s.d. 500A |
| | | `MDD` (Diode Module) | **Ada (5)** | `MDD 26`, `MDD 44`, `MDD 95`, `MDD 162`, `MDD 312` | Lengkap varian 26A s.d. 310A |
| | | `DSEI` (Fast Recovery) | **Ada (4)** | `DSEI2X31-06C`, `DSEI2X61-12B`, `DSEI2X101-06A`, `DSEI2X101-12A` | Lengkap varian FRED miniBLOC |
| | | `MCD` (Thyristor/Diode) | **Ada (5)** | `MCD 26-16IO1B`, `MCD 44-16IO1B`, `MCD 95-16IO1B`, `MCD 162-16IO1B`, `MCD 312-16IO1` | Selesai di-input (27A s.d. 320A) |
| | | `VVZ` (Bridge Rectifier) | **Ada (3)** | `VVZ 40-16IO1`, `VVZ 70-16IO7`, `VVZ 110-16IO7` | Selesai di-input (3-phase half-controlled) |
| 3 | **Infineon** | `FF` (Dual IGBT Module) | **Ada (15)** | `FF150R12KS4`, `FF200R12KT4`, `FF300R12KT4`, `FF450R12KE4`, dll. | Artikel pilar terbit |
| | | `FP` (Dual IGBT Module / PIM) | **Ada (15)** | `FP10R12W1T4`, `FP10R12YT3`, `FP15R12W1T4`, `FP15R12W2T4`, `FP25R12U1T4`, `FP25R12W2T4`, `FP25R12W2T4P`, `FP25R12W2T4_B11`, `FP35R12W2T4`, `FP40R12KE3`, `FP50R12KT3`, `FP50R12KT4`, `FP50R12KT4G`, `FP50R12W2T7`, `FP75R12KT4-B15` | Batch 1 selesai 2026-11-20 (FP15R12W2T4, FP25R12W2T4 ditulis ulang, FP50R12KT4G). Batch 2 selesai 2026-12-21 (`FP10R12W1T4`, `FP15R12W1T4`, `FP25R12W2T4P`, `FP50R12W2T7`) |
| | | `TT` (Thyristor Module) | **Ada (4)** | `TT120N16SOF`, `TT142N16KOF`, `TT285N16KOF`, `TT500N16KOF` | Tambah varian TT |
| | | `FS` (Sixpack IGBT) | **Ada (5)** | `FS150R17KE3FG-S1`, `FS225R12KE3`, `FS300R12KE3`, `FS450R12KE3-S1`, `FS30R06XE3` | Artikel pilar terbit |
| | | `DDB` (Diode Bridge) | **Ada (5)** | `DDB6U84N16RR`, `DDB6U104N16RR`, `DDB6U134N16RR`, `DDB6U145N16L`, `DDB6U205N16L` | Batch 1 selesai di-input (EconoBRIDGE™ + IsoPACK™); lanjut varian `DDB6U50N16W1R`, `DDB6U75N16W1R`, `DDB6U30N08VR` |
| 4 | **SanRex** | `PK` (Thyristor Module) | **Ada (1)** | `PK55FG120` | Input varian PK90, PK110, PK160 |
| | | `DF` (Diode Module) | **Ada (3)** | `DF50AA160`, `DF100AA160`, `DF150AA160` | Selesai di-input |
| | | `PWB` (Thyristor Bridge) | **Ada (1)** | `PWB130A40` | Selesai di-input |
| 5 | **Thyristor** | `KP` (Disc / Hockey Puk) | **Ada (5)** | `KP300-16`, `KP500-16`, `KP800-16`, `KP1000-16`, `KP1500-16` | Batch 1 selesai di-input (capsule/press-pack 300 A s.d. 1500 A, VRRM 1600 V). Lanjut kode tegangan tinggi (KP500A kelas 2500-6500 V) dan varian `KK` fast switching |
| 6 | **LEM** | `LF` (Current Transducer) | **Ada (7)** | `LF 205-S`, `LF 305-S`, `LF 505-S`, `LF 1005-S`, `LF 2005-S`, `LF 310-S`, `LF 510-S` | Batch 1 selesai di-input (200A - 2000A) |
| 7 | **Telemecanique** | `XS` (Inductive Sensor) | **Ada (10)** | `XS1N18PA349D`, `XS618B1MAL2`, `XS7C1A1PBM8`, `XS8E1A1PAL01M12`, dll. | Artikel pilar troubleshooting terbit (`troubleshooting-sensor-proximity-telemecanique-osisense-xs`) |
| 8 | **MTL** | `TP` (Field Transmitter SPD) | **Ada (1)** | `MTL TP48` | Batch 1 selesai di-input (field-mounted SPD 2/3/4 kawat, 20 kA) |
| | | `SD` (Signal & I/O SPD) | **Ada (4)** | `MTL SD07`, `MTL SD16`, `MTL SD32`, `MTL SD55` | Batch 1 selesai di-input (rail DIN, 7 mm, 20 kA). Lanjut varian `SD32X`, `SD55X`, `SD32T3`, `SDRTD` |
| 9 | **Starpower** | `GD` (IGBT Module) | **Ada (8)** | `GD100PIY120C6SN`, `GD300HFY120C6S`, `GD600HFY120C2S`, dll. | Optimasi konten substitusi ekonomis IGBT |
| 10 | **Fuji Electric** | `6MBP` (IPM Module) | **Ada (7)** | `6MBP15RH060`, `6MBP20RH060`, `6MBP30RH060`, `6MBP50RA060`, `6MBP75RA060`, `6MBP100RA060`, `6MBP20RH-060` | Batch 1 selesai di-input (seri RH 15/20/30 A paket P617 + seri RA 50/75/100 A paket P610/P611). **Artikel pilar `panduan-memilih-modul-igbt-fuji-electric-6mbp-rh-vs-ra` terbit (perbandingan RH vs RA, link ke 10 part Fuji).** Lanjut varian `6MBP50RTA060`, `6MBP50RTB060`, `7MBP50RA060`, `7MBP100RA060` |
| | | `6DI` / `2MBI` (IGBT Module) | **Ada (3)** | `6DI50A-050`, `6DI75A-050`, `2MBI150VA-060-50` | Optimasi konten |
| | | `A50L` (Spare IGBT Module) | **Ada (3)** | `A50L-0001-0175`, `A50L-0001-0175/M`, `A50L-0001-0338` | Selesai di-input |
| 11 | **Bussmann** | `170M` (High Speed Fuse) | **Ada (13)** | `170M6462`, `170M6148`, `170M4467`, `170M3813D`, `170M5015`, dll. | Artikel pilar Klaster 1 terbit. Brand `Bussmann` (6 part) sudah digabung ke `Eaton Bussmann` (total 37 part) |
| 12 | **Mitsubishi** | `CM` (Dual/Sixpack IGBT) | **Ada (8)** | `CM1000DX-24T`, `CM100DU-12F`, `CM300DY-24T`, `CM400DY-24NF`, `CM600DU-24NF`, dll. | Artikel pilar terbit |
| | | `PM` (IPM Intellimod) | **Ada (5)** | `PM100CG1B120`, `PM100RSA060`, `PM200CG1C065`, `PM75CG1B120` | Artikel pilar terbit |
| 13 | **Ferraz** | `PC` (Protistor Fuse) | **Ada (3)** | `PC33UD69V450TF`, `PC33UD69V500TF`, `PCMXP02-11AC` | Artikel pilar Klaster 1 terbit; input varian PC30, PC32 |

---

## 2A. Standar Taksonomi Kategori & Brand (WAJIB DIPATUHI)

Sejak **2026-11-11** kategori dan brand dikonsolidasi agar setiap halaman arsip `/ca/[slug]` dan `/ma/[slug]` cukup berbobot. **Saat menambah part baru, gunakan HANYA nama kanonik di bawah ini.** Jangan membuat nama varian baru (mis. "Diode Modul", "Cartridge Fuses", "Soft Starter" tanpa "s").

### Kategori kanonik (yang dipakai berulang)

| Kelompok | Nama kanonik | Cakupan |
| :--- | :--- | :--- |
| Semikonduktor daya | `IGBT Modules` | Modul IGBT, IPM, sixpack, chopper, brake, PIM |
| | `IGBT Transistors` | IGBT diskrit (TO-247/TO-220 dsb.) |
| | `Thyristor Modules` | Modul thyristor & thyristor/diode (SKKT, SKKH, SKKQ, MCC, MCD, MCMA, TT, PWB) |
| | `Thyristors` | Thyristor/SCR bentuk stud, disc, dan diskrit (SKN/SKR, SKT, T-series, QJ/QV, TZ) |
| | `Diodes` | Dioda modul maupun stud/disc/diskrit (MDD, DD, SKKD, SKKE, DSEI, DLA, VS-, SS14) |
| | `Bridge Rectifiers` | Penyearah jembatan (DDB6U, VVZ, DF, SKB, 160MT) |
| Proteksi | `Fuses` | Semua sekring: high speed, cartridge, blade, NH, Protistor, semiconductor |
| | `Fuse Holders` | Dudukan sekring, fuse base, microswitch |
| Sensor & instrumentasi | `Sensors` | Sensor umum, kapasitif, magnetostriktif, flow, getaran |
| | `Proximity Sensors` / `Photoelectric Sensors` / `Distance Sensors` | Tetap dipisah karena niat pencarian berbeda |
| | `Temperature Sensors` | Sensor suhu (LM34, MLX90614) |
| | `Pressure Sensors` / `Pressure Switches` | Sensor dan saklar tekanan |
| | `Transducers` | Transduser arus/tegangan (LEM LF, Carlo Gavazzi) |
| | `Surge Protection Devices` | SPD jalur sinyal & instrumen (MTL TP48, SD07/SD16/SD32/SD55) |
| Otomasi | `PLC`, `Drives`, `Soft Starters`, `Contactors`, `Limit Switches`, `Solid State Relays`, `Industrial Relays`, `Servo Motor`, `Servo Module` | — |

### Brand kanonik

- `Eaton Bussmann` (bukan `Bussmann`) — arsip `/ma/eaton-bussmann/`.
- `Semikron` (bukan `Semikron Danfoss`).
- `Epcos` (bukan `EPCOS`, `EPCOS TDK`).
- `Wago` (bukan `WAGO Corporation`).
- `Starpower` (bukan `STARPOWER`).
- `Ferraz Shawmut` (brand Protistor) dan `Mersen` (NH/gG) tetap dipisah karena lini produk berbeda.
- `Thyristor` — penanda generik untuk thyristor KP tipe kapsul/press-pack yang dijual tanpa pabrikan tunggal. Arsipnya `/ma/thyristor/`. Kata generik `thyristor` sengaja dimasukkan ke `skipList` autolink agar tidak menaut otomatis ke arsip brand ini di dalam artikel.

### Redirect URL lama

Konsolidasi ini mengubah slug arsip. Semua URL lama dialihkan **301** melalui `public/.htaccess` (ikut terpasang saat deploy). Jangan menghapus blok redirect tersebut tanpa menggantinya, karena URL itu sudah terindeks Google.

---

## 3. Alur Kerja Eksekusi Bertahap

### Tahap A: Melengkapi Part Number di Katalog (File `.md`)
Untuk setiap part number yang akan ditambahkan, buat file di `src/content/parts/<slug>.md` dengan format frontmatter:
```yaml
---
title: |-
  PART_NUMBER_EXACT
slug: |-
  slug-part-number
category: |-
  Kategori Kanonik (lihat bagian 2A: misal IGBT Modules / Fuses / Thyristor Modules / Diodes / Proximity Sensors / Transducers)
manufacturer: |-
  Nama Brand Kanonik (lihat bagian 2A: misal Semikron / IXYS / Infineon / LEM / MTL / Eaton Bussmann)
fifu_image_url: |-
  URL_GAMBAR (atau gunakan gambar placeholder jika belum ada)
pendahuluan: |-
  Deskripsi ringkas 1 paragraf tentang tipe komponen, voltase, arus, dan fungsi utamanya.
spesifikasi: |-
  <table>
  <thead><tr><th>Spesifikasi</th><th>Nilai</th></tr></thead>
  <tbody>
  <tr><td>Tegangan Nominal (VRRM/VCES)</td><td>... V</td></tr>
  <tr><td>Arus Nominal (ITAV/IC)</td><td>... A</td></tr>
  <tr><td>Tipe Paket / Case</td><td>...</td></tr>
  </tbody>
  </table>
penjelasan_spesifikasi: |-
  <p>Penjelasan keunggulan teknis, ketahanan panas, dan karakteristik switching/proteksi.</p>
aplikasi_dalam_industri: |-
  <p>Penerapan pada sistem industri (inverter, UPS, las industri, solar inverter, panel kontrol motor).</p>
penutup: |-
  <p>Ketersediaan dan layanan pemesanan melalui Alfa Elektrindo Batam dengan pengiriman ke seluruh Indonesia.</p>
published: true
---
```

### Tahap B: Penulisan Artikel Blog Pilar (Klaster Topik)
Gunakan skill `pakar-entity-seo` untuk riset semantik, lalu `penulis-ahli` untuk menulis artikel non-komoditas:
1. **Cluster 1**: *High Speed Fuse Inverter & Drive* (Bussmann 170M series & Ferraz Protistor PC series).
2. **Cluster 2**: *Panduan Seleksi & Fault Finding Modul Thyristor / Dioda Industri* (Semikron SKKT/SKKH/SKN/SKR vs IXYS MCC/MDD).
3. **Cluster 3**: *Strategi Penggantian & Pencegahan Kerusakan Modul IGBT Pabrik* (Infineon FF/FS series & Mitsubishi CM/PM series).
4. **Cluster 4**: *Transduser Arus & Proteksi Sinyal Instrumentasi* (LEM LF series & MTL Surge Protector TP/SD).

### Tahap C: Sinkronisasi & Verifikasi
Setelah menambah part atau artikel baru:
1. Jalankan `node scripts/gen-content-index.js` (untuk auto-generate indeks & terms autolink).
2. Jalankan `npm run build` untuk memverifikasi tidak ada error sintaks/schema.
3. Update log progres pada dokumen ini.

---

## 4. Log Progres Kerja

- **[2026-10-22]**: Dokumen perencanaan dibuat. Audit 548 part selesai dipetakan ke 13 brand target.
- **[2026-10-22]**: Batch 1 untuk brand **LEM (LF Series)** selesai di-input sebanyak 7 part number (`LF 205-S`, `LF 305-S`, `LF 505-S`, `LF 1005-S`, `LF 2005-S`, `LF 310-S`, `LF 510-S`). Brand LEM sekarang otomatis aktif di halaman `/ma/lem/` dan katalog terindeks.
- **[2026-10-22]**: Integrasi gambar lokal LEM LF series: 7 aset `.webp` di `public/img/` dihubungkan ke file part. File `src/pages/part/[slug].astro` dioptimasi untuk menghasilkan URL gambar absolut pada schema JSON-LD `Product`.
- **[2026-10-22]**: Batch 2 untuk brand **Semikron** selesai di-input sebanyak 15 part number baru:
  - Seri `SKKE` (Diode Module SEMIPACK 1–4): `SKKE 81/16`, `SKKE 162/16`, `SKKE 380/16`, `SKKE 600/16`
  - Seri `SKKT` (Dual Thyristor SEMIPACK 1–3): `SKKT 57/16 E`, `SKKT 106/16 E`, `SKKT 162/16 E`, `SKKT 250/16 E`
  - Seri `SKKH` (Thyristor/Diode SEMIPACK 2–3): `SKKH 162/16 E`, `SKKH 250/16 E`
  - Seri `SKKD` (Dual Diode SEMIPACK 1–2): `SKKD 100/16`, `SKKD 162/16`
  - Seri `SKKQ` (Thyristor SEMIPACK 5 Arus Besar): `SKKQ 430/14 E`, `SKKQ 560/14 E`
  - Seri `SKVC` (Varistor Module): `SKVC 20A-460`
  - Total part Semikron di katalog melonjak dari **17 part** menjadi **32 part**.
  - Integrasi gambar lokal Semikron: 15 aset gambar (`.webp` dan `.png`) di `public/img/` telah terhubung ke masing-masing part.
  - `CONTENT_INDEX.md` dan `autolink-terms.ts` disinkronkan, static build 860 halaman lulus verifikasi.
- **[2026-10-22]**: Produksi 2 artikel blog pilar teknis pendukung (via `pakar-entity-seo` dan `penulis-ahli`):
  1. `sensor-arus-closed-loop-lem-lf-series-proteksi-inverter` — Mengangkat teknologi transduser LEM LF Series (`LF 205-S` s.d. `LF 2005-S`), kompensasi fluks nol, dan proteksi modul IGBT inverter.
  2. `panduan-modul-semikron-semipack-skkt-skkh-skkd-skke` — Membedah arsitektur internal modul Semikron SEMIPACK (`SKKT`, `SKKH`, `SKKD`, `SKKE`, `SKKQ`) serta modul proteksi varistor `SKVC 20A-460`.
  - Indeks diperbarui (`CONTENT_INDEX.md` kini mencatat 67 artikel), autolink term disinkronkan, dan build sukses untuk total 862 halaman.
- **[2026-10-22]**: Pembaruan gambar lokal untuk part number thyristor disc Infineon `T880N14TOF` (`/part/t880n14tof/`) menggunakan aset `public/img/t880n14tof.png`. Schema JSON-LD `Product` otomatis merender URL gambar absolut.
- **[2026-10-23]**: Optimasi gambar brand **IXYS**:
  - Ditemukan seluruh part lama IXYS menggunakan URL Blogger yang mengalami HTTP 404.
  - Dihubungkan 17 gambar lokal `.webp` di `public/img/` ke file part IXYS terkait (`MCC`, `MCMA`, `MCO`, `MDD`, `MDNA`, `MEO`, `VGO`, `DSEI`, `DLA`, `IXFK`).
  - Pembuatan aset fallback `/public/placeholder-product.png` (icon sirkuit Alfa Elektrindo). Part `f0900vc450`, `ixgn400n60a3`, dan `ixxn110n65b4h1` diarahkan ke placeholder sembari menunggu foto spesifik. Halaman `/ma/ixys/` kini 100% bebas dari broken image.
- **[2026-10-23]**: Input 17 part number baru brand **IXYS** untuk 5 series kunci:
  - Seri `MCD` (Thyristor/Diode Modules): `MCD 26-16IO1B`, `MCD 44-16IO1B`, `MCD 95-16IO1B`, `MCD 162-16IO1B`, `MCD 312-16IO1`
  - Seri `MDD` (Dual Diode Modules): `MDD 95-16N1B`, `MDD 162-16N1B`, `MDD 312-16N1`
  - Seri `MCC` (Dual Thyristor Modules): `MCC 95-16IO1B`, `MCC 162-16IO1B`, `MCC 255-16IO1`
  - Seri `DSEI` (Fast Recovery Epitaxial Diode FRED): `DSEI2X31-06C`, `DSEI2X101-06A`, `DSEI2X101-12A`
  - Seri `VVZ` (Three-Phase Half-Controlled Bridge Rectifier): `VVZ 40-16IO1`, `VVZ 70-16IO7`, `VVZ 110-16IO7`
  - Total part IXYS di katalog meningkat dari **20 part** menjadi **37 part**.
  - `CONTENT_INDEX.md` dan `autolink-terms.ts` disinkronkan, build statis 879 halaman sukses.
- **[2026-10-23]**: Produksi artikel blog pilar teknis pendukung brand IXYS (via `pakar-entity-seo` dan `penulis-ahli`):
  - Judul: `panduan-modul-daya-ixys-mcc-mcd-mdd-penyearah-vvz` (*Panduan Modul Daya IXYS MCC MCD MDD dan Penyearah VVZ*).
  - Mengupas arsitektur Direct Copper Bonding (DCB), pembedaan fungsional seri `MCC`, `MCD`, `MDD`, dan penyearah terintegrasi 3 fasa `VVZ`, komplementer FRED `DSEI` untuk proteksi freewheeling IGBT, koordinasi sekring semikonduktor berkecepatan tinggi berbasis batas $I^2t$, serta panduan troubleshooting multimeter di lapangan.
  - Gambar cover di-generate ke `public/img/panduan-modul-daya-ixys-mcc-mcd-mdd-penyearah-vvz_poco.webp`.
  - Indeks artikel terbit diperbarui (`CONTENT_INDEX.md` mencatat 68 artikel), build statis sukses merender 880 halaman.
- **[2026-10-24]**: Produksi artikel blog pilar teknis Klaster 3 (Modul IGBT Inverter & Drive) untuk brand **Infineon** dan **Mitsubishi Electric** (via `pakar-entity-seo` dan `penulis-ahli`):
  - Judul: `penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian` (*Penyebab Modul IGBT Inverter Meledak dan Solusi Penggantian*).
  - Mengulas tuntas 5 akar penyebab peledakan modul IGBT di industri: lonjakan arus desaturasi hubung singkat, tegangan transien induktansi parasitik busbar ($L_{\sigma} \cdot di/dt$), fenomena shoot-through lengan fasa, kegagalan gate driver optocoupler & ketiadaan bias negatif off-state, serta keruntuhan termal degradasi pasta pendingin.
  - Memetakan karakteristik modul: Infineon dual half-bridge (`FF200R12KT4`, `FF300R12KT4`, `FF450R12KE4`), sixpack 3 fasa (`FS225R12KE3`, `FS300R12KE3`), serta modul Mitsubishi Electric (`CM300DY-24T`, `CM400DY-24NF`, `CM1000DX-24T`, dan Intelligent Power Module `PM75CG1B120`, `PM100CG1B120`, `PM200CG1C065`).
  - Menyajikan SOP lapangan: pelepasan muatan DC bus, pembersihan & batas ketebalan thermal paste 50–100 µm, uji pasif/aktif gate driver, megger test belitan motor > 5 MΩ, dan pengujian tegangan bertahap dengan beban pembatas seri.
  - Gambar cover disiapkan di `public/img/penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian_poco.webp`.
  - `CONTENT_INDEX.md` disinkronkan (kini mencatat 69 artikel), autolink model diregenerasi, dan build statis SSG 881 halaman lulus verifikasi tanpa error.
- **[2026-10-26]**: Produksi artikel blog pilar teknis Klaster 1 (High Speed Fuse Semikonduktor Inverter & Drive) untuk brand **Eaton Bussmann** dan **Ferraz Shawmut / Mersen** (via `pakar-entity-seo` dan `penulis-ahli`):
  - Judul: `panduan-fuse-high-speed-bussmann-170m-ferraz-shawmut` (*Panduan Fuse High Speed Bussmann 170M dan Ferraz Shawmut*).
  - Membedah urgensi proteksi sub-milidetik untuk semikonduktor daya dan mengapa pemutus mekanis MCB (10-30 ms) maupun sekring gG/NH lambat gagal melindungi silikon IGBT/SCR yang hanya memiliki batas tahan hubung singkat $t_{sc} \le 10\,\mu\text{s}$.
  - Menguraikan standar IEC 60269-4 kelas aR, struktur square body pita perak bertakik murni, pemadaman busur oleh pasir silika kuarsa endotermik menjadi kaca fulgurit, parameter integral Joule ($I^2t$ lebur vs $I^2t$ clearing total sekring $< I^2t$ semikonduktor), serta batasan tegangan busur puncak $U_L$.
  - Mengaitkan part number katalog riil: Bussmann 170M (`170M6462`, `170M6148`, `170M4467`, `170M3813D`, `170M5015`) dan Ferraz Shawmut Protistor (`PC33UD69V500TF`, `PC33UD69V450TF`, kontak microswitch `PCMXP02-11AC`).
  - Mengulas akar penyebab sekring putus berulang (kelelahan beban denyut siklik, hotspot baut kendor, harmonik DC link), SOP penggantian aman dengan kunci torsi, dan checklist verifikasi purchasing.
  - Gambar cover dihubungkan ke `public/img/panduan-fuse-high-speed-bussmann-170m-ferraz-shawmut_poco.webp`.
  - `CONTENT_INDEX.md` disinkronkan (kini mencatat 70 artikel), autolink model diregenerasi, dan build statis SSG 882 halaman lulus verifikasi tanpa error.
- **[2026-11-02]**: Produksi artikel blog pilar teknis brand **Telemecanique Sensors** (via `pakar-entity-seo` dan `penulis-ahli`):
  - Judul: `troubleshooting-sensor-proximity-telemecanique-osisense-xs` (*Troubleshooting Sensor Proximity Telemecanique OsiSense XS*).
  - Mengupas tuntas akar pemicu sinyal semu (false triggering) dan kegagalan deteksi sensor induktif industri: pelanggaran zona bebas logam (metal-free zone) bodi flush vs non-flush ($3 \times Sn$), aturan spasi antar sensor ($2 \times D$) pencegah interferensi frekuensi osilator (crosstalk), kontaminasi kerak gram besi dan coolant pada kubah aktif PBT/PPS, induksi tegangan transien $dV/dt$ dari kabel motor inverter (VFD), penanganan arus bocor off-state sensor 2-kawat (`XS618B1MAL2`) ke kartu masukan digital PLC berimpedansi tinggi via resistor bleeder paralel, serta formula kalkulasi jarak deteksi efektif ($Sr$) terhadap faktor reduksi material logam target ($Km$).
  - Memetakan seri katalog part nyata: `XS618B1MAL2`, `XS1N18PA349D`, format balok rectangular `XS7C1A1PBM8` dan `XS8E1A1PAL01M12`, serta sensor pemantau putaran poros `XSAV11801`.
  - `CONTENT_INDEX.md` disinkronkan (kini mencatat 74 artikel), autolink model diregenerasi, dan build statis 899 halaman sukses diverifikasi.
- **[2026-11-05]**: Produksi artikel blog pilar teknis Klaster 2 (Stud Diode Rectifier Industri) untuk brand **Semikron** (via `pakar-entity-seo` dan `penulis-ahli`):
  - Judul: `perbedaan-stud-diode-semikron-skn-dan-skr-pada-heatsink` (*Perbedaan Stud Diode Semikron SKN dan SKR pada Heatsink*).
  - Mengupas tuntas perbedaan polaritas stud diode bodi ulir tembaga: seri `SKN` (Normal Polarity: baut anoda, kabel fleksibel atas katoda) versus seri `SKR` (Reverse Polarity: baut katoda, kabel fleksibel atas anoda), serta risiko fatal hubung singkat fasa ke fasa jika tertukar pada pelat heatsink pendingin bersama.
  - Memetakan spesifikasi part number katalog riil: `SKN 100/16`, `SKN 240-16`, `SKN 71/12 UNF`, `SKR 100/16`, `SKR 26/16`, `SKR 71/16`, dan proteksi varistor surja tegangan `SKVC 20A-460`.
  - Menyajikan panduan uji multimeter digital lapangan (forward bias 0,4–0,7 V vs reverse open loop), batas toleransi torsi mekanis pengencangan kunci torsi M8 (4 Nm), M12 / UNF (12 Nm), M16 (30 Nm), bahaya keretakan wafer silikon akibat over-torque, bahaya thermal runaway akibat under-torque, aplikasi pasta termal 50 µm, dan koordinasi batas integral lebur $I^2t$ sekring semikonduktor.
  - Gambar cover dihubungkan ke `public/img/perbedaan-stud-diode-semikron-skn-dan-skr-pada-heatsink_poco.webp`.
  - `CONTENT_INDEX.md` disinkronkan (kini mencatat 75 artikel), autolink terms diregenerasi, dan build statis SSG diverifikasi.
- **[2026-11-09]**: Input 5 part number baru brand **Infineon** untuk series rectifier bridge 3 fasa `DDB6U`:
  - `DDB6U84N16RR` (1600 V / 85 A, EconoBRIDGE™ 2 terintegrasi Chopper IGBT 1200 V & sensor NTC)
  - `DDB6U104N16RR` (1600 V / 105 A, EconoBRIDGE™ 2 terintegrasi Chopper IGBT 1200 V & sensor NTC)
  - `DDB6U134N16RR` (1600 V / 134 A, EconoBRIDGE™ 2 terintegrasi Chopper IGBT 1200 V & sensor NTC)
  - `DDB6U145N16L` (1600 V / 145 A, IsoPACK™ screw terminals, lonjakan arus 1200 A)
  - `DDB6U205N16L` (1600 V / 205 A, AG-ISOPACK-1 screw terminals M5, lonjakan arus 1500 A)
  - Total part Infineon di katalog naik menjadi **62 part**. Kategori `Bridge Rectifiers` kini mencatat **14 part**.
  - `CONTENT_INDEX.md` disinkronkan, autolink terms diregenerasi, dan build statis SSG 905 halaman sukses diverifikasi tanpa error.
- **[2026-11-09]**: Produksi artikel blog pilar pendukung brand **Infineon** untuk Klaster 3 (Modul IGBT & Front-End Inverter) via `pakar-entity-seo` dan `penulis-ahli`:
  - Judul: `fungsi-brake-chopper-modul-rectifier-infineon-ddb6u` (*Fungsi Brake Chopper Modul Rectifier Infineon DDB6U*).
  - Menjelaskan arsitektur terpadu EconoBRIDGE: enam dioda penyearah 1600 V, IGBT brake chopper 1200 V dengan fast recovery diode, dan NTC thermistor 5 kΩ pada satu substrat keramik Al2O3 berisolasi 2,5 kV.
  - Mengupas mekanisme regenerasi motor induksi inersia tinggi yang memicu tegangan DC bus melonjak dari 540 V menembus 800 V, serta peran pensaklaran PWM chopper dalam membuang energi ke braking resistor eksternal.
  - Menyajikan tabel komparasi lima part katalog (`DDB6U84N16RR`, `DDB6U104N16RR`, `DDB6U134N16RR`, `DDB6U145N16L`, `DDB6U205N16L`) mencakup arus output DC, VRRM, tipe casing, keberadaan chopper, dan batas IFSM.
  - Memuat SOP uji multimeter mode dioda untuk enam junction penyearah (drop 0,400 hingga 0,550 V) dan jalur kolektor-emiter chopper, verifikasi NTC 5 kΩ pada 25 °C, aplikasi pasta termal 50 hingga 100 µm, serta batas torsi EconoBRIDGE 2 (3,0 hingga 4,0 Nm) dan IsoPACK M5 (4,0 hingga 5,0 Nm).
  - `CONTENT_INDEX.md` disinkronkan (kini mencatat 76 artikel), autolink terms diregenerasi, build statis SSG 906 halaman diverifikasi, dan seluruh tautan internal part serta arsip brand/kategori terverifikasi aktif di HTML hasil build.
- **[2026-11-11]**: Konsolidasi taksonomi kategori & brand (Tahap A pendukung SEO arsip) — memperkuat halaman `/ca/[slug]` dan `/ma/[slug]` yang sebelumnya terpecah menjadi arsip tipis:
  - **Kategori**: 88 menjadi 74. Penggabungan utama: `Diode Modul` + `Diode` + `Rectifiers` menjadi `Diodes` (44 part); `Fuse` + `Cartridge Fuses` + `Blade Fuse` + `Specialty Fuses` + `High Speed Fuse` + `Semiconductor Fuse` + `Fuse Link Protistor` menjadi `Fuses` (64 part); `SCR Modules` + `SCRs` menjadi `Thyristors`; `IGBT` + `Transistors Module` menjadi `IGBT Modules` (91 part); `Sensor` + `Sensor Modules` menjadi `Sensors`; `Sensor Suhu` menjadi `Temperature Sensors`; normalisasi bentuk jamak (`Solid State Relays`, `Pressure Switches`, `Soft Starters`, `Distance Sensors`, `Industrial Relays`, `Limit Switches`, `Fuse Holders`).
  - **Reklasifikasi 18 part modul thyristor** yang sebelumnya nyasar di kategori `Thyristors`/`SCR Modules` (SKKT 5, SKKH 4, SKKQ 2, TT 4, MCC501-16I02, MCMA 65P 1600TA, MDNA380P2200KC) ke `Thyristor Modules`, sehingga arsip modul thyristor kini **37 part** dan `Thyristors` (disc/stud/SCR) **19 part**.
  - **Brand**: 77 menjadi 72. `Bussmann` (6 part) digabung ke `Eaton Bussmann` (**37 part**, brand target Klaster 1 kini satu arsip utuh); `Semikron Danfoss` menjadi `Semikron` (38 part); `STARPOWER` menjadi `Starpower`; `EPCOS TDK` menjadi `Epcos`; `WAGO Corporation` menjadi `Wago`.
  - Dibuat `public/.htaccess` berisi **28 aturan redirect 301** untuk seluruh slug arsip lama yang berubah, agar tidak menghasilkan 404 dan peringkat tidak hilang. Blok ini ikut terunggah saat deploy cPanel (dotfile disertakan `os.walk`).
  - Standar taksonomi kanonik didokumentasikan di bagian **2A** dokumen ini agar batch part berikutnya tidak lagi membuat nama kategori varian baru.
  - `CONTENT_INDEX.md` (74 kategori, 72 brand, 76 artikel), `autolink-terms.ts`, dan `llms-full.txt` diregenerasi; build statis SSG 888 halaman sukses diverifikasi tanpa error.
- **[2026-11-11]**: Input 5 part number baru brand **MTL** (brand target #8, sebelumnya 0 part) dengan data dari datasheet resmi `EPS 901-100 Rev S` (TP48 series) dan `EPS 901-107 Rev V` (SD range):
  - `MTL TP48` (Surge Protection Devices) — SPD field-mounted 2/3/4 kawat, bodi stainless ANSI 316 IP66, Un 35 V DC, Uc 58 V, Imax 20 kA (8/20 us), Iimp 2,5 kA (10/350 us), Up < 76 V pada 1 kV/us, bandwidth 1 MHz, kapasitansi 100 pF, tanpa resistansi seri, ATEX Ex ia IIC T4/T5/T6 dan Ex d IIC.
  - `MTL SD32` (32 V DC / 22 V AC, Uc 36 V, Up < 45 V, residual 60 V, arus bocor 5 uA).
  - `MTL SD55` (55 V DC / 38 V AC, Uc 62 V, Up < 90 V, residual 100 V, arus bocor 5 uA).
  - `MTL SD16` (16 V DC / 11 V AC, Uc 17 V, Up < 25 V, residual 40 V) untuk RS232, termokopel, dan sinyal low-level.
  - `MTL SD07` (7 V DC / 5 V AC, Uc 7,7 V, Up < 12 V, residual 30 V, arus bocor 500 uA) untuk milivolt, RTD, dan tranduser tekanan 3 kawat.
  - Seluruh seri SD memakai data bersama: In 250 mA, resistansi seri 4,2 ohm per line, Imax 20 kA (8/20 us), isn 3 kA, Iimp 2,8 kA (10/350 us), respons < 1 ns, bandwidth 25 kHz, lebar modul 7,0 mm, tinggi 99 mm, rentang suhu -40 sampai +80 C, sertifikasi ATEX Ex ia IIC T4 Ga, IECEx, UL 497B, CSA, IEC 61643-21, serta fitur loop disconnect dan sekring 250 mA replaceable (SD-F25).
  - Kategori baru `Surge Protection Devices` ditambahkan ke standar taksonomi bagian 2A. Arsip `/ma/mtl/` kini aktif dengan 5 part, sementara gambar produk memakai `/placeholder-product.png` sampai foto asli tersedia.
  - `CONTENT_INDEX.md` disinkronkan (75 kategori, 73 brand, 76 artikel saat batch ini masuk) dan build statis SSG 895 halaman sukses diverifikasi.
- **[2026-11-11]**: Produksi artikel blog pilar Klaster 4 (Transduser Arus & Proteksi Sinyal Instrumentasi) untuk brand **MTL** via `pakar-entity-seo` dan `penulis-ahli`:
  - Judul: `surge-protector-mtl-loop-instrumen-4-20-ma` (*Surge Protector MTL dan Cara Memilihnya untuk Loop 4-20 mA*), panjang judul 58 karakter dan meta description 144 karakter.
  - Membedah dua pendekatan pemasangan MTL, yaitu field-mounted `MTL TP48` di port conduit transmitter versus modul rail DIN `SD07/SD16/SD32/SD55` berlebar 7 mm, serta alasan pemilihan ditentukan oleh lokasi risiko surja, bukan oleh harga satuan.
  - Menguraikan metode pemilihan rating tegangan berbasis tegangan kerja maksimum sistem (Uc 7,7 V sampai 62 V) agar pengkleman tidak terlambat, jebakan arus bocor 500 uA pada SD07 terhadap sumber milivolt berimpedansi tinggi, dan arti akhiran varian X, R, T3, serta SDRTD.
  - Menyajikan tiga kegagalan pemasangan yang berulang di lapangan: rail DIN tidak terhubung ke earth bar panel, sekring 250 mA putus tanpa terdeteksi, dan screen kabel dibumikan ganda sehingga memicu loop arus tanah.
  - Memuat dua tabel, yaitu tabel rating tegangan empat model SD dan tabel komparasi TP48 versus SD series, serta checklist tujuh butir sebelum memesan SPD.
  - `CONTENT_INDEX.md` disinkronkan (77 artikel), autolink terms diregenerasi (tautan internal ke `/ma/mtl/`, `/ca/surge-protection-devices/`, lima part MTL, dan artikel LEM LF terverifikasi aktif di HTML hasil build), build statis SSG 896 halaman sukses tanpa error.
- **[2026-11-11]**: Integrasi gambar produk lokal untuk seluruh part MTL dan cover artikel Klaster 4:
  - `public/img/mtl-tp48.webp` (8 KB), `mtl-sd32.webp` (55 KB), `mtl-sd55.webp` (10 KB), `mtl-sd16.webp` (11 KB), dan `mtl-sd07.webp` (31 KB) dihubungkan ke masing-masing file part. Tidak ada lagi part MTL yang memakai `/placeholder-product.png`.
  - Cover artikel `surge-protector-mtl-loop-instrumen-4-20-ma` dihubungkan ke `public/img/surge-protector-mtl-loop-instrumen-4-20-ma_poco.webp` (62 KB).
  - Schema JSON-LD `Product.image` dan `Article.image` otomatis merender URL absolut `https://alfa.elektrindo.co.id/img/...` sehingga lolos validasi Google Images dan AI Overviews. Thumbnail ikut tampil pada listing `/blog/`, homepage, `/ma/mtl/`, dan `/ca/surge-protection-devices/`.
- **[2026-11-11]**: Canonicalisasi domain pada `public/.htaccess` dan deploy produksi:
  - Ditambahkan aturan paksa HTTPS (`%{HTTPS} off` → 301) dan www ke non-www (`^www\.alfa\.elektrindo\.co\.id$` → 301) di atas blok redirect taksonomi. Directive `Options` sengaja tidak dipakai karena dapat memicu HTTP 500 pada shared hosting DomaiNesia.
  - Sebelum perubahan, domain melayani empat varian (`http`, `https`, `www`, non-www) dengan status 200 sehingga berpotensi duplikasi konten. Setelah perubahan, seluruh varian bermuara ke `https://alfa.elektrindo.co.id/`.
  - Deploy ke `/home/apitowpc/alfa.elektrindo.co.id` sukses (1.020 file, 20,9 MB, 896 halaman). Percobaan pertama gagal pada verifikasi upload zip dan berhasil pada percobaan kedua dengan `--skip-build`.
  - Verifikasi live: homepage, `/ma/mtl/`, `/ca/surge-protection-devices/`, lima halaman part MTL, artikel Klaster 4, `/ca/fuses/`, dan `sitemap.xml` seluruhnya 200. Sitemap memuat 885 URL termasuk 7 URL baru MTL. Redirect taksonomi lama tetap berjalan dari HTTP maupun HTTPS.
- **[2026-11-13]**: Input 5 part number baru brand **Fuji Electric** untuk lini IPM `6MBP` kelas 600 V, berdasarkan datasheet resmi Fuji Electric (R-IPM series) dan Application Manual `REH983a`:
  - `6MBP15RH060` (600 V / 15 A, paket P617, 50 gram) — seri RH generasi keempat, 6 in 1 IPM dengan proteksi overcurrent 21/27/33 A, tDOC 5,0 µs, Rth j-c 1,47 °C/W, alarm hanya di lengan bawah.
  - `6MBP30RH060` (600 V / 30 A, paket P617, 50 gram) — sama seperti di atas dengan proteksi overcurrent 44/54/64 A dan Rth j-c 1,47 °C/W.
  - `6MBP50RA060` (600 V / 50 A, paket P610, 440 gram) — seri RA dengan proteksi lengkap di kedua lengan, TcOH 110-125 °C, IOC 75 A minimum, fSW 1-20 kHz.
  - `6MBP75RA060` (600 V / 75 A, paket P610, 440 gram) — varian RA 75 A, IOC 113 A minimum, PC 320 W per elemen.
  - `6MBP100RA060` (600 V / 100 A, paket P611, 440 gram) — varian RA 100 A, IOC 150 A minimum, PC 400 W per elemen.
  - Semua part memakai kategori kanonik `IGBT Modules` dan brand kanonik `Fuji Electric`. Gambar produk sementara memakai `/placeholder-product.png` sampai foto asli tersedia.
  - Total part Fuji Electric di katalog naik dari **8 part** menjadi **13 part**; kategori `IGBT Modules` kini **96 part**.
  - `CONTENT_INDEX.md` disinkronkan (75 kategori, 73 brand, 77 artikel), autolink terms diregenerasi, `llms-full.txt` diperbarui, dan build statis SSG **901 halaman** sukses diverifikasi tanpa error (naik dari 896).
- **[2026-11-13]**: Integrasi gambar produk lokal untuk part **Fuji Electric**:
  - `public/img/a50l-0001-0338.webp` (label terbaca `2MBI300TA-060 / 300A 600V JAPAN`) dihubungkan ke `src/content/parts/a50l-0001-0338.md` (sebelumnya `/placeholder-product.png`).
  - Isi part `a50l-0001-0338` ditulis ulang berdasarkan datasheet resmi Fuji Electric **2MBI300TA-060** (Spesifikasi MS5F 5292): 2 in 1 package (IGBT + FWD), VCES 600 V, Ic 300 A kontinu / 600 A puls 1 ms, IF 300 A (duty 75 %) / 600 A puls, Pc 860 W per device, Tj 150 °C, Viso AC 2500 V 1 menit, torsi M5 2,5–3,5 Nm (rekomendasi 3,5 Nm), VGE(th) 6,2/6,7/7,7 V, VCE(sat) chip 1,85 V / terminal 2,1 V (maks 2,4 V), VF chip 1,8 V / terminal 2,1 V (maks 2,5 V), trr maks 0,3 µs, PAV 170 mJ, Rth(j-c) IGBT 0,145 °C/W dan FWD 0,32 °C/W, Rth(c-f) 0,025 °C/W, pengakuan UL E82988. Judul diubah menjadi `A50L-0001-0338 (2MBI300TA-060)` dan klaim lama yang tidak terbukti (dimensi 120x90x30 mm, berat 0,8 kg, efisiensi >95 %) dihapus.
  - Gambar part Fuji lain (`a50l-0001-0175-m-fuji`, `6mbp15rh060`, `6mbp30rh060`, `6mbp50ra060`, `6mbp75ra060`, `6mbp100ra060`) kini memakai path lokal `/img/<slug>.webp`. Part `a6di75a-050` dan `i2mbi150va-060-50` masih memakai placeholder.
  - `CONTENT_INDEX.md` diregenerasi dan build SSG sukses; `dist/part/a50l-0001-0338/index.html` terverifikasi merender gambar lokal dan JSON-LD `Product.image` absolut `https://alfa.elektrindo.co.id/img/a50l-0001-0338.webp`.
- **[2026-11-13]**: Perbaikan gambar & isi part **Fuji Electric `6DI75A-050`**:
  - `public/img/a6di75a-050.webp` (label terbaca `6DI75A-050 / 6x75A 500V JAPAN`, case M603) dihubungkan ke `src/content/parts/a6di75a-050.md` (sebelumnya `/placeholder-product.png`).
  - Isi part ditulis ulang berdasarkan datasheet resmi Fuji Electric (katalog B-170, seri 6DI, 3 IGBT + 3 FWD dalam satu case M603, insulated type): VCBO/VCEO 600 V, VCE(sus) 450 V, VEBO 7 V, IC 75 A DC / 150 A puls 1 ms, -IC 75 A, IB 45 A / 90 A puls, Pc 350 W per transistor, Tj +150 °C, Tstg −40…+125 °C, massa 450 g, Viso AC 2500 V 1 menit, torsi mounting 3,5 N·m dan terminal 1,7 N·m (rekomendasi 2,5–3,0 N·m M5 dan 1,4–1,6 N·m M4), ICES maks 10 mA, −VCE maks 1,5 V, hFE min 100, VCE(sat) maks 2,0 V, VEC(sat) maks 2,5 V, ton maks 1,5 µs, tr 120 µs / tf 30 µs, trr maks 0,6 µs, Rth(j-c) transistor 0,35 °C/W dan dioda 0,85 °C/W, Rth(c-f) tipikal 0,05 °C/W, UL E82988 (M).
  - Aplikasi mengikuti daftar pabrikan (AC Motor Controls, Air Conditioners) plus penerapan industri; klaim lama "frekuensi switching hingga 20 kHz", "pendingin terintegrasi", dan "gate drive isolated" yang tidak ada di datasheet resmi dihapus/diperbaiki menjadi "tipe terisolasi (insulated type)".
  - `CONTENT_INDEX.md` diregenerasi (74 kategori, 73 brand, 77 artikel) dan build SSG sukses **900 halaman**; `dist/part/a6di75a-050/index.html` terverifikasi merender gambar lokal dan JSON-LD `Product.image` absolut `https://alfa.elektrindo.co.id/img/a6di75a-050.webp`.
- **[2026-11-13]**: Perbaikan gambar & isi part **Fuji Electric `2MBI300U2B-060-50`** (slug URL tetap `i2mbi150va-060-50`):
  - `public/img/i2mbi150va-060-50.webp` dihubungkan ke `src/content/parts/i2mbi150va-060-50.md` (sebelumnya `/placeholder-product.png`).
  - **Koreksi identitas part**: penandaan label pada foto dibaca `2MBI300U2B-060-50 / 300A 600V`, bukan 2MBI150VA-060-50 seperti tertuang pada konten lama. Judul dan isi part disesuaikan ke **2MBI300U2B-060-50** (V series, 2 in 1 package IGBT + FWD, case M233).
  - Isi ditulis ulang berdasarkan spesifikasi resmi Fuji Electric **MS5F 5617**: VCES 600 V, VGES ±20 V, IC 300 A kontinu / Icp 600 A (1 ms), -IC 300 A / 600 A, Pc 1000 W per device, Tj 150 °C, Tstg −40…+125 °C, Viso AC 2500 V 1 menit, torsi mounting & terminal 3,5 N·m (rekomendasi 2,5–3,5 N·m M5), ICES maks 2,0 mA, IGES maks 400 nA, VGE(th) 6,2/6,7/7,7 V, VCE(sat) terminal tip 2,10 V (Tj 25 °C) / 2,35 V (Tj 125 °C), maks 2,45 V, chip tip 1,80 V / 2,05 V, Cies tip 23,0 nF, VF terminal tip 1,90 V maks 2,30 V, VF chip tip 1,60 V, trr maks 0,35 µs, Rlead tip 0,97 mΩ, Rth(j-c) IGBT 0,125 °C/W dan FWD 0,23 °C/W, Rth(c-f) tip 0,025 °C/W, dimensi 92±1 × 45±1 mm.
  - Klaim lama yang tidak terbukti (arus 150 A, disipasi 500 W, Rth 0,125 °C/W sebagai Rth total, "frekuensi switching hingga 20 kHz") dihapus atau diganti data resmi.
  - `CONTENT_INDEX.md` diregenerasi dan build SSG sukses **900 halaman**; `dist/part/i2mbi150va-060-50/index.html` terverifikasi merender gambar lokal dan JSON-LD `Product.image` absolut `https://alfa.elektrindo.co.id/img/i2mbi150va-060-50.webp`.
- **[2026-11-13]**: Perbaikan tautan internal footer agar konsisten dengan `trailingSlash: 'always'`:
  - `src/components/Footer.astro` (footer aktif, dipakai `src/layouts/Layout.astro`): tautan `/about-us`, `/contact-us`, `/privacy-policy`, `/terms` diubah menjadi `/about-us/`, `/contact-us/`, `/privacy-policy/`, `/terms/`. Tautan `/products/`, `/manufacturers/`, `/blog/` sudah benar.
  - `src/components/layout/Footer.astro` (footer lama, **tidak dipakai** di mana pun — dibersihkan agar konsisten bila dipakai lagi): `/about` → `/about-us/`, `/contact` → `/contact-us/`, serta `/privacy-policy/`, `/terms/`, `/cookie-policy/`, `/products/`, `/manufacturers/`, `/latest-products/`, `/blog/`, `/jual-komponen/`. Perbaikan `/about` dan `/contact` sekaligus menutup celah 404 karena halaman `/about` dan `/contact` memang tidak pernah ada di build.
  - Verifikasi: scan `dist/**/*.html` memastikan tidak ada lagi `href` internal tanpa trailing slash (sisa hanya `/favicon.png` dan `/favicon.ico` yang memang aset). Seluruh 10 target terverifikasi ada di `dist/`: `/about-us/`, `/contact-us/`, `/privacy-policy/`, `/terms/`, `/cookie-policy/`, `/products/`, `/manufacturers/`, `/latest-products/`, `/blog/`, `/jual-komponen/`. Build SSG sukses **900 halaman**; `sitemap.xml`, `canonical`, dan `og:url` sudah konsisten memakai trailing slash.

- **[2026-11-14]**: Audit ulang artikel Fuji Electric terhadap aturan skill `penulis-ahli`, perbaikan berikut dilakukan:
  - **Judul**: `long_title` diubah dari "Panduan Memilih Modul IGBT Fuji Electric 6MBP: Seri RH vs RA untuk Inverter Motor Industri" (90 karakter, ada titik dua) menjadi **"Panduan Memilih Modul IGBT Fuji Electric 6MBP RH dan RA"** (55 karakter, tanpa titik dua, sesuai rentang wajib 50-60 karakter). `title` disederhanakan menjadi "Panduan Modul IGBT Fuji 6MBP".
  - **Meta description**: ditambahkan field baru `meta_description` (159 karakter, rentang wajib 110-160). Field ini baru dipakai artikel ini; `src/content.config.ts` skema collection `blogs` sudah ditambah properti `meta_description` (opsional) dan `src/pages/blog/[slug].astro` sekarang memakai `post.meta_description || post.pendahuluan || post.long_title` untuk meta tag. Artikel lama tetap aman karena fall-through-nya `pendahuluan`.
  - **Struktur heading**: H2 dikurangi dari 10 menjadi 7 (rekomendasi skill 4-7). Section "Angka Proteksi yang Menentukan Perilaku Modul" turun menjadi H3 di bawah "Perbedaan Teknis Seri RH dan Seri RA", dan dua section pemasangan digabung menjadi satu H2 "Panduan Pemasangan Modul 6MBP pada Inverter" dengan dua H3 (RH dan RA). Section "Penutup" dihapus sebagai heading dan dijadikan paragraf penutup.
  - **Pemeriksaan humanizer**: tanpa em dash, en dash, ` -- `, emoji, kutip melengkung, dan tanpa pemakaian huruf tebal. Semua paragraf kini maksimal 4 kalimat. Keyword utama "6MBP" dan "Fuji Electric" muncul natural dalam 100 kata pertama.
  - Verifikasi ulang: `node scripts/gen-content-index.js` lalu `npm run build` sukses **901 halaman**; `<h1>`, `<title>`, dan meta description ter-render sesuai frontmatter baru.

- **[2026-11-14]**: Terbit artikel pilar pertama brand **Fuji Electric** (skill `pakar-entity-seo` untuk riset TAHAP 0-3, skill `penulis-ahli` untuk penulisan akhir):
  - Slug: `panduan-memilih-modul-igbt-fuji-electric-6mbp-rh-vs-ra`, file `src/content/blog/panduan-memilih-modul-igbt-fuji-electric-6mbp-rh-vs-ra.md` (sekitar 2.200 kata).
  - Judul: "Panduan Memilih Modul IGBT Fuji Electric 6MBP: Seri RH vs RA untuk Inverter Motor Industri".
  - Fokus keyword "6MBP" yang sebelumnya tidak memiliki halaman dedicated sama sekali. Struktur: pembuka kasus alarm overcurrent, definisi dan Advantages IPM, cara membaca kode 6MBP, tabel perbandingan RH vs RA, angka proteksi IOC/tDOC/tSC/TcOH, panduan pemasangan seri RH (P617, 50 g, M4 2,0 N·m) dan seri RA (P610/P611, 440 g, M5 2,5-3,0 N·m, fSW 1-20 kHz), tabel pemilihan 6MBP vs 2MBI vs 6DI, kesalahan umum lapangan, checklist pemesanan, dan CTA WhatsApp 0812-682-6672.
  - Semua angka spesifikasi diambil dari datasheet resmi Fuji Electric (`6MBP30RH060` dan `6MBP50RA060`), bukan estimasi.
  - Cover artikel: `public/img/panduan-memilih-modul-igbt-fuji-electric-6mbp-rh-vs-ra_poco.webp` (800x600). Generation AI via 9Router ditolak HTTP 403 (layanan gambar sedang disables), sehingga cover memakai foto produk Fuji Electric asli yang sudah ada di `public/img/6mbp15rh060.webp`.
  - Internal link: 10 part Fuji Electric ditautkan manual (`/part/6mbp15rh060/` s.d. `/part/6mbp100ra060/`, `/part/a50l-0001-0338/`, `/part/i2mbi150va-060-50/`, `/part/a6di75a-050/`, `/part/a50l-0001-0175-m-fuji/`), plus autolink otomatis ke `/ma/fuji-electric/` dan `/ca/igbt-modules/`.
  - Verifikasi: `node scripts/gen-content-index.js` (78 artikel) lalu `npm run build` sukses **901 halaman**; JSON-LD `Article.image` ter-render absolut (`https://alfa.elektrindo.co.id/img/...`), `datePublished` 2026-11-14, dan seluruh link part terverifikasi resolve ke halaman `dist/part/`.
  - `SUMBER-PENGETAHUAN.md` section 10.1 diperbarui dengan entri artikel Fuji Electric.

- **[2026-11-14]**: Penulisan ulang total halaman **About Us** (`/about-us/`) memakai skill `penulis-about-us`, sumber data `legalitas_cv_alfa_elektrindo.md`:
  - Halaman lama berada di dalam `src/pages/[slug].astro` sebagai blok data `about-us` (struktur generik lima section). Blok tersebut dihapus dan diganti file tersendiri `src/pages/about-us.astro` agar bisa punya layout, tabel, dan schema khusus.
  - **Pemetaan 10 fungsi E-E-A-T**: identitas badan usaha dan data legal (Fungsi 1), profil direktur dan pesero komanditer (Fungsi 2), bidang keahlian per klaster komponen (Fungsi 3), pengalaman operasional sejak 2018 (Fungsi 4), rekam jejak lewat angka katalog 611 part, 74 kategori, 73 brand (Fungsi 5), tujuan dan cara kerja layanan (Fungsi 6), standar pemetaan part dan transparansi harga (Fungsi 7), bukti legalitas-pypsi sebagai kapabilitas fisik (Fungsi 8), kebijakan redaksi konten (Fungsi 9), transparansi alamat, jam kerja, dan kanal kontak (Fungsi 10).
  - **Data legalitas yang ditambahkan** (dari Akta Pendirian Notaris Krisnanti Soesilowati, S.H., M.Kn. Kota Batam Nomor 1 tanggal 10 Februari 2018): Akta Pendirian, pengesahan Pengadilan Negeri Batam 120/2018/PN BTM tanggal 27 Februari 2018, NPWP 84.157.615.0-225.000, TDP 33.10.3.46.11617, SIUP Kecil 00334/DPMPTSP-BTM/PK/III/2018, SKDU 40/CSB/II/2018, modal awal Rp 260.000.000, pesero Richa Anggraini Putri (Direktur) dan Arni Sutarni, alamat terdaftar Perum. Puri Agung 4 Blok C No. 29 Kel. Mangsang Kec. Sungai Beduk, telepon resmi 0778-385407.
  - **Schema JSON-LD** `@graph` berisi `AboutPage` dan `LocalBusiness` dengan `foundingDate`, `founder` (Richa Anggraini Putri, Direktur), `employee` (Arni Sutarni, Pesero Komanditer), `openingHoursSpecification`, `sameAs` (YouTube dan Instagram), `knowsAbout`, dan `identifier` berupa NPWP, TDP, SIUP, serta akta pendirian.
  - Copy sudah mengikuti aturan humanizer skill: tanpa em dash, tanpa emoji, tanpa aksara non-Latin, tanpa superlatif kosong.
  - Verifikasi: `npm run build` sukses **901 halaman**; `<title>`, meta description, JSON-LD, dan seluruh section ter-render benar. Scan `dist/**/*.html` memastikan tidak ada link internal tanpa trailing slash.
  - `SUMBER-PENGETAHUAN.md` section 1 ditambah tabel "Data Legalitas Badan Usaha" agar artikel dan halaman lain bisa merujuk angka legal yang sama.
  - **Revisi lanjutan**: detail modal awal (Rp 260.000.000) dihapus dari halaman karena tidak relevan bagi pembeli. Diganti dengan section baru **"Perjalanan Kami"** (timeline 4 titik): sekitar Juli 2017 mulai dari blog Blogspot dengan custom domain `arjunaputrastore.com` tanpa emphasis pada branding dan legalitas, 10 Februari 2018 pendaftaran CV Alfa Elektrindo sementara website masih di domain lama, sekitar 20 September 2018 pendaftaran domain `elektrindo.co.id` dan pindah ke WordPress, sekitar September 2026 rebuild ke Astro dengan static site generation. Narasi ditulis jujur tanpa membesar-besarkan tahap awal.
  - `src/pages/sitemap.xml.js` ditambah 7 URL halaman statis (`/about-us/`, `/contact-us/`, `/privacy-policy/`, `/terms/`, `/cookie-policy/`, `/jual-komponen/`) yang sebelumnya tidak pernah masuk sitemap. Jumlah `<loc>` naik dari 890 menjadi 896.

- **[2026-11-14]**: Commit dan deploy produksi. Commit `4dd9142` ("feat: catalogue expansion Fuji Electric & MTL, artikel pilar 6MBP, rewrite About Us"), 257 file berubah. Deploy cPanel DomaiNesia sukses upload `_deploy_1794552884.zip` dan ekstraksi ke `/home/apitowpc/alfa.elektrindo.co.id`.
  - Verifikasi produksi: `/about-us/`, `/blog/panduan-memilih-modul-igbt-fuji-electric-6mbp-rh-vs-ra/`, `/part/6mbp30rh060/`, `/part/mtl-sd32/`, `/part/mtl-tp48/`, `/part/ddb6u84n16rr/`, `/part/a50l-0001-0338/`, `/ma/fuji-electric/`, `/ca/igbt-modules/`, `/contact-us/`, `/terms/`, dan `/sitemap.xml` semuanya HTTP 200.
  - Konten produksi terverifikasi: section "Perjalanan Kami" beserta ketiga domain historis tampil, modal awal tidak lagi muncul, JSON-LD `AboutPage` + `LocalBusiness` valid, artikel Fuji Electric memuat 10 link part plus autolink brand/kategori, `Article.image` absolut, dan seluruh gambar produk lokal merespons 200.
  - `sitemap.xml` produksi berisi 896 URL termasuk `/about-us/`.

- **[2026-11-14]**: Sinkronisasi `llms.txt` dan `llms-full.txt` dengan data katalog. Commit `d064e89`.
  - `scripts/gen-llms.js` dibuat baru: `public/llms.txt` dihitung otomatis dari sumber data (16.453 karakter, 611 part, 74 kategori, 73 brand, 78 artikel, 49 area). Isinya mencakup data badan usaha, sejarah singkat brand, statistik katalog, artikel pilar terbaru, dan cakupan area layanan.
  - `scripts/gen-llms-full.js` diperbaiki: parser frontmatter block scalar (`|-`) kini membaca nilai multi-baris utuh, dan seksi baru **"Daftar Part Tergressor per Brand"** (sic: "Terdaftar") dibangkitkan otomatis dari `src/content/parts`. Part baru Fuji Electric (6MBP seri RH/RA, 2MBI, 6DI, A50L), MTL (TP48, SD07-SD55), dan Infineon DDB6U otomatis masuk. Ukuran file naik dari 411 KB ke 600 KB.
  - `package.json` menambah script `gen:index`, `gen:llms`, `gen:llms-full`, `gen:all`.
  - Deploy produksi sukses (`_deploy_1794553222.zip`). Verifikasi: `llms.txt` 200 (16.453 b), `llms-full.txt` 200 (600.139 b), part baru terdeteksi, section "Data Badan Usaha" dan domain historis `arjunaputrastore.com` terbaca.

- **[2026-11-17]**: Input 5 part number pertama brand **Thyristor** (brand target #5, sebelumnya 0 part) untuk seri `KP` phase control thyristor tipe kapsul/press-pack:
  - `KP300-16` (300 A / 1600 V, IFSM 3,8 kA, I²t 72,2 kA²s, RTH 0,055 °C/W, klem 5,3-10 kN, outline F3/E2/E4).
  - `KP500-16` (500 A / 1600 V, IFSM 6,4 kA, I²t 204,8 kA²s, RTH 0,035 °C/W, klem 15-20 kN, outline F4/E4).
  - `KP800-16` (800 A / 1600 V, IFSM 10 kA, I²t 500 kA²s, RTH 0,032 °C/W, klem 15-20 kN, outline F5/E6).
  - `KP1000-16` (1000 A / 1600 V, IFSM 13 kA, I²t 845 kA²s, RTH 0,022 °C/W, klem 21-30 kN, outline F6/E7).
  - `KP1500-16` (1500 A / 1600 V, IFSM 20 kA, I²t 2000 kA²s, RTH 0,017 °C/W, klem 27-34 kN, outline E8/E9).
  - Semua angka diambil dari tabel "Chinese Type Phase Control Thyristors (Capsule Version)" pada **LJ-MD Catalog 2025** (diodethyristor.com), bukan estimasi. Kode tegangan 16 setara VRRM 1600 V sesuai aturan `code x 100 = VRRM`; I²t dihitung dengan `0,005 x IFSM²` pada 50 Hz. Fitur bersama: proses difusi penuh, gerbang pusat, pendinginan dua sisi, Tjm 125 °C, IGT 35-300 mA, VGT 0,8-3,0 V, dan dV/dt minimal 500-800 V/µs.
  - Kategori kanonik `Thyristors` bertambah dari 19 menjadi **24 part**, brand baru `Thyristor` aktif di `/ma/thyristor/` dengan 5 produk. Total katalog naik dari 611 menjadi **616 part**.
  - Gambar produk memakai `/placeholder-product.png` sampai foto kapsul KP asli tersedia.
  - Kata generik `thyristor` ditambahkan ke `skipList` di `scripts/gen-autolink-terms.js` supaya autolink tidak mengubah setiap kata "Thyristor" di artikel menjadi tautan ke arsip brand. Tautan kategori `Thyristors` tetap berfungsi.
  - `CONTENT_INDEX.md` disinkronkan (74 kategori, 74 brand, 78 artikel), `autolink-terms.ts` dan `llms.txt` diregenerasi (616 part), build statis SSG **907 halaman** sukses diverifikasi. Kelima URL part, `/ma/thyristor/`, `/ca/thyristors/`, dan sitemap (902 URL) terverifikasi ada di `dist/`.
  - Catatan lanjutan: varian kode tegangan tinggi (2500-6500 V) dan seri `KK` fast switching belum di-input. Artikel pilar pendukung untuk KP belum ditulis.

- **[2026-11-17]**: Integrasi gambar lokal untuk kelima part KP Thyristor dan terbit artikel pilar pendukungnya.
  - `public/img/kp300-16.webp`, `kp500-16.webp`, `kp800-16.webp`, `kp1000-16.webp`, dan `kp1500-16.webp` dihubungkan ke masing-masing file part. Tidak ada lagi part KP yang memakai `/placeholder-product.png`. Label tiap foto diperiksa terhadap part number: `KP300A-16` cocok, `KP800A1600` cocok, `KP500A1600V` cocok, sementara `kp1500-16` memakai foto berlabel `KP1500A1800` sehingga keterangan kode tegangan pada bodi kapsul ditambahkan di bagian penjelasan spesifikasi.
  - Koreksi tabel `KP500-16`: outline diubah dari `F4, E4` menjadi `F5` mengikuti kode `F5*1*` yang tercetak pada kapsul di foto, dan ditambah paragraf dimensi F5 (diameter luar 66 mm, tinggi 17 mm) agar pembeli mencocokkan klem sebelum memesan.
  - Artikel pilar terbit: `cara-membaca-kode-thyristor-kp-dan-memilih-kapsul` (*Cara Membaca Kode Thyristor KP dan Memilih Kapsul yang Tepat*), 1.539 kata, judul 60 karakter, meta description 157 karakter, 7 H2, seluruh paragraf maksimal 4 kalimat, tanpa em dash dan tanpa huruf tebal. Membahas arti kode KP (angka arus pada heatsink 55 °C dan kode tegangan ×100), penentuan kelas arus dari daya buang nyata, tabel kecocokan outline F3/F4/F5/F6 dengan tekanan klem, pemaralelan thyristor, dan koordinasi sekring aR memakai batas I²t 72,2 hingga 2000 kA²s. Menautkan kelima part KP plus `/ca/thyristors/` dan `/ca/thyristor-capsules/` tidak dipakai karena kategorinya `Thyristors`.
  - Cover artikel memakai foto produk `public/img/kp1000-16.webp` karena pembuatan gambar AI tidak tersedia di sesi ini.
  - Perbaikan template `src/pages/blog/[slug].astro`: variabel `randomProducts` sebelumnya dihitung dan dioper ke props tetapi tidak pernah dirender, sehingga tidak ada satu pun artikel yang menaut ke halaman part. Ditambahkan blok **"Produk yang Tersedia"** berisi 6 kartu produk acak tepat di atas blok artikel terkait. Verifikasi: 79 dari 79 artikel kini memuat blok tersebut, menambah jalur internal link dari blog ke katalog part.
  - `CONTENT_INDEX.md` disinkronkan (74 kategori, 74 brand, 79 artikel), autolink terms `thyristor` tetap di-skip, build statis SSG **908 halaman** sukses diverifikasi. Artikel masuk sitemap, listing `/blog/`, dan seluruh tautan part serta arsip terverifikasi resolve di HTML hasil build.
  - Catatan: kategori `Thyristors` pada bagian 2A sudah mencakup thyristor stud, disc, dan diskrit, sehingga part KP tidak memerlukan kategori baru.

- **[2026-11-17]**: **Perubahan arah strategis — IGBT diprioritaskan.** Ditambahkan bagian 0 di atas dokumen: seluruh kapasitas kerja dialihkan ke penjualan IGBT terlebih dahulu (pembersihan 42 gambar placeholder `IGBT Modules`, input part FP/SKM/SKiiP/Fuji/Starpower, artikel pilar Starpower & Infineon FP). Item non-IGBT (SKKT/SKKH, SanRex PK, KP tegangan tinggi, MTL SD varian) ditunda.
  - Audit cepat: 42 part `IGBT Modules` masih memakai `/placeholder-product.png`, terbesar Infineon (29 part FF/FP/FS/FZ), Semikron BSM (6), Starpower GD (2), IXYS (2), Mitsubishi CM (1), P830A3203 (1). Daftar lengkap ada di bagian 0A.

- **[2026-11-18]**: Eksekusi prioritas IGBT (0B dan 0C). Batch part Fuji Electric 4 part number baru:
  - `6MBP50RTA060` (600 V / 50 A, R-IPM3 6 in 1 tanpa brake, PC 144 W, VCE(sat) 2,2/2,7 V, IOC 75 A, tDOC 5 µs, Rth(j-c) 0,87 °C/W, fSW 1-20 kHz, massa ±450 g).
  - `6MBP50RTB060` (600 V / 50 A, IPM-R3 6 in 1 paket P610, PC 144 W, VCE(sat) terminal maks 2,5 V / chip 2,0 V, VF terminal maks 2,6 V / chip 1,6 V, ton 1,2 µs / toff 3,6 µs / trr 0,3 µs, PAV 30 mJ, Rth(j-c) IGBT 0,87 / FWD 1,263 °C/W, imunitas noise 2,0 kV rectangular dan 5,0 kV surge, massa 450 g).
  - `7MBP50RA060` (600 V / 50 A, R-IPM 7 in 1 paket P610 dengan brake 30 A + FRD, PC 198 W inverter / 120 W brake, IOC inverter 75 A / brake 45 A, TcOH 110-125 °C, tDOC 10 µs / tSC 12 µs, Rth(j-c) IGBT 0,63 / FWD 1,33 / brake 1,04 °C/W, massa 440 g).
  - `7MBP100RA060` (600 V / 100 A, R-IPM 7 in 1 paket P611 dengan brake 50 A, PC 400 W inverter / 198 W brake, IOC inverter 150 A / brake 75 A, Rth(j-c) IGBT 0,31 / FWD 0,70 / brake 0,63 °C/W, Rth(c-f) 0,05 °C/W, massa 440 g).
  - Sumber data: datasheet resmi `7MBP50RA060` dan `7MBP100RA060` (Fuji IGBT-IPM R series) serta `6MBP50RTB060` (IPM-R3 series), ditambah Application Manual `REH983a` untuk struktur seri RT/RTB (R-IPM3) dan konfigurasi paket P610/P611. Semua part kategori `IGBT Modules`, brand `Fuji Electric`, gambar sementara `/placeholder-product.png`.
  - Total part Fuji Electric naik dari 13 menjadi **17 part**.
- **[2026-11-18]**: Terbit artikel pilar pertama brand **Starpower** (Prioritas 0C): `modul-igbt-starpower-gd-series-pengganti-ekonomis` (*Modul IGBT Starpower GD Series sebagai Pengganti Ekonomis*), judul 58 karakter, meta description 157 karakter.
  - Membahas posisi Starpower GD series sebagai alternatif pengganti modul Infineon/Mitsubishi, prinsip pencocokan tegangan (wajib kelas sama), arus (kelas sama atau satu tingkat di atas), dan topologi (dual ke dual, sixpack ke sixpack, PIM ke PIM).
  - Tabel kecocokan 6 part katalog riil: `GD35PIY120C5SN`, `GD50HCU120C8S`, `GD75FFY120C5S`, `GD100PIY120C6SN`, `GD300HFY120C6S`, `GD600HFY120C2S`, dengan pembanding `FF300R12KT4` dan `CM300DY-24T`.
  - Batasan penggantian (posisi terminal, muatan gerbang, desat protection), prosedur penggantian aman (discharge DC bus, pasta termal 50-100 µm, kunci torsi M5 2,5-4 Nm, uji beban bertahap), dan checklist 7 butir pemesanan.
  - Sesuai aturan humanizer: tanpa em dash, tanpa huruf tebal, paragraf maksimal 4 kalimat, 7 H2.
  - Cover artikel memakai `public/img/penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian_poco.webp` (foto produk Starpower spesifik belum tersedia).
- **[2026-11-18]**: Verifikasi Tahap C: `node scripts/gen-content-index.js` (80 artikel) lalu `npm run build` sukses **913 halaman** (naik dari 908), sitemap **908 URL**. JSON-LD `Product` ter-render pada keempat part baru, meta description dan `<title>` artikel Starpower sesuai frontmatter.
- **[2026-11-18]**: Integrasi gambar produk lokal batch prioritas IGBT:
  - Part Fuji Electric baru (`6mbp50rta060`, `6mbp50rtb060`, `7mbp50ra060`, `7mbp100ra060`) dihubungkan ke `public/img/<slug>.webp` sesuai nama file gambar yang diunggah. Tidak ada lagi placeholder pada batch Fuji ini.
  - Part Starpower `GD300HFL120C2ST` dan `GD50HFU120C1S` dihubungkan ke `public/img/starpower-gd300hfl120c2st.webp` dan `gd50hfu120c1s.webp`. Label bodi `GD300HFL120C6S` pada foto GD300 berbeda akhiran dari part number pemesanan, sehingga ditambah paragraf keterangan label di `penjelasan_spesifikasi`. Placeholder IGBT tersisa turun dari 42 menjadi 40 part.
  - Cover artikel Starpower diduplikasi ke `public/img/modul-igbt-starpower-gd-series-pengganti-ekonomis_poco.webp` agar nama file konsisten dengan slug artikel.
  - JSON-LD `Product.image` dan `Article.image` terverifikasi merender URL absolut `https://alfa.elektrindo.co.id/img/...` di hasil build.
- **[2026-11-18]**: Commit `a74864c` dan deploy produksi cPanel DomaiNesia sukses (upload `_deploy_1794986512.zip`, ekstraksi ke `/home/apitowpc/alfa.elektrindo.co.id`, verifikasi index.html OK).
  - Verifikasi live semuanya HTTP 200: keempat part Fuji baru, kedua part Starpower, artikel pilar Starpower, serta gambar `6mbp50rta060.webp` dan `starpower-gd300hfl120c2st.webp`.
- **[2026-11-20]**: Eksekusi Prioritas 0B batch 1 — input 9 part number baru kategori `IGBT Modules` (Semikron SKM/SKiiP dan Infineon FP), seluruh angka dari datasheet resmi:
  - Semikron SKM (4 part, half bridge SEMITRANS 3):
    - `SKM200GB12T4` (1200 V, IC 200 A @ Tc 80 °C, ICRM 600 A, IGBT4 fast trench + CAL4, Tj sampai 175 °C, tpsc 10 µs, Visol AC 2500 V, 106 x 62 x 31 mm).
    - `SKM150GB12T4` (1200 V, IC maks 232 A @ 25 °C, ICnom 150 A, ICRM 450 A, IGBT4 + CAL4).
    - `SKM400GB123D` (1200 V, IC 400 A @ 25 °C / 330 A @ 80 °C, ICRM 600 A, Pc 2500 W, trench gate, Tj sampai 150 °C).
    - `SKM400GB126D` (1200 V, IC 470 A @ 25 °C / ICnom 300 A @ 80 °C, trench gate, UL E63532, 106,4 x 61,4 x 30,5 mm).
  - Semikron SKiiP MiniSKiiP (2 part, sixpack spring contact):
    - `SKiiP 13AC12T4V1` (1200 V, IC 41 A / ICnom 25 A, ICRM 75 A, MiniSKiiP II 1, 42 x 40 x 16 mm, VCE(sat) 1,85 V, inverter ±14 kVA / motor ±7,5 kW, UL E63532).
    - `SKiiP 23AC12T4V1` (1200 V, IC 41 A / ICnom 25 A, MiniSKiiP II 2, 59 x 52 x 16 mm, chip dan arus identik dengan 13AC namun housing beda sehingga tidak saling substitusi).
  - Infineon FP (3 part, PIM EasyPIM/EconoPIM):
    - `FP15R12W2T4` (1200 V / 15 A, EasyPIM 2B 48 x 56,7 mm, IGBT4 T4 + Emitter Controlled 4, Ptot 145 W, Cies 890 pF, PIM rectifier + brake chopper + inverter 3 fasa + NTC).
    - `FP25R12W2T4` — **ditulis ulang total** berbasis datasheet FP25R12W2T4 (Infineon): koreksi judul dari "Fp25r12w2t4" menjadi "FP25R12W2T4", arus dari 39 A menjadi IC nom 25 A, paket dari "EasyPACK 2B" menjadi EasyPIM 2B, format spesifikasi diubah ke tabel HTML standar, klaim tanpa sumber dihapus.
    - `FP50R12KT4G` (1200 V / 50 A @ 25 °C, ICM 100 A, VCE(sat) 1,85 V @ 25 °C / 2,15 V @ 125 °C, VGE(th) 5,2-6,4 V, EconoPIM 3, IGBT4 + EC4, NTC, RGint 0,05 ohm).
  - Sumber data: datasheet resmi Semikron (SKM200GB12T4/SKM150GB12T4/SKM400GB123D/SKM400GB126D, SKiiP 13AC12T4V1/SKiiP 23AC12T4V1) dan Infineon (FP50R12KT4G DS rev 1.10, FP15R12W2T4, FP25R12W2T4). Semua part gambar sementara `/placeholder-product.png` (masuk hitungan 0A).
  - Kategori `IGBT Modules` naik dari 101 menjadi **109 part**; brand Semikron 38 menjadi **44 part**; Infineon 61 menjadi **64 part**. Total katalog naik dari 620 menjadi **628 part**.
  - Verifikasi Tahap C: `node scripts/gen-content-index.js` lalu `npm run build` sukses; ke-9 halaman `dist/part/<slug>/index.html` terverifikasi ada. Placeholder IGBT kini **47 part** (39 part lama + 8 part baru; FP25R12W2T4 sudah lama memakai placeholder sehingga tidak menambah hitungan).
  - Catatan lanjutan: gambar produk batch ini perlu difoto dan dicek labelnya (Prioritas 0A), dan artikel pilar Infineon FP (0C) tinggal eksekusi karena bahan dari 9 part baru ini sudah siap.
- **[2026-11-20]**: Terbit artikel pilar dedicated pertama untuk **Infineon FP series** (Prioritas 0C), via skill `pakar-entity-seo` (riset keyword/entity/outline) dan `penulis-ahli` (penulisan akhir):  - Slug: `panduan-memilih-modul-pim-infineon-fp-series`, file `src/content/blog/panduan-memilih-modul-pim-infineon-fp-series.md` (±1.700 kata).
  - Judul: "Panduan Kode Modul PIM Infineon FP Series untuk Drive Motor" (60 karakter), meta description 152 karakter.
  - Sudut pandang non-komoditas: modul FP paling sering salah beli karena housing tidak dicocokkan, bukan salah arus. Isi: anatomi PIM (penyearah B6 + brake chopper + sixpack inverter + NTC), pembacaan kode FP50R12KT4G dengan tabel, komparasi housing EasyPIM 2B (48,0 x 56,7 mm, pin solder/ScrewClamp) vs EconoPIM 2 (45,0 x 107,0 mm) vs EconoPIM 3 (62,0 x 122,0 mm, sekrup), tabel 11 part FP katalog dengan link ke semua halaman part, tiga jebakan pemesanan (KT4 vs KT4G beda housing, _B11 hanya beda pin, trip overvoltage sering karena braking resistor putus), acuan arus modul terhadap daya motor 400 V, prosedur penggantian 5 langkah, checklist 7 butir, CTA WhatsApp 0812-682-6672.
  - Internal link: 11 part FP series (`fp10r12yt3` s.d. `fp75r12kt4-b15`) plus autolink `/ma/infineon/`, `/ca/igbt-modules/`, dan artikel `penyebab-modul-igbt-inverter-meledak-dan-solusi-penggantian`.
  - Cover memakai duplikat `public/img/panduan-memilih-modul-pim-infineon-fp-series_poco.webp` (dari cover artikel IGBT meledak) agar nama file konsisten dengan slug; pembuatan gambar AI sedang tidak tersedia.
  - Sesuai aturan humanizer: tanpa em dash/en dash, tanpa huruf tebal, tanpa titik dua di heading, paragraf maksimal 4 kalimat, H2 utama 7 buah plus satu H3.
  - Verifikasi: `node scripts/gen-content-index.js` (81 artikel) lalu `npm run build` sukses; sitemap 917 URL, `<title>` dan meta description ter-render, JSON-LD `Article.image` absolut, dan seluruh 11 link part + arsip brand/kategori terverifikasi resolve di HTML hasil build. `SUMBER-PENGETAHUAN.md` section 10.1 diperbarui.

- **[2026-11-20]**: **Perbaikan 404 massal dari Google Search Console** (122 URL, mayoritas warisan era WordPress):
  - `public/.htaccess` ditambah ~100 aturan redirect 301: sisa WordPress (`/feed/`, `/wp-*`, `/wp-json/` → halaman induk), halaman statis lama (`/terms-and-conditions/` → `/terms/`, `/jual/` → `/jual-komponen/`), pagination WP (`/ma/x/page/2/` → `/ma/x/`), taksonomi lama (`/ca/sensor-suhu-non-kontak/` → `/ca/temperature-sensors/`), 40 artikel blog lama → padanan slug Astro, dan 37 part lama → slug polos atau arsip brand terdekat.
  - Semua target redirect divalidasi script agar tidak ada redirect ke 404 baru.
  - `public/robots.txt`: disallow `/wp-*`, `/feed/`, dan `?nocache=`.
  - Terbit halaman 404 kustom `src/pages/404.astro` (tautan cepat Home/Katalog/Brands + CTA WhatsApp) dan `ErrorDocument 404 /404.html` di `.htaccess`; verifikasi live tetap HTTP 404 asli.
  - Enam part lama belum di-input beserta daftar lengkapnya dikatalogkan di bagian **0E** di atas untuk dikerjakan bertahap.

- **[2026-12-17]**: **Pensiun collection `jual` dan penulisan ulang lima artikel komoditas menjadi artikel blog non-komoditas.**
  - Lima artikel `src/content/jual/*.md` dihapus beserta seluruh rutenya: `src/content/jual/`, schema `jual` di `src/content.config.ts`, `getCollection('jual')` dan field `jual` di `src/lib/data.ts`, `src/pages/jual/[slug].astro`, `src/pages/jual-komponen.astro`, serta entri `/jual-komponen/` di `src/pages/sitemap.xml.js`. `src/lib/export-to-md.js` juga tidak lagi mengekspor tab `jual`.
  - Alasan: halaman jual memuat tabel harga rupiah (melanggar larangan klaim harga absolut) dan judul bergaya "Murah / Terbaik", sehingga tidak lolos standar E-E-A-T dan non-komoditas.
  - Lima artikel blog pengganti (terbit `draft: false` dengan tanggal berurutan 21 s.d. 25 November 2026 sesuai perintah pemilik, `fifu_image_url` menunjuk `/img/<slug>.webp`, `img_prompt` bahasa Inggris satu paragraf dengan subjek "Indonesian technician/engineer"):
    - `photo-sensor-autonics-salah-pasang-diffuse-retroreflective` (judul 56 karakter, meta 144, 7 H2).
    - `sensor-balluff-namur-dan-micropulse-sering-salah-order` (59 karakter, meta 143, 7 H2).
    - `membaca-kode-sensor-proximity-telemecanique-xs` (51 karakter, meta 149, 7 H2).
    - `power-supply-hengfu-keluaran-26-volt-bukan-24-volt` (54 karakter, meta 142, 6 H2).
    - `igbt-mitsubishi-dy-dan-du-tidak-saling-menggantikan` (51 karakter, meta 156, 7 H2).
  - Seluruh artikel memakai part katalog nyata sebagai acuan (BEN5M-MDT, BR100-DDT-P, BRQM400-DDTA, BRQM400-DDTA-C, BRQM100-DDTA-P, BES 516-300-S318-S4-N, M18MI-PSC50B-S04G, BTL5-E17-M1750-P-S32, BTL7-A501-M0300-P-S32, BAM013J BTL-P-1012-4R, XS1N18PA349D, XS4P12AB110, XS618B1MAL2, XS7C1A1PBM8, XS8E1A1PAL01M12, XS9C4A2A1P20, HF150W-SDR-26A, HF150W-SDR-26C, CM100DU-12F, CM100DY-24T, CM300DY-24T, CM400DY-24NF, CM600E3U-12NF, CM1000DX-24T) dan tidak memuat satu pun angka harga.
  - Redirect 301 di `public/.htaccess`: `^jual-komponen/?$` dan `^jual/?$` ke `/blog/`, ditambah lima `^jual/<slug-lama>/?$` ke `/blog/<slug-baru>/` masing-masing. Baris lama `^jual/?$` ke `/jual-komponen/` dihapus.
  - Tautan mati dibersihkan: item `Jual Komponen` di mobile menu `src/layouts/Layout.astro` dan `src/components/layout/Footer.astro` (diganti tautan Industrial Blog), baris Jual Komponen di `public/llms.txt` dan `scripts/gen-llms.js` (diganti Industrial Blog), serta dokumentasi `AGENTS.md` (collection jual, rute, schema frontmatter, footbar resources).
  - Lima prompt gambar dicatat ke `_workflow/inbox-gambar/ANTREAN.md` via `gambar.py prompt --rasio 4:3`.
  - Verifikasi: `npm run build` sukses **936 halaman** setelah kelima artikel berubah status menjadi terbit, `dist/` tidak lagi memiliki direktori `jual`, `python3 _workflow/cek_tautan.py --id 1` bersih. `CONTENT_INDEX.md` disinkronkan, `SUMBER-PENGETAHUAN.md` bagian 10.1 diperbarui.
  - Catatan terbuka: kelima gambar `public/img/<slug>.webp` belum ada sehingga `status.py --gambar` melaporkan 5 referensi hilang sampai Fase B menghasilkan gambarnya. Halaman `/blog/` menampilkan `placeholder-blog.png`, sedangkan `terbit.py` tidak lagi relevan untuk artikel ini karena sudah `draft: false`.

- **[2026-12-21]**: Eksekusi lanjutan Prioritas 0B — input **11 part number baru** kategori `IGBT Modules` (Infineon FP, Semikron SKM, dan SKiiP/MiniSKiiP), seluruh angka dari datasheet resmi masing-masing pabrikan:
  - **Infineon FP** (4 part, PIM EasyPIM):
    - `FP10R12W1T4` (1200 V, ICnom 10 A, IC 20 A @ Tc 25 °C, ICRM 20 A, Ptot 105 W, VCE(sat) 1,85 V @ 25 °C / 2,15 V @ 125 °C / 2,25 V @ 150 °C, VF 1,75 V, Cies 0,60 nF, tpsc 10 µs, Visol 2,5 kV, EasyPIM 1B, berat 24 g, NTC 5 kΩ, UL E83335).
    - `FP15R12W1T4` (1200 V, ICnom 15 A, IC 28 A @ Tc 25 °C, ICRM 30 A, Ptot 130 W, VCE(sat) 1,85 V maks 2,25 V, VF 2,00 V maks 2,65 V, Cies 0,89 nF, tpsc 10 µs / 55 A, Visol 2,5 kV, berat 24 g, NTC 5 kΩ/B25-100 3433 K, UL E83335).
    - `FP25R12W2T4P` (1200 V, ICnom 25 A @ TH 90 °C, ICRM 50 A, VCE(sat) 1,85 V / 2,15 V / 2,25 V, VF 1,75 V, Cies 1,45 nF, tpsc 10 µs / 90 A, dioda rectifier VRRM 1600 V/IFSM 450 A, RthJH 1,19 K/W dengan TIM pra-terpasang, EasyPIM 2B, berat 39 g).
    - `FP50R12W2T7` (1200 V, ICnom 50 A, ICRM 100 A, TRENCHSTOP IGBT7 + Emitter Controlled 7, VCE(sat) 1,50 V @ 25 °C / 1,64 V @ 125 °C / 1,72 V @ 175 °C data awal, VF 1,72 V @ 25 °C, Cies 11,1 nF, ISC 190 A, brake chopper ICDC 35 A / ICRM 70 A, RthJH 0,91 K/W, EasyPIM 2B, berat 39 g, Visol 2,5 kV AC, NTC 5 kΩ).
  - **Semikron SKM** (4 part):
    - `SKM100GB12T4` (1200 V, IC 160 A @ Tc 25 °C / 123 A @ Tc 80 °C, ICnom 100 A, ICRM 300 A, VCE(sat) 1,80 V maks 2,05 V @ 25 °C / 2,20 V maks 2,40 V @ 150 °C, VF 2,20 V maks 2,52 V, Cies 6,15 nF, RGint 7,5 Ω, tpsc 10 µs, Rthjc 0,27 K/W IGBT / 0,48 K/W dioda, SEMITRANS 2, Visol 4000 V, berat 160 g, UL E63532).
    - `SKM300GB12T4` (1200 V, IC 422 A @ Tc 25 °C / 324 A @ Tc 80 °C, ICnom 300 A, ICRM 900 A, VCE(sat) 1,85 V maks 2,10 V @ 25 °C / 2,25 V maks 2,45 V @ 150 °C, VF 2,17 V maks 2,49 V, Cies 17,6 nF, RGint 2,5 Ω, tpsc 10 µs, Rthjc 0,11 K/W IGBT / 0,17 K/W dioda, SEMITRANS 3, Visol 4000 V, berat 325 g).
    - `SKM75GB063D` (600 V, Superfast NPT-IGBT + dioda CAL, IC 100 A @ Tc 25 °C / 75 A @ Tc 75 °C, ICM 200/150 A, Ptot 350 W, VCE(sat) 2,1 V tipikal pada 75 A / 25 °C, Cies 4,2 nF, IFSM 440 A/I²t 970 A²s, Rthjc 0,35 °C/W IGBT / 1,0 °C/W dioda, Rthch 0,05 °C/W, clearance 10 mm/creepage 20 mm, SEMITRANS 2, Visol 2500 V).
    - `SKM200GB063D` (600 V, Superfast NPT-IGBT + dioda CAL, IC 260 A @ Tc 25 °C / 200 A @ Tc 70 °C, ICM 450/400 A, Ptot 875 W, VCE(sat) 2,1 V tipikal pada 200 A / 25 °C, Cies 11,2 nF, IFSM 1400 A/I²t 9800 A²s, Rthjc 0,14 °C/W IGBT / 0,3 °C/W dioda, Rthch 0,038 °C/W, clearance 13 mm/creepage 20 mm, SEMITRANS 3, Visol 2500 V).
  - **Semikron SKiiP / MiniSKiiP** (3 part, sixpack 1200 V Trench 4 IGBT + CAL diode, spring contact, NTC 1000 Ω @ 25 °C, UL E63532):
    - `SKiiP 12AC12T4V1` (ICnom 15 A, ICRM 45 A, IC 18 A @ Ts 25/70 °C pasta 0,8 W/(m·K) atau 31/26 A pasta 2,5, VCE(sat) 1,85 V @ 25 °C / 2,25 V @ 150 °C, VF 2,38 V, Cies 0,90 nF, tpsc 10 µs, Rth(j-s) 1,3/1,1 K/W, inverter hingga 12 kVA / motor 5,5 kW, MiniSKiiP 1, berat 30 g).
    - `SKiiP 24AC12T4V1` (ICnom 35 A, ICRM 105 A, IC 52/43 A pasta 0,8 atau 59/48 A pasta 2,5, VCE(sat) 1,85 V @ 25 °C / 2,25 V @ 150 °C, VF 2,30 V, Cies 1,95 nF, tpsc 10 µs, Rth(j-s) 0,85/0,69 K/W, inverter hingga 22 kVA / motor 11 kW, MiniSKiiP 2, berat 55 g).
    - `SKiiP 25AC12T4V1` (ICnom 50 A, ICRM 150 A, IC 69/56 A pasta 0,8 atau 78/64 A pasta 2,5, VCE(sat) 1,85 V @ 25 °C / 2,20 V @ 150 °C, VF 2,22 V, Cies 2,77 nF, RGint 4,0 Ω, tpsc 10 µs, Rth(j-s) 0,71/0,56 K/W, inverter hingga 26 kVA / motor 15 kW, MiniSKiiP 2, berat 55 g).
  - Semua part memakai `category: IGBT Modules`, `manufacturer: Infineon` / `Semikron`, slug = nama file, gambar sementara `/placeholder-product.png`, `published: true`.
  - Kategori `IGBT Modules` naik dari 107 menjadi **118 part**; brand Infineon 63 menjadi **67 part**; Semikron 44 menjadi **51 part**; total katalog 616 menjadi **627 part**. Placeholder IGBT naik dari 40 menjadi **51 part**; total placeholder seluruh kategori 115 menjadi **126 part**.
