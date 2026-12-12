import fs from 'node:fs';
import { DURATION } from './render-common.mjs';
const led = JSON.parse(fs.readFileSync(new URL('../../src/edits/led90.json', import.meta.url), 'utf8'));
export function getRenderEdition(value = 'original') {
  if (value === 'led90') return { id: 'led90', duration: led.segments.reduce((n, s) => n + s.duration, 0),
    out: 'renders/bulgwangcheon-led90-review.mp4', stills: [2.5, 12, 18.5, 19.4, 20.2, 22, 23.5, 24.5, 26, 27.99, 28, 32, 39, 49, 59, 64, 67, 70, 72.5, 76, 85] };
  if (value !== 'original') throw new Error(`Unknown edition: ${value}. Use original or led90.`);
  return { id: 'original', duration: DURATION, out: 'renders/bulgwangcheon-aligned-skewed-6480x432-master.mp4',
    stills: [5.8, 44, 80, 126.5, 140.5, 176, 222, 251] };
}
