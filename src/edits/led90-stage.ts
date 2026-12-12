import { createMotionStage, type MotionStageHandle, type MotionStageOptions } from '../engine/stage.ts';
import { getLedCorpus } from './led90-corpus.ts';
import { mapLedTime, LED_SEGMENTS } from './led90-clock.ts';
import { QUERY_GEN1 } from '../data/corpus.ts';
import type { PanoramicLayouts } from '../layouts/deconstruct-layout.ts';
import { createTypographicDepth } from './typographic-depth.ts';
import { createSemanticSpace } from './semantic-space.ts';
import { createCardDissolve } from './card-dissolve.ts';
import './led90.css';

export function createLedStage(host: HTMLElement, options: MotionStageOptions = {}): MotionStageHandle {
  const corpus = getLedCorpus();
  let editLayouts!: PanoramicLayouts;
  const stage = createMotionStage(host, { ...options, bodyClock: true, ledPresentation: true, corpus,
    cloudLayout: (layouts) => {
      editLayouts = layouts;
      return createSemanticSpace(corpus, layouts);
    },
  });
  stage.root.classList.add('led90-stage');
  // Only the numeric portion of each original card label remains.
  stage.root.querySelectorAll<HTMLElement>('.monolith-code').forEach((el) => {
    el.textContent = el.textContent?.match(/\d+/)?.[0] ?? '';
  });
  const dissolve = createCardDissolve(stage);
  const world = stage.root.querySelector<HTMLElement>('.stage-world')!;
  const depth = createTypographicDepth(world.querySelector<HTMLElement>('.frag-layer')!, corpus, editLayouts);
  const search = document.createElement('div');
  search.className = 'led-search';
  search.setAttribute('aria-label', '검색어 입력');
  const text = document.createElement('span');
  const caret = document.createElement('span');
  caret.className = 'led-search-caret';
  search.append(text, caret);
  stage.root.append(search);
  const letters = Array.from(QUERY_GEN1);
  const smooth = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x*x*(3-2*x); };
  const renderAt = (seconds: number) => {
    const frame = mapLedTime(seconds);
    dissolve.restore();
    stage.renderAt(frame.sourceTime);
    depth.render(frame.sourceTime);
    const contextOpacity = dissolve.render(frame.t);
    const typingEnd = LED_SEGMENTS.find((segment) => segment.id === 'typing')!.end;
    const typed = Math.min(letters.length, Math.max(0, Math.floor((frame.t - 0.45) / 0.21) + 1));
    text.textContent = letters.slice(0, typed).join('');
    // Every visual state comes from video time; no CSS keyframes or wall-clock timers.
    caret.style.opacity = Math.floor(frame.t / 0.48) % 2 === 0 ? '1' : '0';
    search.style.opacity = (1 - smooth((frame.t - typingEnd) / 0.35)).toFixed(4);
    search.style.visibility = frame.t < typingEnd + 0.35 ? 'visible' : 'hidden';
    world.style.opacity = (contextOpacity * smooth((frame.t - typingEnd) / 0.35)).toFixed(4);
    stage.root.dataset.editSegment = frame.segment.id;
    stage.root.dataset.sourceTime = String(frame.sourceTime);
    stage.root.style.opacity = frame.opacity.toFixed(5);
  };
  renderAt(0);
  const getFocusX = (seconds: number) => {
    const frame = mapLedTime(seconds);
    const typingEnd = LED_SEGMENTS.find((segment) => segment.id === 'typing')!.end;
    const blend = smooth((frame.t - typingEnd) / 0.8);
    return dissolve.focus(frame.t, 3240 + (stage.getFocusX(frame.sourceTime) - 3240) * blend);
  };
  return { ...stage, renderAt, getFocusX };
}
