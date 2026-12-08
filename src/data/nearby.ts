import { addedPhotoCredits, sourcedRatings } from './nearby-evidence';
import { boatSources, jetties } from './corridor';
import catalog from './nearby.tsv?raw';
import { localeMeta, type Locale } from './content';

type Translation = [string, string, string];
const sources: Record<string, string> = {
  a: boatSources.kilim,
  r: boatSources.rhu,
  n: 'https://kedahtourism.gov.my/wp-content/uploads/2024/09/49-86-Langkawi.pdf#page=19',
  g: 'https://www.langkawigeopark.com.my/wp-content/uploads/2025/01/langkawi-map-brochure.pdf#page=2',
  k: 'https://www.experiencekedah.my/assets/TOURISM%20KEDAH%20%28BM-Eng%29_Handy%20Booklet_FULL-582025.pdf#page=8',
  c: 'https://langkawicity.com.my/',
  m: 'https://ebrochures.malaysia.travel/en/langkawi/16-thing-to-do-sights-to-see/',
  b: 'https://ebrochures.malaysia.travel/en/islands-and-beaches/langkawi-kedah/',
  i: 'https://langkawi.travel/things-to-do',
};

const visitorInfo: Record<string, { url: string; operator?: string; operatorLabel?: Translation; hours?: Translation; fee?: Translation; entry?: string }> = {
  'temurun-waterfall': {
    url: 'https://www.forestry.gov.my/en/muat-turun/63/fail#page=47',
    operator: 'Pejabat Hutan Langkawi',
    operatorLabel: ['Pejabat hutan untuk pertanyaan', 'Forestry office for visitor enquiries', '旅遊諮詢林務單位'],
    entry: 'Jalan Datai–Teluk Yu, Hutan Simpan Machinchang',
  },
  'kuah-night-market': {
    url: sources.n, entry: 'Lencongan Putra 3, Kuah',
    hours: ['Rabu dan Sabtu, 5.30 petang–10.00 malam menurut panduan Kedah.', 'Wednesday and Saturday, 5:30–10 pm according to Kedah’s visitor guide.', '依吉打州旅遊指南，星期三、六 17:30–22:00。'],
  },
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
    url: 'https://kilimgeoforestpark.com/about-us/',
    entry: 'Jeti Pelancongan Sungai Kilim, Mukim Air Hangat',
    hours: ['Koperasi menyenaraikan waktu perkhidmatan setiap hari, 9.00 pagi–5.00 petang. Waktu bot mengikut baucar.', 'The cooperative lists daily service hours of 9 am–5 pm. Boat times are on the booking voucher.', '合作社公布的服務時段為每日 09:00–17:00。船班依預訂憑證。'],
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
  'seven-wells': {
    url: 'https://www.forestry.gov.my/my/pengumuman-berita/105-hutan-lipur-hutan-taman-negeri/hutan-lipur-negeri-kedah/219-ter-telaga-tujuh',
    entry: 'Pintu masuk Telaga Tujuh, Hutan Simpan Machinchang',
    hours: ['7.00 pagi–6.00 petang.', '7 am–6 pm.', '07:00–18:00。'],
    fee: ['Kemasukan percuma.', 'Free entry.', '免費入場。'],
  },
  'wildlife-park': {
    url: 'https://langkawiwildlifepark.com.my/contacts/',
    entry: 'Jalan Ayer Hangat, Kampung Belanga Pecah',
    hours: ['Kebiasaannya 8.30 pagi–5.30 petang menurut pengendali.', 'Usually 8:30 am–5:30 pm according to the operator.', '業者列出的通常開放時間為 08:30–17:30。'],
  },
  'kompleks-kraf': {
    url: 'https://kraftangan.gov.my/?id=4&view=category',
    entry: 'Jalan Teluk Yu, Mukim Bohor',
    hours: ['Setiap hari, 10.00 pagi–6.00 petang.', 'Daily, 10 am–6 pm.', '每日 10:00–18:00。'],
  },
  'underwater-world': {
    url: 'https://www.underwaterworldlangkawi.com/visitor-information.php',
    entry: 'Jalan Pantai Cenang, Mukim Kedawang',
    hours: ['Setiap hari 10.00 pagi–6.00 petang. Cuti sekolah dan cuti umum 9.30 pagi–6.30 petang.', 'Daily 10 am–6 pm. School and public holidays 9:30 am–6:30 pm.', '每日 10:00–18:00；學校假期及公眾假期 09:30–18:30。'],
    fee: ['Dewasa RM62; RM50 dengan MyKad. Kanak-kanak 3–12 tahun RM50; RM39 dengan MyKad.', 'Adults RM62 or RM50 with MyKad. Children aged 3–12 RM50 or RM39 with MyKad.', '成人 RM62，持 MyKad 為 RM50。3–12 歲兒童 RM50，持 MyKad 為 RM39。'],
  },
  'crocodile-adventureland': {
    url: 'https://www.crocodileadventureland.com/',
    entry: 'Jalan Teluk Datai, Kampung Kubang Badak',
    hours: ['Setiap hari, 9.30 pagi–5.00 petang.', 'Daily, 9:30 am–5 pm.', '每日 09:30–17:00。'],
  },
  mahsuri: {
    url: 'https://kotamahsuri.com/',
    entry: 'Kota Mahsuri, Kampung Mawat, Mukim Ulu Melaka',
    fee: ['Dewasa warganegara RM15; dewasa antarabangsa RM20. Lihat jadual pengendali untuk kadar kanak-kanak dan pakej.', 'Adults RM15 for Malaysian visitors or RM20 for international visitors. See the operator’s schedule for child and package prices.', '馬來西亞籍成人 RM15，國際成人 RM20。兒童與套票價格請看業者價目表。'],
  },
  'laman-padi': {
    url: 'https://www.lada.gov.my/en/laman-padi/',
    entry: 'Jalan Pantai Cenang, Mukim Kedawang',
    hours: ['Setiap hari, 9.00 pagi–5.00 petang.', 'Daily, 9 am–5 pm.', '每日 09:00–17:00。'],
    fee: ['Kemasukan percuma.', 'Free entry.', '免費入場。'],
  },
  'kubang-badak': { url: sources.k, entry: 'Jeti Kubang Badak, Kampung Kelubi' },
  'mardi-agro-park': { url: sources.g, operator: 'MARDI' },
};

