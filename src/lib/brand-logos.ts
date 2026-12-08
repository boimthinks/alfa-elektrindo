/**
 * Peta nama manufacturer (nilai `manufacturer` di src/content/parts/*.md)
 * ke berkas logo di `public/img/brands/`.
 *
 * Logo berasal dari dua sumber: katalog Elektrindo (public/media/brands) dan
 * situs resmi/press kit masing-masing produsen. Nama brand di Alfa sering lebih
 * ringkas daripada nama berkas, jadi pemetaannya ditulis eksplisit di sini.
 *
 * Brand yang belum punya berkas logo tidak dicantumkan dan otomatis memakai
 * monogram inisial pada tampilan.
 */
const LOGO_DIR = '/img/brands';

const LOGO_FILES: Record<string, string> = {
  'ABB': 'abb.png',
  'Allen Bradley': 'allen-bradley.png',
  'Autonics': 'autonics.png',
  'BEI Sensors': 'bei-sensors.webp',
  'Balluff': 'balluff.png',
  'Banner Engineering': 'banner-engineering.png',
  'Baumer': 'baumer.png',
  'Bosch': 'bosch.webp',
  'Carlo Gavazzi': 'carlo-gavazzi.webp',
  'Coherent': 'coherent.png',
  'Danoterm': 'danoterm.png',
  'Eaton': 'eaton.png',
  // Bussmann dan Cutler-Hammer adalah merek di bawah Eaton; katalog sumber
  // hanya menyediakan satu berkas logo korporat Eaton.
  'Eaton Bussmann': 'eaton.png',
  'Eaton Cutler Hammer': 'eaton.png',
  'Epcos': 'epcos.png',
  'Fairchild': 'fairchild.png',
  'Fanuc': 'fanuc.png',
  'Fuji Electric': 'fuji-electric.png',
  'HellermannTyton': 'hellermanntyton.png',
  'Hengfu': 'hengfu.png',
  'Honeywell': 'honeywell.png',
  'IDEC': 'idec.png',
  'IXYS': 'ixys.png',
  'Infineon': 'infineon.png',
  'Kokonoe': 'kokonoe.png',
  'Koyo': 'koyo.png',
  'LEM': 'lem.png',
  'Littelfuse': 'littelfuse.webp',
  'MOOG': 'moog.png',
  'Melexis': 'melexis.png',
  'Mersen': 'mersen.png',
  'Microchip Technology': 'microchip-technology.png',
  'Micron': 'micron.png',
  'Miller Electric': 'miller-electric.png',
  'Minarik Drives': 'minarik-drives.webp',
  'Mitsubishi Electric': 'mitsubishi-electric.png',
  'NMB Technologies': 'nmb-technologies.png',
  'Omron': 'omron.png',
  'Panasonic': 'panasonic.png',
  'Pepperl Fuchs': 'pepperl-fuchs.png',
  'Phoenix Contact': 'phoenix-contact.png',
  'Pilz': 'pilz.png',
  'Poweralia': 'poweralia.png',
  'Powerex': 'powerex.png',
  'Rechner Sensors': 'rechner-sensors.png',
  'SMC Corporation': 'smc-corporation.png',
  'STMicroelectronics': 'stmicroelectronics.png',
  'SanRex': 'sanrex.png',
  'Sanyo': 'sanyo.png',
  'Schneider Electric': 'schneider-electric.png',
  'Semikron': 'semikron.png',
  'Sensirion': 'sensirion.png',
  'Sharp Microelectronics': 'sharp-microelectronics.png',
  'Sick': 'sick.png',
  'Siemens': 'siemens.png',
  'Starpower': 'starpower.png',
  'Stork Tronic': 'stork-tronic.png',
  'TDK Lambda': 'tdk-lambda.png',
  'Telemecanique': 'telemecanique.png',
  'Texas Instruments': 'texas-instruments.png',
  'Turck': 'turck.png',
  'VINCOTECH': 'vincotech.png',
  'Vishay': 'vishay.png',
  'Wago': 'wago.png',
  'Weidmuller': 'weidmuller.webp',
};

export function getBrandLogo(name: string): string | null {
  const file = LOGO_FILES[name];
  return file ? `${LOGO_DIR}/${file}` : null;
}

export function brandInitials(name: string): string {
  const words = (name || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
