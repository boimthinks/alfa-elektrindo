// Istilah pasar untuk halaman arsip kategori dan produsen.
//
// Google dan mesin AI (AI Overview, ChatGPT, Perplexity) menerima pertanyaan
// dengan kosakata pembeli, bukan selalu nama kategori kanonik di katalog.
// Pembeli mencari "SCR module", "diode module", "IPM", atau "rectifier module",
// sedangkan taksonomi project memakai "Thyristor Modules", "Diodes",
// "IGBT Modules", dan "Bridge Rectifiers".
//
// Berkas ini memetakan slug arsip ke istilah pasar yang dicari. Dipakai untuk:
//   1. meta description yang unik per halaman (bukan satu template generik),
//   2. blok "Dikenal juga sebagai" di badan halaman,
//   3. sinonim di JSON-LD (`alternateName` pada CollectionPage).
//
// Tambah entri baru hanya bila istilahnya benar-benar dipakai pembeli. Jangan
// menumpuk sinonim yang tidak dicari, itu jadi keyword stuffing.

export interface IstilahPasar {
  /** Meta description unik, 110 sampai 160 karakter, tanpa em dash. */
  deskripsi: string;
  /** Istilah lain yang dipakai pembeli untuk komponen yang sama. */
  alias: string[];
}

export const ISTILAH_KATEGORI: Record<string, IstilahPasar> = {
  'igbt-modules': {
    deskripsi:
      'Modul IGBT, IPM, PIM, dan six-pack dari Infineon, Semikron, Fuji Electric, dan Mitsubishi. Cek stok dan minta penawaran via WhatsApp.',
    alias: [
      'IGBT module',
      'intelligent power module (IPM)',
      'PIM',
      'six-pack module',
      'modul IGBT',
    ],
  },
  'thyristor-modules': {
    deskripsi:
      'Modul thyristor dan SCR: SKKT, SKKH, MCC, MCD, TT, SKT. Distributor di Batam untuk soft starter, penyearah, dan kontrol fasa.',
    alias: [
      'SCR module',
      'silicon controlled rectifier',
      'thyristor module',
      'modul thyristor',
      'phase control module',
    ],
  },
  diodes: {
    deskripsi:
      'Diode module, dioda fast recovery, stud diode SKN SKR, dan dioda diskrit. Stok lengkap untuk rectifier dan inverter industri.',
    alias: [
      'diode module',
      'fast recovery diode',
      'stud diode',
      'dioda modul',
      'freewheeling diode',
    ],
  },
  'bridge-rectifiers': {
    deskripsi:
      'Bridge rectifier satu dan tiga fasa: DDB6U, VVZ, SKB, DF, 160MT. Penyearah jembatan untuk inverter, UPS, dan las industri.',
    alias: [
      'bridge rectifier',
      'rectifier module',
      'penyearah jembatan',
      'three phase rectifier',
      'modul penyearah',
    ],
  },
  thyristors: {
    deskripsi:
      'Thyristor diskrit dan stud mount untuk kontrol fasa, regulator, dan rangkaian saklar. Cek tipe dan minta penawaran via WhatsApp.',
    alias: ['SCR', 'silicon controlled rectifier', 'thyristor stud mount'],
  },
};

export const ISTILAH_BRAND: Record<string, IstilahPasar> = {
  'international-rectifier': {
    deskripsi:
      'International Rectifier (IR) modul dioda dan thyristor seri IRKD, IRKE, IRKT. Sejak 2015 bagian dari Infineon, stok lama masih dicari pasar.',
    alias: ['IR', 'IR module', 'International Rectifier diode'],
  },
  infineon: {
    deskripsi:
      'Modul IGBT, thyristor, dan dioda Infineon: FF, FS, FP, FZ, DDB6U, TT, dan eupec warisan lama. Distributor Batam untuk kebutuhan pabrik.',
    alias: ['eupec', 'Infineon IGBT', 'Infineon thyristor'],
  },
  semikron: {
    deskripsi:
      'Modul Semikron: SKM, SKK, SKD, SKB, SKiiP, dan MiniSKiiP. Sejak 2022 bagian dari Semikron Danfoss, stok lama tetap tersedia.',
    alias: ['Semikron Danfoss', 'Danfoss module', 'SKiiP'],
  },
  'mitsubishi-electric': {
    deskripsi:
      'Modul Mitsubishi Electric: CM, QM, PM Intellimod, dan IPM untuk inverter serta servo. Cek tipe pengganti dan minta penawaran via WhatsApp.',
    alias: ['Mitsubishi IGBT', 'Intellimod', 'PM module'],
  },
  toshiba: {
    deskripsi:
      'Toshiba IGBT module, IPM, dan transistor daya seri 2SK, 2SJ, GT60N321, serta 50JR22 yang masih dicari pasar industri Indonesia.',
    alias: ['Toshiba IGBT', 'Toshiba transistor'],
  },
  'hitachi-power-semiconductor': {
    deskripsi:
      'Modul IGBT Hitachi Power Semiconductor untuk traksi, kereta, dan drive industri berat. Cek tipe setara dan minta penawaran via WhatsApp.',
    alias: ['Hitachi IGBT', 'Hitachi module'],
  },
  'micro-commercial-components': {
    deskripsi:
      'Micro Commercial Components (MCC): bridge SMD, dioda penyearah, dan zener untuk panel industri. Cek tipe dan minta penawaran via WhatsApp.',
    alias: ['MCC diode', 'MCC bridge rectifier'],
  },
  onsemi: {
    deskripsi:
      'ON Semiconductor (onsemi): dioda daya, MOSFET, dan rectifier untuk panel industri. Cek tipe setara dan minta penawaran via WhatsApp.',
    alias: ['onsemi', 'ON Semiconductor diode'],
  },
  'ween-semiconductors': {
    deskripsi:
      'WeEn Semiconductors: thyristor dan triac warisan Philips serta NXP untuk kontrol fasa dan regulator daya. Cek tipe dan minta penawaran.',
    alias: ['WeEn thyristor', 'NXP thyristor'],
  },
};

/** Ambil istilah pasar untuk satu halaman arsip. */
export function istilahArsip(
  slug: string,
  jenis: 'category' | 'manufacturer',
): IstilahPasar | undefined {
  const peta = jenis === 'category' ? ISTILAH_KATEGORI : ISTILAH_BRAND;
  return peta[slug];
}
