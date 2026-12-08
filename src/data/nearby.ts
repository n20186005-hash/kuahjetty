import catalog from './nearby.tsv?raw';
import { localeMeta, type Locale } from './content';

type Translation = [string, string, string];
const sources: Record<string, string> = {
  g: 'https://www.langkawigeopark.com.my/wp-content/uploads/2025/01/langkawi-map-brochure.pdf#page=2',
  k: 'https://www.experiencekedah.my/assets/TOURISM%20KEDAH%20%28BM-Eng%29_Handy%20Booklet_FULL-582025.pdf#page=8',
  c: 'https://langkawicity.com.my/',
  m: 'https://ebrochures.malaysia.travel/en/langkawi/16-thing-to-do-sights-to-see/',
  b: 'https://ebrochures.malaysia.travel/en/islands-and-beaches/langkawi-kedah/',
  i: 'https://langkawi.travel/things-to-do',
};

const visitorInfo: Record<string, { url: string; operator?: string; operatorLabel?: Translation; hours?: Translation; fee?: Translation; entry?: string }> = {
  'dataran-lang': {
    url: 'https://www.parlimen.gov.my/ipms/eps/2025-07-23/ST.82.2025%20-%20ST82.2025.pdf#page=46',
    operator: 'Lembaga Pembangunan Langkawi (LADA)',
    operatorLabel: ['Pemilik aset awam', 'Public asset owner', '公共設施持有機構'],
    entry: 'Dataran Helang, Kuah',
  },
  'taman-lagenda': {
    url: 'https://www.lada.gov.my/wp-content/uploads/2023/06/ST.67.2023-LP2020-PARLIMEN.pdf#page=198',
    operator: 'Lembaga Pembangunan Langkawi (LADA)',
    operatorLabel: ['Agensi yang menyenaraikan taman dalam rekod aset', 'Agency listing the park in its asset register', '將公園列入資產名冊的機構'],
  },
  'masjid-al-hana': {
    url: 'https://masjid.islam.gov.my/index.php/maklumatDetailMS/1/0207014',
    entry: 'Mukim Kuah, 07000',
  },
  'maha-tower': {
    url: 'https://www.mahatower.com.my/admissions-ticketing',
    operator: 'PFCE Integrated Project and Plant Sdn Bhd',
    entry: 'Persiaran Mahawangsa, Kuah',
    hours: ['Dek tinjau: Selasa–Ahad, 12.00 tengah hari–8.00 malam.', 'Observation deck: Tuesday–Sunday, noon–8 pm.', '觀景台：星期二至星期日 12:00–20:00。'],
    fee: ['Dewasa biasa: RM39 (MyKad), RM78 (tanpa MyKad).', 'Standard adult admission: RM39 with MyKad or RM78 without.', '成人一般票：持 MyKad 為 RM39，未持 MyKad 為 RM78。'],
  },
  'splash-out': {
    url: 'https://splashoutlangkawi.com/index.php?lang=en&p=plan',
    hours: ['11.00 pagi–6.00 petang. Tutup Rabu kecuali cuti umum dan cuti sekolah.', '11 am–6 pm. Closed Wednesdays except public and school holidays.', '11:00–18:00，星期三休園，公共假日及學校假期除外。'],
    fee: ['Tiket berbayar; kanak-kanak bawah 4 tahun masuk percuma.', 'Paid admission. Children under four enter free.', '須購票，未滿 4 歲兒童免費。'],
  },
  skycab: {
    url: 'https://panoramalangkawi.com/how-to-buy/',
    operator: 'Panorama Langkawi',
    entry: 'Oriental Village, Burau Bay',
    fee: ['Pilih pakej SkyCab dan semak sama ada akses SkyBridge disertakan.', 'Choose a SkyCab package and check if it includes SkyBridge admission.', '選購纜車套票時，確認是否包含天空之橋門票。'],
  },
  'kilim-geoforest-park': {
    url: sources.k,
    entry: 'Jeti Pelancongan Sungai Kilim, Mukim Air Hangat',
    fee: ['Tambang bot mengikut pakej. Sahkan jumlah dan hentian sebelum menempah.', 'Boat fares depend on the package. Confirm the total and stops before booking.', '船費依套裝而異，預訂前確認總價與停靠點。'],
  },
  'dream-forest': {
    url: 'https://dreamforest.com.my/en/rates-schedule/',
    operator: 'Enfiniti Interactive Xperiences Sdn. Bhd.',
    entry: 'Lubuk Semilang, off Jalan Padang Gaong',
    hours: ['7.00 malam–12.00 tengah malam. Kemasukan terakhir 11.30 malam. Tutup Rabu kecuali cuti umum dan sekolah.', '7 pm–midnight, last admission 11:30 pm. Closed Wednesdays except public and school holidays.', '19:00 至午夜，最後入場 23:30。星期三休園，公共假日和學校假期除外。'],
    fee: ['Tiket dewasa di kaunter: RM68 (warganegara), RM98 (antarabangsa).', 'Adult walk-in: RM68 for Malaysians or RM98 for international visitors.', '成人現場票：馬來西亞公民 RM68，國際旅客 RM98。'],
  },
  'galeria-perdana': {
    url: sources.k,
    entry: 'Kampung Kilim, Mukim Ayer Hangat',
    hours: ['9.00 pagi–5.00 petang setiap hari, menurut panduan pelancongan Kedah.', 'Daily 9 am–5 pm, according to Kedah’s tourism guide.', '吉打州旅遊指南列為每日 09:00–17:00。'],
    fee: ['Panduan Kedah menyenaraikan RM10 untuk dewasa dan RM4 untuk kanak-kanak.', 'Kedah’s guide lists RM10 for adults and RM4 for children.', '吉打州旅遊指南列成人 RM10、兒童 RM4。'],
  },
  'kubang-badak': { url: sources.k, entry: 'Kampung Kelubi' },
  'mardi-agro-park': { url: sources.g, operator: 'MARDI' },
};

