// Estimated distances and driving times between towns
function normalizeCity(name) {
  if (!name) return '';
  const lower = name.toLowerCase();
  if (lower.includes('kilinochchi')) return 'kilinochchi';
  if (lower.includes('jaffna')) return 'jaffna';
  if (lower.includes('vavuniya')) return 'vavuniya';
  if (lower.includes('mullaitivu')) return 'mullaitivu';
  if (lower.includes('mannar')) return 'mannar';
  if (lower.includes('airport') || lower.includes('bia') || lower.includes('katunayake')) return 'airport';
  if (lower.includes('colombo')) return 'colombo';
  if (lower.includes('kandy')) return 'kandy';
  if (lower.includes('sigiriya') || lower.includes('dambulla')) return 'sigiriya';
  if (lower.includes('ella')) return 'ella';
  if (lower.includes('nuwara') || lower.includes('eliya')) return 'nuwara_eliya';
  if (lower.includes('galle') || lower.includes('south')) return 'galle';
  if (lower.includes('yala') || lower.includes('tissamaharama')) return 'yala';
  if (lower.includes('trincomalee')) return 'trincomalee';
  if (lower.includes('anuradhapura')) return 'anuradhapura';
  if (lower.includes('polonnaruwa')) return 'polonnaruwa';
  return lower.trim();
}