const ratings: Record<string, { stars: number; count: string; url: string }> = {
  'underwater-world': { stars: 4.1, count: '14,622', url: 'https://dotryvisit.com/langkawi/p/underwater-world-langkawi-1hjd' },
  'splash-out': { stars: 4.6, count: '2,277', url: 'https://dotryvisit.com/langkawi/p/splash-out-langkawi-bfeu' },
  'dream-forest': { stars: 4.5, count: '2,920', url: 'https://dotryvisit.com/langkawi/p/dream-forest-langkawi-1hnr' },
  'kilim-geoforest-park': { stars: 4.7, count: '6,905', url: 'https://dotryvisit.com/langkawi/p/kilim-geoforest-park-1tan' },
  'temurun-waterfall': { stars: 4.4, count: '3,794', url: 'https://dotryvisit.com/langkawi/p/temurun-waterfall-cfgu' },
  'tanjung-rhu': { stars: 4.7, count: '387', url: 'https://dotryvisit.com/langkawi/p/pantai-tanjung-rhu-aj9g' },
  'durian-perangin': { stars: 4.6, count: '534', url: 'https://dotryvisit.com/langkawi/p/durian-perangin-waterfall-4kkp' },
  'taman-lagenda': { stars: 4.2, count: '1,956', url: 'https://dotryvisit.com/langkawi/p/legenda-park-13ps' },
  'dayang-bunting': { stars: 4.2, count: '75', url: 'https://dotryvisit.com/langkawi/p/dayang-bunting-marble-geoforest-park-10ll' },
  'seven-wells': { stars: 4.6, count: '3,810', url: 'https://dotryvisit.com/langkawi/p/seven-wells-waterfall-t592' },
  'dataran-lang': { stars: 4.4, count: '18,360', url: 'https://dotryvisit.com/langkawi/p/dataran-lang-langkawi-k3lm' },
  'masjid-al-hana': { stars: 4.7, count: '1,709', url: 'https://dotryvisit.com/langkawi/p/masjid-al-hana-1ysu' },
};

