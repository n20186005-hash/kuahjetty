import text from './nearby-details.tsv?raw';
import type { Locale } from './content';

const details = new Map(text.trim().split(/\r?\n/).map((row) => {
  const [slug, locale, background, route, photo, question, answer] = row.split('|');
  return [`${slug}:${locale}`, { background, route: route.split(/[;；]/).map((step) => step.trim()), photo, question, answer }] as const;
}));

export function visitDetails(slug: string, locale: Locale) {
  return details.get(`${slug}:${locale}`);
}

type Management = { name: string; url: string; role?: 'asset' | 'contact' | 'geopark' | 'cooperation' | 'boat' };
const lada = 'Lembaga Pembangunan Langkawi (LADA)';
const parkCooperative = {
  name: 'Koperasi Komuniti Kampung Kilim Langkawi Berhad',
  url: 'https://kilimgeoforestpark.com/about-us/',
};
const forestry = {
  name: 'Pejabat Perhutanan Daerah Kedah Utara (Langkawi)',
  url: 'https://www.forestry.gov.my/my/pusat-sumber/penerbitan/pemantauan-kualiti-air/114-pusat-sumber/722-hutan-lipur-semenanjung-malaysia',
};
const council = {
  name: 'Majlis Perbandaran Langkawi Bandaraya Pelancongan',
  url: 'https://pbt.kedah.gov.my/index.php/rekreasi-mplbp/',
  role: 'contact',
} as const;
const geopark = {
  name: lada,
  url: 'https://parlimen.gov.my/ipms/eps/2025-07-23/ST.82.2025%20-%20ST82.2025.pdf#page=166',
  role: 'geopark',
} as const;

export const management: Record<string, Management> = {
  'dataran-lang': { name: lada, url: 'https://www.parlimen.gov.my/ipms/eps/2025-07-23/ST.82.2025%20-%20ST82.2025.pdf#page=46' },
  'taman-lagenda': { name: lada, url: 'https://services.lada.gov.my/jkkew/assets/upload/Paperwork/Paperwork_12_890920075660_20250123100131_1.pdf#page=16', role: 'asset' },
  'masjid-al-hana': { name: 'Pejabat Pentadbiran Masjid Al-Hana', url: 'https://masjid.islam.gov.my/index.php/maklumatDetailMS/1/0207014', role: 'contact' },
  'chogm-park': council,
  'splash-out': { name: 'Splash Out Langkawi', url: 'https://splashoutlangkawi.com/index.php?p=contact', role: 'contact' },
  'galeria-perdana': { name: 'Jabatan Muzium Malaysia', url: 'https://www.jmm.gov.my/en/museum/galeria-perdana' },
  'kilim-geoforest-park': parkCooperative,
  'gua-kelawar': geopark,
  'kubang-badak': { name: 'Koperasi Nelayan Sungai Kubang Badak', url: 'https://www.langkawigeopark.com.my/geopark-partner/', role: 'cooperation' },
  'wildlife-park': { name: 'Langkawi Wildlife Park', url: 'https://langkawiwildlifepark.com.my/contacts/', role: 'contact' },
  'durian-perangin': { ...forestry, role: 'contact' },
  'temurun-waterfall': { ...forestry, url: 'https://www.forestry.gov.my/en/muat-turun/63/fail#page=47', role: 'contact' },
  'seven-wells': { ...forestry, url: 'https://www.forestry.gov.my/my/pengumuman-berita/105-hutan-lipur-hutan-taman-negeri/hutan-lipur-negeri-kedah/219-ter-telaga-tujuh', role: 'contact' },
  'ayer-hangat': { name: lada, url: 'https://www.lada.gov.my/wp-content/uploads/2025/10/Dokumen-Tawaran-Pengurusan-AHV-2025.pdf#page=2', role: 'asset' },
  'tanjung-rhu': council,
  'pasir-hitam': council,
  'pantai-kok': council,
  'pantai-tengah': council,
  'beras-terbakar': { name: 'Pejabat Daerah dan Tanah Langkawi', url: 'https://webpdt.kedah.gov.my/lokasi-pelancongan-langawi/', role: 'contact' },
  'paradise-101': { name: 'Paradise 101 / NAAM Group', url: 'https://www.linkedin.com/showcase/paradise101', role: 'contact' },
  'pulau-beras-basah': { name: 'Langkawi Tropical', url: 'https://langkawitropical.my/tour-package/island-hopping/', role: 'boat' },
  'pulau-singa-besar': { name: 'Langkawi Tropical', url: 'https://langkawitropical.my/tour-package/island-hopping/', role: 'boat' },
  'kompleks-kraf': { name: 'Kraftangan Malaysia', url: 'https://kraftangan.gov.my/?id=4&view=category' },
  'crocodile-adventureland': { name: 'Crocodile Adventureland Langkawi', url: 'https://www.crocodileadventureland.com/contact-us', role: 'contact' },
  skycab: { name: 'Panorama Langkawi Sdn. Bhd.', url: 'https://panoramalangkawi.com/about-us/' },
  'oriental-village': { name: 'Panorama Langkawi', url: 'https://panoramalangkawi.com/visitor-information/', role: 'contact' },
  'telaga-harbour': { name: 'Telaga Harbour Marina', url: 'https://www.telagaharbour.com/', role: 'contact' },
  mahsuri: { name: 'Kota Mahsuri', url: 'https://kotamahsuri.com/contact/', role: 'contact' },
  'mardi-agro-park': { name: 'Institut Penyelidikan dan Kemajuan Pertanian Malaysia (MARDI)', url: 'https://www.malaysia.travel/storage/files/pdf/2024-list-of-agroparks.pdf#page=4' },
  'gunung-raya': geopark,
  'laman-padi': { name: lada, url: 'https://www.lada.gov.my/en/laman-padi/', role: 'contact' },
  'pantai-cenang': council,
  'underwater-world': { name: 'Underwater World Langkawi Sdn. Bhd.', url: 'https://underwaterworldlangkawi.com/contact.php' },
  'dayang-bunting': geopark,
  'kuah-night-market': { ...council, url: 'https://pbt.kedah.gov.my/index.php/fungsi-mplbp/' },
  'tanjung-rhu-mangrove-jetty': { name: 'Astralis Escape', url: 'https://astralisescape.com/en/tours/mangrove', role: 'contact' },
};

