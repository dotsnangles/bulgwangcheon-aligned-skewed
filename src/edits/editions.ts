import { DURATION, SCENES, STAGE_CAPTIONS } from '../data/timeline.ts';
import { createMotionStage } from '../engine/stage.ts';
import { createLedStage } from './led90-stage.ts';
import { LED_DURATION, LED_SEGMENTS } from './led90-clock.ts';

export function getEdition(params: URLSearchParams) {
  if (params.get('edition') === 'led90') {
    return { id: 'led90', label: '90초 편집안', duration: LED_DURATION, createStage: createLedStage,
      scenes: LED_SEGMENTS.map((s) => ({ id: s.id, label: s.label, t: s.start, start: s.start, end: s.end })),
      captions: LED_SEGMENTS.map((s, seg) => ({ a: s.start, b: s.end, text: s.label, seg })) };
  }
  return { id: 'original', label: '원본 4분 16초', duration: DURATION, createStage: createMotionStage,
    scenes: SCENES, captions: STAGE_CAPTIONS };
}