const ratings: Record<string, { stars: number; count: string; url: string }> = {
  'dataran-lang': { stars: 4.4, count: '18,360', url: 'https://dotryvisit.com/langkawi/p/dataran-lang-langkawi-k3lm' },
  'masjid-al-hana': { stars: 4.7, count: '1,709', url: 'https://dotryvisit.com/langkawi/p/masjid-al-hana-1ysu' },
};

export function languageIndex(locale: Locale) {
  return locale === 'ms' ? 0 : locale === 'en' ? 1 : 2;
}

export function nearbyPath(locale: Locale, slug?: string) {
  return localeMeta[locale].path + (locale === 'ms' ? 'sekitar/' : 'nearby/') + (slug ? slug + '/' : '');
}

export const places = catalog.trim().split(/\r?\n/).map((row) => {
  const [slug, ms, en, zh, area, source, photo, introMs, introEn, introZh, tipMs, tipEn, tipZh, noteMs, noteEn, noteZh] = row.split('|');
  const info = visitorInfo[slug];
  const name: Translation = [ms, en, zh];
  const intro: Translation = [introMs, introEn, introZh];
  const note: Translation = [noteMs, noteEn, noteZh];
  const tip: Translation = [tipMs, tipEn, tipZh];
  const mapNames: Record<string, string> = {
    'maha-tower': 'MAHA Tower, Persiaran Mahawangsa, Kuah',
    'kilim-geoforest-park': 'Jeti Pelancongan Sungai Kilim, Mukim Air Hangat',
    skycab: 'Langkawi SkyCab, Oriental Village',
    'dayang-bunting': 'Tasik Dayang Bunting, Pulau Dayang Bunting',
  };
  const query = mapNames[slug] ?? `${ms}, ${area}`;
  return {
    slug, name, intro, tip, note, area, source: sources[source], info, rating: ratings[slug],
    photoCredit: ['maha-tower', 'kilim-geoforest-park', 'kubang-badak', 'skycab', 'oriental-village', 'dayang-bunting', 'dream-forest', 'pantai-cenang', 'mardi-agro-park', 'galeria-perdana'].includes(slug)
      ? { name: 'Experience Kedah', url: sources.k }
      : photo && !['dataran-lang', 'taman-lagenda', 'masjid-al-hana'].includes(slug)
        ? { name: 'Langkawi UNESCO Global Geopark', url: sources.g } : undefined,
    image: photo ? `/images/${photo}.webp` : undefined,
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query + ', Langkawi, Kedah'),
  };
});

export type NearbyPlace = (typeof places)[number];