export const itineraryNeighbours: Record<string, string> = {
  'dataran-lang': 'taman-lagenda', 'taman-lagenda': 'dataran-lang', 'masjid-al-hana': 'kuah-night-market',
  'maha-tower': 'kuah-night-market', 'chogm-park': 'dataran-lang', 'splash-out': 'maha-tower',
  'kilim-geoforest-park': 'gua-kelawar', 'galeria-perdana': 'kilim-geoforest-park', 'wildlife-park': 'galeria-perdana',
  'durian-perangin': 'kilim-geoforest-park', 'ayer-hangat': 'pasir-hitam', 'tanjung-rhu': 'tanjung-rhu-mangrove-jetty',
  'pasir-hitam': 'kompleks-kraf', 'kompleks-kraf': 'pasir-hitam', 'kubang-badak': 'crocodile-adventureland',
  'crocodile-adventureland': 'temurun-waterfall', 'temurun-waterfall': 'crocodile-adventureland', 'seven-wells': 'oriental-village',
  'oriental-village': 'skycab', skycab: 'oriental-village', 'pantai-kok': 'telaga-harbour', 'telaga-harbour': 'pantai-kok',
  'beras-terbakar': 'laman-padi', mahsuri: 'mardi-agro-park', 'mardi-agro-park': 'dream-forest', 'gunung-raya': 'mardi-agro-park',
  'laman-padi': 'pantai-cenang', 'pantai-cenang': 'underwater-world', 'underwater-world': 'pantai-tengah', 'pantai-tengah': 'underwater-world',
  'dayang-bunting': 'pulau-beras-basah', 'pulau-beras-basah': 'dayang-bunting', 'pulau-singa-besar': 'pulau-beras-basah',
  'paradise-101': 'telaga-harbour', 'dream-forest': 'mardi-agro-park', 'kuah-night-market': 'maha-tower',
  'gua-kelawar': 'kilim-geoforest-park', 'tanjung-rhu-mangrove-jetty': 'tanjung-rhu',
};
