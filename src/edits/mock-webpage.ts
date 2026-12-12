import type { CorpusBundle } from '../data/corpus.ts';

export interface PageFragmentPose { x: number; y: number; width: number; height: number; linked: boolean }

/** Pure HTML mock document, assembled from the same strings that later become fragments. */
export function createMockWebpage(corpus: CorpusBundle, pictureIndex: number) {
  const el = document.createElement('article');
  el.className = 'led-webpage';
  const spans = new Map<number, HTMLElement>();
  const paragraphs: HTMLParagraphElement[] = [];
  for (let cluster = 0; cluster < 6; cluster++) {
    const text = corpus.fragments.filter((f) => f.cluster === cluster && f.type === 'text');
    for (let start = 0; start < text.length; start += 8) {
      const p = document.createElement('p');
      paragraphs.push(p);
      if (cluster === corpus.fragments[pictureIndex]!.cluster && start === 0) {
        const img = document.createElement('img');
        img.src = corpus.fragments[pictureIndex]!.plate!.src;
        img.alt = '';
        p.append(img);
        spans.set(pictureIndex, img);
      }
      for (const f of text.slice(start, start + 8)) {
        const span = document.createElement(f.tier === 'anchor' ? 'a' : 'span');
        span.className = 'led-web-fragment';
        span.dataset.fragmentId = f.id;
        span.textContent = f.content;
        if (span instanceof HTMLAnchorElement) span.href = `#${f.id}`;
        p.append(span, document.createTextNode(f.tier === 'anchor' ? ' ' : '. '));
        spans.set(f.index, span);
      }
      el.append(p);
    }
  }
  let measured: Map<number, PageFragmentPose> | undefined;
  function positions() {
    if (measured) return measured;
    const result = new Map<number, PageFragmentPose>();
    // offset coordinates are independent of the preview's zoom and camera crop.
    for (const [index, span] of spans) result.set(index, {
      x: el.offsetLeft + span.offsetLeft + span.offsetWidth / 2,
      y: el.offsetTop + span.offsetTop + span.offsetHeight / 2,
      width: span.offsetWidth, height: span.offsetHeight, linked: span instanceof HTMLAnchorElement,
    });
    if (document.fonts.status === 'loaded') measured = result;
    return result;
  }
  return { el, spans, paragraphs, positions };
}
