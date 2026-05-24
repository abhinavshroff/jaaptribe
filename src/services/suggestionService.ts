import { MANTRAS } from '../data/mantras';
import { Mantra } from '../types/models';

const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

function seededShuffle<T>(items: T[], seed: number): T[] {
  const result = [...items];
  let s = seed;
  for (let i = result.length - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function getDailySuggestions(date = new Date()): { weekday: Mantra | undefined; universal: Mantra[] } {
  const weekdayKey = weekdays[date.getDay()];
  const weekday = MANTRAS.find((m) => m.type === 'weekday' && m.weekday === weekdayKey);
  const universal = MANTRAS.filter((m) => m.type === 'universal');
  const seed = Number(`${date.getFullYear()}${date.getMonth() + 1}${date.getDate()}`);
  const rotated = seededShuffle(universal, seed).slice(0, 2);
  return { weekday, universal: rotated };
}
