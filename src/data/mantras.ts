import { Mantra } from '../types/models';

export const MANTRAS: Mantra[] = [
  { id: 'mon_om_namah_shivaya', textDevanagari: 'ॐ नमः शिवाय', transliteration: 'Om Namah Shivaya', meaningShort: 'Salutations to Shiva.', type: 'weekday', weekday: 'monday', traditionTag: 'shaiva', difficulty: 'short' },
  { id: 'tue_hanuman', textDevanagari: 'ॐ हनुमते नमः', transliteration: 'Om Hanumate Namah', meaningShort: 'Salutations to Hanuman.', type: 'weekday', weekday: 'tuesday', traditionTag: 'hanuman', difficulty: 'short' },
  { id: 'wed_ganapataye', textDevanagari: 'ॐ गं गणपतये नमः', transliteration: 'Om Gam Ganapataye Namah', meaningShort: 'Salutations to Ganesha.', type: 'weekday', weekday: 'wednesday', traditionTag: 'ganapatya', difficulty: 'short' },
  { id: 'thu_gurave_namah', textDevanagari: 'ॐ गुरवे नमः', transliteration: 'Om Gurave Namah', meaningShort: 'Salutations to the Guru.', type: 'weekday', weekday: 'thursday', traditionTag: 'guru', difficulty: 'short' },
  { id: 'fri_mahalakshmyai', textDevanagari: 'ॐ श्रीं महालक्ष्म्यै नमः', transliteration: 'Om Shreem Mahalakshmyai Namah', meaningShort: 'Salutations to Mahalakshmi.', type: 'weekday', weekday: 'friday', traditionTag: 'shakta', difficulty: 'medium' },
  { id: 'sat_shanaishcharaya', textDevanagari: 'ॐ शनैश्चराय नमः', transliteration: 'Om Shanaishcharaya Namah', meaningShort: 'Salutations to Shani.', type: 'weekday', weekday: 'saturday', traditionTag: 'navagraha', difficulty: 'medium' },
  { id: 'sun_suryaya_namah', textDevanagari: 'ॐ सूर्याय नमः', transliteration: 'Om Suryaya Namah', meaningShort: 'Salutations to Surya.', type: 'weekday', weekday: 'sunday', traditionTag: 'saura', difficulty: 'short' },
  { id: 'uni_om_shanti', textDevanagari: 'ॐ शान्तिः शान्तिः शान्तिः', transliteration: 'Om Shanti Shanti Shanti', meaningShort: 'Invocation of peace.', type: 'universal', traditionTag: 'universal', difficulty: 'short' },
  { id: 'uni_om_namo_narayanaya', textDevanagari: 'ॐ नमो नारायणाय', transliteration: 'Om Namo Narayanaya', meaningShort: 'Salutations to Narayana.', type: 'universal', traditionTag: 'vaishnava', difficulty: 'short' },
  { id: 'uni_mahamrityunjaya', textDevanagari: 'ॐ त्र्यम्बकं यजामहे ...', transliteration: 'Om Tryambakam Yajamahe ...', meaningShort: 'Prayer for healing and liberation.', type: 'universal', traditionTag: 'shaiva', difficulty: 'long' }
];
