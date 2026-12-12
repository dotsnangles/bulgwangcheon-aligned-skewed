import type { MotionStageHandle } from '../engine/stage.ts';
import { getLedCorpus } from './led90-corpus.ts';
import { LED_EDIT, mapLedTime } from './led90-clock.ts';
import { createMockWebpage } from './mock-webpage.ts';
import { hash } from '../math.ts';

const cue = LED_EDIT.cardDissolve;
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const smooth = (t: number, a: number, b: number) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u*u*u*(u*(u*6 - 15) + 10);
};

/** Selected card -> full-width HTML document -> the same fragments in original choreography.
 * Every pose is derived from time and font-ready layout, never from the preceding frame.
 * The overlay leaves the original engine's cached fragment styles untouched.
 */
export function createCardDissolve(stage: MotionStageHandle) {
  const world = stage.root.querySelector<HTMLElement>('.stage-world')!;
  const fragLayer = world.querySelector<HTMLElement>('.frag-layer')!;
  const nativeFragments = [...fragLayer.querySelectorAll<HTMLElement>('.frag')];
  const corpus = getLedCorpus();
  stage.renderAt(mapLedTime(cue.start).sourceTime);
  const candidates = [...world.querySelectorAll<HTMLElement>(
    `.monolith-card[data-gen="1"][data-station="${cue.station}"]`,
  )];
  const source = candidates.sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0]!;
  const pose = source.style.transform.match(/translate3d\(([-\d.]+)px, ([-\d.]+)px, 0px\) scale\(([-\d.]+)\) rotateY\(([-\d.]+)deg\) rotateX\(([-\d.]+)deg\)/)!;
  const [dx, dy, scale, ry, rx] = pose.slice(1).map(Number) as [number, number, number, number, number];
  const initial = { x: parseFloat(source.style.left), y: parseFloat(source.style.top),
    w: parseFloat(source.style.width), h: parseFloat(source.style.height) };
  const left = cue.centerX - cue.width / 2;
  const top = (432 - cue.height) / 2;
  const layer = document.createElement('div');
  layer.className = 'led-card-dissolve';
  layer.dataset.sourcePlate = source.dataset.plate;
  const card = source.cloneNode(true) as HTMLElement;
  card.classList.add('led-selected-card');
  card.style.zIndex = '0';
  const plate = card.querySelector<HTMLElement>('.monolith-plate-wrap')!;
  Object.assign(plate.style, { position: 'absolute', left: '0', top: '42px', bottom: '0', height: 'auto', opacity: '1', width: '100%' });
  layer.append(card);
  const pictureIndex = corpus.fragments.findIndex((f) => f.plate?.id === source.dataset.plate);
  if (pictureIndex < 0) throw new Error('Selected card must have a matching image in the decomposition corpus');
  const page = createMockWebpage(corpus, pictureIndex);
  layer.append(page.el);
  const fragments = nativeFragments.map((el, index) => {
    const clone = el.cloneNode(true) as HTMLElement;
    clone.classList.add('led-dissolve-fragment');
    clone.dataset.fragmentId = corpus.fragments[index]!.id;
    layer.append(clone);
    return clone;
  });
  stage.root.append(layer);
  // Snapshot the settled page, bypassing the old simultaneous card/accordion entrance.
  stage.renderAt(mapLedTime(cue.end).sourceTime);
  const destinations = nativeFragments.map((el) => {
    // CSSOM serializes the final zero as `0px`, even when the engine assigns `0`.
    const m = el.style.transform.match(/translate3d\(([-\d.]+)px, ([-\d.]+)px, 0(?:px)?\) translate\(-50%, -50%\) scale\(([-\d.]+)\)/);
    if (!m) throw new Error(`Missing unfolded fragment pose: ${el.style.transform}`);
    return { x: Number(m[1]), y: Number(m[2]), s: Number(m[3]), o: Number(el.style.opacity) };
  });
  const minX = Math.min(...destinations.map((p) => p.x));
  const maxX = Math.max(...destinations.map((p) => p.x));
  const restore = () => { source.style.visibility = ''; fragLayer.style.visibility = ''; };

  function render(t: number) {
    const active = t >= cue.start && t < cue.end;
    layer.style.visibility = active ? 'visible' : 'hidden';
    stage.root.dataset.cardTransition = !active ? 'none' : t < cue.selected ? 'select'
      : t < cue.pageStart ? 'selected' : t < cue.scatter ? 'webpage' : 'scatter';
    if (!active) return 1;
    source.style.visibility = 'hidden';
    fragLayer.style.visibility = 'hidden';
    const lift = smooth(t, cue.start, cue.selected);
    const open = smooth(t, cue.pageStart, cue.pageReady);
    card.style.left = `${mix(initial.x, left, lift)}px`;
    card.style.top = `${mix(initial.y, top, lift)}px`;
    card.style.width = `${mix(initial.w, cue.width, lift)}px`;
    card.style.height = `${mix(initial.h, cue.height, lift)}px`;
    card.style.transform = `perspective(580px) translate3d(${(dx*(1-lift)).toFixed(2)}px, ${(dy*(1-lift)).toFixed(2)}px, 0px) scale(${mix(scale,1,lift).toFixed(4)}) rotateY(${(ry*(1-lift)).toFixed(2)}deg) rotateX(${(rx*(1-lift)).toFixed(2)}deg)`;
    card.style.opacity = `${1-open}`;
    plate.style.visibility = t < cue.pageStart ? 'inherit' : 'hidden';
    page.el.style.opacity = `${open * (1-smooth(t,cue.scatter,cue.scatter+0.18))}`;
    for (const span of page.spans.values()) {
      if (!(span instanceof HTMLImageElement)) span.style.visibility = t < cue.scatter ? 'inherit' : 'hidden';
    }
    const positions = page.positions();
    const settled = smooth(t, cue.spread, cue.end);
    for (let i = 0; i < fragments.length; i++) {
      const el = fragments[i]!;
      const f = corpus.fragments[i]!;
      const dest = destinations[i]!;
      const from = positions.get(i) ?? positions.get(pictureIndex)!;
      const u = smooth(t, cue.scatter + hash(i*13+7)*0.18, cue.spread);
      const edgeX = mix(80,6400,(dest.x-minX)/(maxX-minX));
      const x = mix(mix(from.x,edgeX,u),dest.x,settled);
      const bow = Math.sin(Math.PI*u)**2 * (hash(i*29+3)-0.5)*30;
      const y = mix(Math.min(394,Math.max(38,mix(from.y,dest.y,u)+bow)),dest.y,settled);
      const s = mix(1,dest.s,u);
      const alpha = f.type === 'text' || i === pictureIndex ? 1 : smooth(u,0.1,0.65);
      el.style.opacity = t < cue.scatter ? '0' : `${alpha*mix(1,dest.o,u)}`;
      el.style.zIndex = f.isMacroHub ? '36' : '12';
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) translate(-50%, -50%) scale(${s.toFixed(4)})`;
      if (f.type === 'text') {
        const padX = f.isMacroHub ? 5 : 3, padY = f.isMacroHub ? 2 : 1;
        el.style.fontSize = `${mix(18,f.baseFontPx,u)}px`;
        el.style.fontWeight = `${Math.round(mix(400,f.isMacroHub?800:f.tier==='anchor'?700:400,u))}`;
        el.style.lineHeight = `${mix(1.35,1.18,u)}`;
        el.style.padding = `${padY*u}px ${padX*u}px`;
        el.style.letterSpacing = `${(f.isMacroHub?-0.015:f.tier==='anchor'?0.03:-0.005)*u}em`;
        el.style.webkitTextStroke = `${(f.isMacroHub?3.8:f.tier==='anchor'?3.4:1.8)*u}px #fff`;
        el.style.color = from.linked ? `rgb(0,0,${Math.round(238*(1-u))})` : '#000';
        el.style.textDecoration = from.linked && u<0.3 ? 'underline' : 'none';
      } else {
        const image = el.querySelector<HTMLImageElement>('img')!;
        let ix = x, iy = y;
        let w = mix(i===pictureIndex?180:24,106*dest.s,u);
        let h = mix(i===pictureIndex?116:16,68*dest.s,u);
        if (i===pictureIndex && t<cue.scatter) {
          ix = mix(cue.centerX,from.x,open);
          iy = mix(top+42+(cue.height-43.25)/2,from.y,open);
          w = mix(cue.width-2.5,180,open);
          h = mix(cue.height-43.25,116,open);
          el.style.opacity = t>=cue.pageStart ? '1' : '0';
        }
        image.style.width = `${w}px`; image.style.height = `${h}px`;
        el.style.transform = `translate3d(${ix.toFixed(2)}px, ${iy.toFixed(2)}px, 0px) translate(-50%, -50%)`;
      }
    }
    return 1-lift+smooth(t,cue.end-0.9,cue.end);
  }
  return { restore, render, focus: (t: number, original: number) => {
    if (t<cue.start || t>=cue.end) return original;
    const arrive=smooth(t,cue.start,cue.selected), depart=smooth(t,cue.end-0.9,cue.end);
    return mix(mix(original,cue.centerX,arrive),original,depart);
  } };
}
