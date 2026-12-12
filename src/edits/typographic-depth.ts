import { PerspectiveCamera, Vector3 } from 'three';
import type { CorpusBundle } from '../data/corpus.ts';
import type { PanoramicLayouts } from '../layouts/deconstruct-layout.ts';
import { clamp, hash, lerp, smoothstep } from '../math.ts';
import { LED_EDIT } from './led90-clock.ts';

/** Short, unique phrases from the same document. The helix follows each source
 * fragment; the dome fills its projected area continuously, without empty latitude bands.
 */
export function createTypographicDepth(host: HTMLElement, corpus: CorpusBundle, layouts: PanoramicLayouts) {
  const cfg = LED_EDIT.typographicDepth;
  const seen = new Set(corpus.fragments.map((f) => f.content));
  const phrases: { text: string; source: number }[] = [];
  for (const length of [2, 3, 1]) {
    corpus.fragments.forEach((f, source) => {
      if (f.type !== 'text') return;
      const words = f.content.trim().split(/\s+/);
      for (let offset = 0; offset + length <= words.length; offset++) {
        const text = words.slice(offset, offset + length).join(' ');
        if (text.length < 3 || text.length > 24 || seen.has(text)) continue;
        seen.add(text);
        phrases.push({ text, source });
      }
    });
  }
  const chosen = phrases.map((p, i) => ({ ...p, order: hash(i * 17 + 31) }))
    .sort((a, b) => a.order - b.order)
    .slice(0, Math.max(cfg.helixCount, cfg.domeCount));
  const layer = document.createElement('div');
  layer.className = 'led-depth-layer';
  layer.style.visibility = 'hidden';
  const entries = chosen.map((phrase, i) => {
    const el = document.createElement('span');
    el.className = 'led-depth-word';
    el.textContent = phrase.text;
    el.dataset.sourceFragment = corpus.fragments[phrase.source]!.id;
    const size = lerp(13, 23, hash(i * 23 + 5));
    el.style.fontSize = `${size.toFixed(2)}px`;
    layer.append(el);
    return { ...phrase, el, size, phase: hash(i * 41 + 19), offset: hash(i * 31 + 7) * 2 - 1 };
  });
  host.append(layer);

  const lens = 216 / Math.tan(22 * Math.PI / 360);
  const camera = new PerspectiveCamera(22, 15, 10, 40000);
  const point = new Vector3();
  return {
    render(t: number) {
      const helix = smoothstep(87, 89.8, t) * (1 - smoothstep(101.4, 104.4, t));
      const dome = smoothstep(138, 140.8, t);
      const active = helix > 0.001 || dome > 0.001;
      layer.style.visibility = active ? 'visible' : 'hidden';
      if (!active) return;
      const inHelix = helix > 0.001;
      const count = inHelix ? cfg.helixCount : cfg.domeCount;
      const envelope = inHelix ? helix : dome;
      const helixSpin = Math.max(0, t - 87) * 0.46;
      const domeAge = Math.max(0, t - 138);
      // Same smooth 12-second rotation settle as the original stage engine.
      const sphereSpin = 0.5 * (domeAge + 12 - Math.sqrt((12 - domeAge) ** 2 + 1.2 ** 2)) * 0.28;
      const cameraX = inHelix ? Math.sin(helixSpin * 0.32) * 56 : 0;
      camera.position.set(cameraX, 0, lens);
      camera.lookAt(cameraX, 0, 0);
      camera.updateMatrixWorld(true);

      entries.forEach((entry, i) => {
        const { el, source, offset, phase, size } = entry;
        if (i >= count) { el.style.opacity = '0'; return; }
        let x: number, y: number, z: number, scale: number, depth: number;
        if (inHelix) {
          const base = layouts.helixBase[source]!;
          const angle = base.angle + helixSpin + offset * 0.72;
          z = Math.cos(angle) * (base.radiusZ + offset * 65);
          const axisX = clamp(base.x + offset * 145, 80, 6400);
          point.set((axisX - 3240) * ((lens - z * 0.88) / lens), 0, z).project(camera);
          x = (point.x + 1) * 3240;
          y = 216 - Math.sin(angle) * (base.radiusY + offset * 22) * (1 + z * 0.00042);
          scale = lerp(0.72, 1.1, (Math.cos(angle) + 1) * 0.5);
          depth = smoothstep(-0.6, 0.7, Math.cos(angle));
        } else {
          const rows = 12;
          const row = i % rows;
          const column = Math.floor(i / rows);
          const columns = Math.ceil(count / rows);
          const angle = ((column + 0.5) / columns + row * 0.381966 + phase * 0.015) * Math.PI * 2 + sphereSpin;
          z = Math.sin(angle) * (280 + offset * 80);
          // Equal projected area: spherical longitudes otherwise crowd the limbs.
          // Reversals occur beyond the faded screen edge, with no visible direction snap.
          const screenX = 3240 + Math.asin(Math.cos(angle)) * (2 / Math.PI) * 3320;
          point.set((screenX - 3240) * (lens - z) / lens, 0, z).project(camera);
          x = (point.x + 1) * 3240;
          y = 40 + (row + 0.5) * 352 / rows + offset * 8 + Math.sin(angle * 2 + phase * 2) * 6;
          scale = clamp(lens / (lens - z), 0.72, 1.38) * 0.88;
          depth = smoothstep(-0.7, 0.65, Math.sin(angle));
        }
        const halfHeight = size * scale * 0.6 + 4;
        y = clamp(y, 28 + halfHeight, 404 - halfHeight);
        const edge = smoothstep(-60, 100, x) * smoothstep(-60, 100, 6480 - x);
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(4)})`;
        el.style.opacity = (envelope * edge * lerp(0.24, 0.92, depth)).toFixed(3);
        const gray = Math.round(lerp(125, 0, depth));
        el.style.color = `rgb(${gray} ${gray} ${gray})`;
        el.style.zIndex = String(Math.round(10 + depth * 64));
      });
    },
  };
}