const CITY_MATRIX = {
  // Kilinochchi
  'kilinochchi-jaffna': { km: 65, time: '1 hr 15 min', highway: 'A9 Highway' },
  'kilinochchi-vavuniya': { km: 78, time: '1 hr 20 min', highway: 'A9 Highway' },
  'kilinochchi-mullaitivu': { km: 64, time: '1 hr 10 min', highway: 'A35 Highway' },
  'kilinochchi-mannar': { km: 108, time: '2 hrs 00 min', highway: 'A32 Highway' },
  'kilinochchi-airport': { km: 305, time: '5 hrs 15 min', highway: 'A9 & Central Expressway' },
  'kilinochchi-colombo': { km: 335, time: '5 hrs 45 min', highway: 'A9 & Expressway' },
  'kilinochchi-kandy': { km: 248, time: '4 hrs 45 min', highway: 'A9 via Dambulla' },
  'kilinochchi-sigiriya': { km: 178, time: '3 hrs 15 min', highway: 'A9 Highway' },
  'kilinochchi-ella': { km: 360, time: '7 hrs 30 min', highway: 'A9 & Central Route' },
  'kilinochchi-nuwara_eliya': { km: 325, time: '6 hrs 45 min', highway: 'A9 & Highlands' },
  'kilinochchi-galle': { km: 440, time: '7 hrs 15 min', highway: 'Expressway Network' },

  // Jaffna
  'jaffna-vavuniya': { km: 142, time: '2 hrs 30 min', highway: 'A9 Highway' },
  'jaffna-mullaitivu': { km: 128, time: '2 hrs 20 min', highway: 'A9 & A35' },
  'jaffna-mannar': { km: 140, time: '2 hrs 30 min', highway: 'A32 Highway' },
  'jaffna-airport': { km: 365, time: '6 hrs 15 min', highway: 'A9 & Central Expressway' },
  'jaffna-colombo': { km: 395, time: '6 hrs 45 min', highway: 'A9 & Expressway' },
  'jaffna-kandy': { km: 310, time: '5 hrs 45 min', highway: 'A9 via Dambulla' },
  'jaffna-sigiriya': { km: 240, time: '4 hrs 15 min', highway: 'A9 Highway' },
  'jaffna-ella': { km: 420, time: '8 hrs 30 min', highway: 'A9 & Highlands' },
  'jaffna-nuwara_eliya': { km: 385, time: '7 hrs 45 min', highway: 'A9 & Highlands' },
  'jaffna-galle': { km: 500, time: '8 hrs 15 min', highway: 'Expressway Network' },

  // Vavuniya
  'vavuniya-mullaitivu': { km: 92, time: '1 hr 45 min', highway: 'B Route' },
  'vavuniya-mannar': { km: 82, time: '1 hr 30 min', highway: 'A14 Highway' },
  'vavuniya-airport': { km: 228, time: '4 hrs 00 min', highway: 'A9 & Central Expressway' },
  'vavuniya-colombo': { km: 258, time: '4 hrs 30 min', highway: 'A9 & Expressway' },
  'vavuniya-kandy': { km: 170, time: '3 hrs 30 min', highway: 'A9 via Dambulla' },
  'vavuniya-sigiriya': { km: 102, time: '2 hrs 00 min', highway: 'A9 Highway' },
  'vavuniya-ella': { km: 285, time: '6 hrs 00 min', highway: 'Central Route' },
  'vavuniya-nuwara_eliya': { km: 250, time: '5 hrs 15 min', highway: 'Highlands Route' },
  'vavuniya-galle': { km: 365, time: '6 hrs 00 min', highway: 'Expressway' },

  // Mullaitivu
  'mullaitivu-mannar': { km: 155, time: '2 hrs 45 min', highway: 'A35 & A32' },
  'mullaitivu-airport': { km: 320, time: '5 hrs 30 min', highway: 'A9 Route' },
  'mullaitivu-colombo': { km: 350, time: '6 hrs 00 min', highway: 'A9 Route' },
  'mullaitivu-kandy': { km: 260, time: '5 hrs 00 min', highway: 'A9 Route' },
  'mullaitivu-sigiriya': { km: 190, time: '3 hrs 30 min', highway: 'A9 Route' },
  'mullaitivu-ella': { km: 375, time: '7 hrs 45 min', highway: 'Central Route' },
  'mullaitivu-nuwara_eliya': { km: 340, time: '7 hrs 00 min', highway: 'Highlands' },
  'mullaitivu-galle': { km: 455, time: '7 hrs 30 min', highway: 'Expressway' },

  // Mannar
  'mannar-airport': { km: 270, time: '4 hrs 45 min', highway: 'A14 & A3' },
  'mannar-colombo': { km: 300, time: '5 hrs 15 min', highway: 'A14 & A3' },
  'mannar-kandy': { km: 230, time: '4 hrs 30 min', highway: 'A14 & A9' },
  'mannar-sigiriya': { km: 160, time: '3 hrs 15 min', highway: 'A14 & A9' },
  'mannar-ella': { km: 345, time: '7 hrs 15 min', highway: 'Central Route' },
  'mannar-nuwara_eliya': { km: 310, time: '6 hrs 30 min', highway: 'Highlands' },
  'mannar-galle': { km: 410, time: '6 hrs 45 min', highway: 'Expressway' },

  // BIA Katunayake Airport
  'airport-colombo': { km: 34, time: '40 min', highway: 'Katunayake Expressway (E01)' },
  'airport-kandy': { km: 104, time: '2 hrs 30 min', highway: 'Central Expressway (E04) & A1' },
  'airport-sigiriya': { km: 148, time: '3 hrs 00 min', highway: 'Central Expressway & A6' },
  'airport-ella': { km: 208, time: '4 hrs 45 min', highway: 'Southern / Central Route' },
  'airport-nuwara_eliya': { km: 155, time: '4 hrs 15 min', highway: 'A1 & A5 Highlands' },
  'airport-galle': { km: 152, time: '2 hrs 15 min', highway: 'Southern Expressway (E01)' },

  // Colombo City
  'colombo-kandy': { km: 115, time: '2 hrs 45 min', highway: 'A1 Colombo-Kandy Road' },
  'colombo-sigiriya': { km: 168, time: '3 hrs 30 min', highway: 'Ambepussa & A6' },
  'colombo-ella': { km: 212, time: '4 hrs 45 min', highway: 'Southern / Central Route' },
  'colombo-nuwara_eliya': { km: 168, time: '4 hrs 30 min', highway: 'A1 & A5 Gampola Route' },
  'colombo-galle': { km: 125, time: '1 hr 50 min', highway: 'Southern Expressway (E01)' },

  // Kandy
  'kandy-sigiriya': { km: 74, time: '1 hr 45 min', highway: 'A9 Highway' },
  'kandy-ella': { km: 138, time: '3 hrs 30 min', highway: 'A10 / Randenigala Route' },
  'kandy-nuwara_eliya': { km: 76, time: '2 hrs 15 min', highway: 'A5 Gampola-Nuwara Eliya Road' },
  'kandy-galle': { km: 220, time: '4 hrs 15 min', highway: 'Expressway via Colombo' },

  // Sigiriya / Dambulla
  'sigiriya-ella': { km: 175, time: '4 hrs 00 min', highway: 'Badulla Route' },
  'sigiriya-nuwara_eliya': { km: 145, time: '3 hrs 45 min', highway: 'Kandy-Highlands Route' },
  'sigiriya-galle': { km: 275, time: '4 hrs 45 min', highway: 'Expressway via Colombo' },

  // Ella & Nuwara Eliya & Galle
  'ella-nuwara_eliya': { km: 55, time: '1 hr 45 min', highway: 'A5 Highlands Road' },
  'ella-galle': { km: 200, time: '4 hrs 00 min', highway: 'Southern Expressway (E01)' },
  'nuwara_eliya-galle': { km: 240, time: '5 hrs 00 min', highway: 'Highlands & Expressway' },
};

export function getRouteInfo(from, to) {
  if (!from || !to) return null;
  
  const c1 = normalizeCity(from);
  const c2 = normalizeCity(to);

  const key1 = `${c1}-${c2}`;
  const key2 = `${c2}-${c1}`;

  if (CITY_MATRIX[key1]) return CITY_MATRIX[key1];
  if (CITY_MATRIX[key2]) return CITY_MATRIX[key2];

  // Unlisted or same-city trips: no made-up figures, we confirm by WhatsApp
  return null;
}