const photoCredits: Record<string, { name: string; url: string }> = {
  'splash-out': { name: 'Splash Out Langkawi', url: 'https://splashoutlangkawi.com/' },
  'mahsuri': { name: 'LangkawiBook', url: 'https://www.langkawibook.my/attractions/makam-mahsuri' },
  'temurun-waterfall': { name: 'Tourism Malaysia', url: 'https://storage.ebrochures.malaysia.travel/storage/Langkawi_Indo.pdf#page=15' },
  'pasir-hitam': { name: 'Bernard Spragg. NZ · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Black_Sand_Beach_Langkawi._(50820020372).jpg' },
  'pantai-tengah': { name: 'jetsun · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Jalan_Pantai_Tengah,_07000_Langkawi,_Kedah,_Malaysia_-_panoramio_-_jetsun.jpg' },
  'tanjung-rhu': { name: 'jetsun · Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Jalan_Tanjung_Rhu,_07000_Langkawi,_Kedah,_Malaysia_-_panoramio_-_jetsun_(7).jpg' },
  'seven-wells': { name: 'Tourism Malaysia', url: 'https://tmgallery.tourism.gov.my/tmgallery/pages/search.php?search=Telaga+Tujuh&display=thumbs' },
  'pantai-kok': { name: 'Tourism Malaysia', url: 'https://tmgallery.tourism.gov.my/tmgallery/pages/search.php?search=Pantai+Kok&display=thumbs' },
  'telaga-harbour': { name: 'Tourism Malaysia', url: 'https://tmgallery.tourism.gov.my/tmgallery/pages/search.php?search=Telaga+Harbour&display=thumbs' },
  'paradise-101': { name: 'Tourism Malaysia', url: 'https://tmgallery.tourism.gov.my/tmgallery/pages/search.php?search=Paradise+101&display=thumbs' },
  'pulau-singa-besar': { name: 'Tourism Malaysia', url: 'https://tmgallery.tourism.gov.my/tmgallery/pages/search.php?search=Pulau+Singa+Besar&display=thumbs' },
};

const ratingPlaceIds: Record<string, string> = {
  'kilim-geoforest-park': 'ChIJSV9bFcd8TDAR1VNW4V90W-Q',
  'tanjung-rhu': 'ChIJZ8DvbAF9TDARxbeOklEwWIQ',
  'durian-perangin': 'ChIJBYJQEst9TDARzI9BlxTTzsM',
  'taman-lagenda': 'ChIJNyWRtoGASzARm9-4bmN18WU',
  'dayang-bunting': 'ChIJS4v4-V6HSzARCh7wbMh7Wt4',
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
    'gua-kelawar': 'Gua Kelawar Bat Cave, Kilim',
    'seven-wells': 'Seven Wells Waterfall trailhead, Telaga Tujuh, Langkawi',
    'temurun-waterfall': 'Air Terjun Temurun, Jalan Datai–Teluk Yu',
    'kuah-night-market': 'Pasar Malam Pekan Kuah, Lencongan Putra 3',
    skycab: 'Langkawi SkyCab, Oriental Village',
    'dayang-bunting': 'Tasik Dayang Bunting, Pulau Dayang Bunting',
  };
  const query = mapNames[slug] ?? `${ms}, ${area}`;
  const ratingPlaceId = ratingPlaceIds[slug];
  const ratingMap = ratingPlaceId
    ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(en + ', Langkawi, Kedah') + '&query_place_id=' + ratingPlaceId
    : undefined;
  return {
    slug, name, intro, tip, note, area, ratingMap, source: sources[source], info, rating: sourcedRatings[slug] ?? (ratings[slug] ? { ...ratings[slug], source: "Do Try Visit", month: "2026-11" } : undefined),
    photoCredit: addedPhotoCredits[slug] ?? photoCredits[slug] ?? (['maha-tower', 'kilim-geoforest-park', 'kubang-badak', 'skycab', 'oriental-village', 'dayang-bunting', 'dream-forest', 'pantai-cenang', 'mardi-agro-park', 'galeria-perdana'].includes(slug)
      ? { name: 'Experience Kedah', url: sources.k }
      : photo && !['dataran-lang', 'taman-lagenda', 'masjid-al-hana'].includes(slug)
        ? { name: 'Langkawi UNESCO Global Geopark', url: sources.g } : undefined),
    image: photo ? `/images/${photo}.webp` : undefined,
    map: sourcedRatings[slug]?.url ??
      (slug === 'tanjung-rhu-mangrove-jetty' ? jetties.rhu.map : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query + ', Langkawi, Kedah')),
  };
});

export type NearbyPlace = (typeof places)[number];
