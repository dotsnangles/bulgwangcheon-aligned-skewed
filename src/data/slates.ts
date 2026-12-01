/**
 * 6-Stanza Concrete Poetics Intertitles & Unified Heraldic Colophon (`v4.0 — Causal Beat-Chain & Cross-Breath`)
 *
 * Pure deterministic clock mapping between the `256.0s` (`128 bars @ 120 BPM = 7,680 frames @ 30fps`)
 * exhibition master clock and the zero-regression `200.0s` (`100 bars = 6,000 frames`) inner main body.
 *
 * Invariants:
 *   - Unit slope (`dt_inner / dt_master === 1.0`) across all 5 main-body segments (`0 LSB` regression).
 *   - Zero slope (`dt_inner / dt_master === 0.0`) inside all 6 pure-white slate holds.
 *   - Exact `0.50s` (`120 BPM`) downbeat strikes across all 18 clauses + Colophon, driven by causal lead-in SVG arcs/rails/blades.
 *   - 6 unique asymmetric Concrete Poetics topologies, embodied clause displacement (guillotine shear, directional momentum),
 *     tightened Cross-Breath (`dIn = 0.45s`, `dOut = 0.35s`), ceremonial `1.35s` Colophon wing unfurl,
 *     and `18/18` Live-Witness Ride-the-Line Studio `1:1` tracking (`>= 1.00s` motionless dwell, `0 LSB` rock-still hold).
 */

export const INNER_DURATION = 200.0;
export const DURATION = 256.0; // 128 bars @ 120 BPM = 7,680 frames @ 30fps

export const CLAUSE_STAGGER = 1.0; // Nominal 2-beat reference @ 120 BPM
export const PRESS_Y_DUR = 0.24; // Default weighted letterpress drop duration (7.2 frames @ 30fps)
export const PRESS_OP_DUR = 0.18; // 5.4 frames @ 30fps deliberate ink emergence
export const PRESS_Y_OFFSET_PX = 5.0; // Default +5.0px -> 0px crisp letterpress impression
export const APPARATUS_DRAW_DUR = 0.20; // Nominal fine-press SVG drafting stroke reference
export const COLOPHON_WING_START = 248.10; // Ceremonial outward wing rule unfurl start
export const COLOPHON_WING_END = 249.45; // 1.35s quintic smootherstep wing unfurl complete -> 4.25s 0 LSB lock

export const CLAUSE_OUTER_MARGIN_X = 900;
export const CLAUSE_Y_CENTERS: readonly [number, number, number] = [148, 216, 284];

export type SlateLayoutMode =
  | 'aligned-rail'
  | 'skewed-refract'
  | 'guillotine-shear'
  | 'periphery-canyon'
  | 'retrograde-east-west'
  | 'centripetal-v';

export interface ClauseTypographySpec {
  readonly fontSizePx: number;
  readonly fontWeight: number;
  readonly letterSpacingEm: number;
  readonly yCenter: number;
  readonly zone: 0 | 1 | 2;
  /** Optional explicit X anchor for asymmetric / retrograde spatial topologies. */
  readonly anchorMode?: 'left' | 'center' | 'right';
  readonly anchorX?: number;
  /** Hand-kern penultimate syllable + trailing period (`다` + `.`) when wide positive tracking is active. */
  readonly tightenTrailingPeriod?: boolean;
  /** Optional per-clause initial vertical displacement in px (default `+5.0px`; signed for upward/downward shear). */
  readonly yStartPx?: number;
  /** Optional per-clause displacement settle duration in seconds (default `0.24s`). */
  readonly moveDurSec?: number;
  /** Optional per-clause retract window override (e.g. Stanza 5 Baton-Pass / Stanza 6 Colophon handoff). */
  readonly retractStart?: number;
  readonly retractEnd?: number;
}

export interface SlateSpec {
  readonly id: string;
  readonly index: number;
  readonly layoutMode: SlateLayoutMode;
  readonly outerMarginX: number;
  readonly pauseAt: number;
  readonly resumeAt: number;
  readonly mStart: number;
  readonly mEnd: number;
  readonly dur: number;
  readonly dIn: number;
  readonly dOut: number;
  readonly retractStart: number;
  readonly retractEnd: number;
  readonly clauses: readonly [string, string, string];
  readonly strikeTimes: readonly [number, number, number];
  readonly clauseSpecs: readonly [ClauseTypographySpec, ClauseTypographySpec, ClauseTypographySpec];
}

export interface ColophonSpec {
  readonly titleKo: string;
  readonly titleEnLeft: string;
  readonly titleEnSlash: string;
  readonly titleEnRight: string;
  readonly titleEn: string;
  readonly year: string;
  readonly stampAt: number;
  readonly wingStart: number;
  readonly wingEnd: number;
  readonly holdStart: number;
  readonly holdEnd: number;
  readonly retractStart: number;
  readonly retractEnd: number;
  readonly y: number;
  /** Unified `2,712px` architectural wing centers (`3240 ± 903`, outer edges `1884 / 4596`). */
  readonly leftX: number;
  readonly centerX: number;
  readonly rightX: number;
}

export const SLATES: readonly SlateSpec[] = [
  {
    id: 'slate-1',
    index: 0,
    layoutMode: 'aligned-rail',
    outerMarginX: 900,
    pauseAt: 0.0,
    resumeAt: 0.0,
    mStart: 0.0,
    mEnd: 8.0,
    dur: 8.0,
    dIn: 0.0,
    dOut: 0.0,
    retractStart: 8.1,
    retractEnd: 8.95,
    strikeTimes: [0.5, 2.0, 3.5],
    clauses: [
      '정답이 매끄러워질수록',
      '머뭇거리던 기억의 모서리는 깎이고,',
      '모든 질문은 하나의 평균에 갇힌다.',
    ],
    clauseSpecs: [
      { fontSizePx: 48, fontWeight: 540, letterSpacingEm: -0.02, yCenter: 216, zone: 0 },
      { fontSizePx: 48, fontWeight: 540, letterSpacingEm: -0.02, yCenter: 216, zone: 1 },
      { fontSizePx: 55, fontWeight: 720, letterSpacingEm: -0.02, yCenter: 216, zone: 2 },
    ],
  },
  {
    id: 'slate-2',
    index: 1,
    layoutMode: 'skewed-refract',
    outerMarginX: 540,
    pauseAt: 13.0,
    resumeAt: 13.0,
    mStart: 21.0,
    mEnd: 29.0,
    dur: 8.0,
    dIn: 0.45,
    dOut: 0.45,
    retractStart: 28.6,
    retractEnd: 29.45,
    strikeTimes: [21.5, 23.0, 25.0],
    clauses: [
      '물음의 각도를 비스듬히 꺾자',
      '익숙한 대답의 바깥을 가로질러',
      '아득히 먼 시간의 지층이 드러난다.',
    ],
    clauseSpecs: [
      { fontSizePx: 52, fontWeight: 680, letterSpacingEm: -0.01, yCenter: 124, zone: 0, anchorMode: 'left', anchorX: 540 },
      { fontSizePx: 48, fontWeight: 540, letterSpacingEm: -0.01, yCenter: 204, zone: 1, anchorMode: 'left', anchorX: 2140 },
      { fontSizePx: 54, fontWeight: 680, letterSpacingEm: 0.03, yCenter: 286, zone: 2, anchorMode: 'right', anchorX: 5980, yStartPx: -8.0, moveDurSec: 0.26 },
    ],
  },
  {
    id: 'slate-3',
    index: 2,
    layoutMode: 'guillotine-shear',
    outerMarginX: 680,
    pauseAt: 43.6,
    resumeAt: 43.6,
    mStart: 59.6,
    mEnd: 67.6,
    dur: 8.0,
    dIn: 0.45,
    dOut: 0.35,
    retractStart: 67.2,
    retractEnd: 68.5,
    strikeTimes: [60.0, 62.0, 64.0],
    clauses: [
      '닫힌 문단은 시선을 한 줄로 묶는다.',
      '완결된 지면의 이음매를 갈라',
      '문장들을 낱개의 숨결로 풀어놓는다.',
    ],
    clauseSpecs: [
      { fontSizePx: 50, fontWeight: 660, letterSpacingEm: -0.03, yCenter: 216, zone: 0, anchorMode: 'left', anchorX: 680 },
      { fontSizePx: 50, fontWeight: 580, letterSpacingEm: 0.0, yCenter: 128, zone: 1, anchorMode: 'center', anchorX: 2880, yStartPx: 88.0, moveDurSec: 0.42 },
      { fontSizePx: 52, fontWeight: 520, letterSpacingEm: 0.07, yCenter: 302, zone: 2, anchorMode: 'right', anchorX: 5840, tightenTrailingPeriod: true, yStartPx: -86.0, moveDurSec: 0.44 },
    ],
  },
  {
    id: 'slate-4',
    index: 3,
    layoutMode: 'periphery-canyon',
    outerMarginX: 540,
    pauseAt: 76.55,
    resumeAt: 78.0,
    mStart: 100.55,
    mEnd: 110.0,
    dur: 9.45,
    dIn: 0.45,
    dOut: 0.45,
    retractStart: 109.35,
    retractEnd: 110.48,
    strikeTimes: [101.0, 102.5, 105.5],
    clauses: [
      '평면의 기록은 거니는 시공간이 되고,',
      '가장 멀리 밀려난 희미한 조각마저',
      '지워지지 않은 채 자리를 지킨다.',
    ],
    clauseSpecs: [
      { fontSizePx: 51, fontWeight: 620, letterSpacingEm: 0.0, yCenter: 282, zone: 0, anchorMode: 'left', anchorX: 540 },
      { fontSizePx: 45, fontWeight: 480, letterSpacingEm: 0.01, yCenter: 138, zone: 1, anchorMode: 'left', anchorX: 2180, yStartPx: 8.0, moveDurSec: 0.26 },
      { fontSizePx: 54, fontWeight: 720, letterSpacingEm: 0.01, yCenter: 232, zone: 2, anchorMode: 'right', anchorX: 6060 },
    ],
  },
  {
    id: 'slate-5',
    index: 4,
    layoutMode: 'retrograde-east-west',
    outerMarginX: 680,
    pauseAt: 149.6,
    resumeAt: 150.0,
    mStart: 181.6,
    mEnd: 190.0,
    dur: 8.4,
    dIn: 0.45,
    dOut: 0.45,
    retractStart: 189.55,
    retractEnd: 190.52,
    strikeTimes: [182.0, 184.0, 185.5],
    clauses: [
      '가장자리의 한 구절에 눈길이 멈추면,',
      '애초에 품었던 목적은 허물어져',
      '처음의 질문마저 흔적 없이 흩어진다.',
    ],
    clauseSpecs: [
      { fontSizePx: 52, fontWeight: 680, letterSpacingEm: 0.0, yCenter: 136, zone: 2, anchorMode: 'right', anchorX: 5960, retractStart: 189.85, retractEnd: 190.52 },
      { fontSizePx: 49, fontWeight: 580, letterSpacingEm: 0.01, yCenter: 216, zone: 1, anchorMode: 'center', anchorX: 3500, retractStart: 189.55, retractEnd: 190.12 },
      { fontSizePx: 51, fontWeight: 500, letterSpacingEm: 0.07, yCenter: 298, zone: 0, anchorMode: 'left', anchorX: 680, tightenTrailingPeriod: true, retractStart: 189.55, retractEnd: 190.12 },
    ],
  },
  {
    id: 'slate-6',
    index: 5,
    layoutMode: 'centripetal-v',
    outerMarginX: 940,
    pauseAt: 200.0,
    resumeAt: 200.0,
    mStart: 240.0,
    mEnd: 256.0,
    dur: 16.0,
    dIn: 0.0,
    dOut: 0.0,
    retractStart: 247.45,
    retractEnd: 248.12,
    strikeTimes: [240.0, 241.5, 243.5],
    clauses: [
      '평균의 바깥에는 답으로 닿지 못한다.',
      '끝내 남겨진 파편 위에서',
      '사람의 다음 질문이 시작된다.',
    ],
    clauseSpecs: [
      { fontSizePx: 50, fontWeight: 620, letterSpacingEm: -0.01, yCenter: 142, zone: 0, anchorMode: 'left', anchorX: 940, retractStart: 247.45, retractEnd: 247.92 },
      { fontSizePx: 46, fontWeight: 500, letterSpacingEm: 0.01, yCenter: 292, zone: 1, anchorMode: 'center', anchorX: 2960, retractStart: 247.45, retractEnd: 247.92 },
      { fontSizePx: 58, fontWeight: 740, letterSpacingEm: 0.01, yCenter: 198, zone: 2, anchorMode: 'right', anchorX: 5580, yStartPx: 9.0, moveDurSec: 0.28, retractStart: 247.45, retractEnd: 248.12 },
    ],
  },
];

export const COLOPHON: ColophonSpec = {
  titleKo: '정렬과 사선',
  titleEnLeft: 'ALIGNED',
  titleEnSlash: '/',
  titleEnRight: 'SKEWED',
  titleEn: 'ALIGNED / SKEWED',
  year: '2026',
  stampAt: 248.0,
  wingStart: COLOPHON_WING_START,
  wingEnd: COLOPHON_WING_END,
  holdStart: COLOPHON_WING_END,
  holdEnd: 253.7,
  retractStart: 253.7,
  retractEnd: 254.2,
  y: 216,
  leftX: 2414, // spans ~2038..2790 (122px inside Zone 0 < 2160; tighter 2,404px architectural lockup >= 400px ink/zone)
  centerX: 3240,
  rightX: 4066, // spans ~3690..4442 (122px inside Zone 2 >= 4320)
};

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

/** Quintic C² smootherstep (`s'(0)=s'(1)=s''(0)=s''(1)=0`). */
export function slateSmootherstep(edge0: number, edge1: number, x: number): number {
  const u = edge1 === edge0 ? (x >= edge1 ? 1 : 0) : clamp01((x - edge0) / (edge1 - edge0));
  return u * u * u * (u * (u * 6 - 15) + 10);
}

/** Returns true if a Hangul syllable begins with the circular initial consonant `ㅇ` (e.g. 익, 아, 완, 애). */
export function hasRoundHangulInitial(text: string): boolean {
  const ch = text.trim().charCodeAt(0);
  if (ch < 0xac00 || ch > 0xd7a3) return false;
  return Math.floor((ch - 0xac00) / 588) === 11;
}

export interface ElementMotionState {
  readonly opacity: number;
  readonly yOff: number;
  readonly settled: boolean;
}

/**
 * Deterministic weighted letterpress / directional shear stamp-in -> pure integer rock-still hold -> opacity-only retract.
 * Supports signed `yStartPx` (e.g. `+44px` upward shear / `-44px` downward shear) and custom `moveDurSec`,
 * with crisp quartic deceleration `1 - (1 - u)^4` locking strictly to `yOff = 0, settled = true` (`transform: none`).
 */
export function evalStampEnvelope(
  tMaster: number,
  stampAt: number,
  retractStart: number,
  retractEnd: number,
  yStartPx = PRESS_Y_OFFSET_PX,
  moveDurSec = PRESS_Y_DUR,
): ElementMotionState {
  if (tMaster < stampAt || tMaster >= retractEnd) {
    return { opacity: 0, yOff: 0, settled: true };
  }
  if (tMaster >= retractStart) {
    const op = 1 - slateSmootherstep(retractStart, retractEnd, tMaster);
    return { opacity: op, yOff: 0, settled: true };
  }
  const dt = tMaster - stampAt;
  const dur = Math.max(1e-6, moveDurSec);
  const opDur = Math.min(PRESS_OP_DUR, dur);
  if (dt >= dur - 1e-6) {
    return { opacity: 1, yOff: 0, settled: true };
  }
  const uY = clamp01(dt / dur);
  const yOff = yStartPx * Math.pow(1 - uY, 4);
  const uOp = clamp01(dt / opDur);
  const opacity = uOp >= 1 ? 1 : 1 - Math.pow(1 - uOp, 2.4);
  return { opacity, yOff, settled: false };
}

export const evalClauseEnvelope = evalStampEnvelope;

export interface ApparatusMotionState {
  readonly progress: number;
  readonly opacity: number;
  readonly settled: boolean;
}

/**
 * Deterministic 6-frame SVG fine-press stroke draw -> rock-still (`progress === 1, offset === 0`) -> opacity-only retract.
 */
export function evalApparatusEnvelope(
  tMaster: number,
  stampAt: number,
  retractStart: number,
  retractEnd: number,
  targetOpacity = 1.0,
): ApparatusMotionState {
  if (tMaster < stampAt || tMaster >= retractEnd) {
    return { progress: 0, opacity: 0, settled: true };
  }
  if (tMaster >= retractStart) {
    const op = (1 - slateSmootherstep(retractStart, retractEnd, tMaster)) * targetOpacity;
    return { progress: 1, opacity: op, settled: true };
  }
  const dt = tMaster - stampAt;
  if (dt >= APPARATUS_DRAW_DUR - 1e-6) {
    return { progress: 1, opacity: targetOpacity, settled: true };
  }
  const u = clamp01(dt / APPARATUS_DRAW_DUR);
  const drawProg = 1 - Math.pow(1 - u, 3);
  const op = Math.min(1, u / 0.65) * targetOpacity;
  return { progress: drawProg, opacity: op, settled: false };
}

export type ApparatusEaseMode = 'cubic-out' | 'smootherstep';
export type ApparatusShiftEase = 'smootherstep' | 'quartic-out';

export interface ApparatusWindowOpts {
  readonly targetOpacity?: number;
  readonly easeMode?: ApparatusEaseMode;
  readonly dxFrom?: number;
  readonly dyFrom?: number;
  readonly shiftEnd?: number;
  readonly shiftEase?: ApparatusShiftEase;
}

export interface ApparatusWindowMotionState {
  readonly progress: number;
  readonly opacity: number;
  readonly dx: number;
  readonly dy: number;
  readonly settled: boolean;
}

/**
 * Causal-window SVG apparatus envelope (`[drawStart, drawEnd]` + optional physical shift `{ dxFrom, dyFrom, shiftEnd }`).
 * Locks 100% (`settled === true`, `progress === 1`, `dx === 0`, `dy === 0`) once `tMaster >= max(drawEnd, shiftEnd)`.
 */
export function evalApparatusWindowEnvelope(
  tMaster: number,
  drawStart: number,
  drawEnd: number,
  retractStart: number,
  retractEnd: number,
  opts?: ApparatusWindowOpts,
): ApparatusWindowMotionState {
  const targetOpacity = opts?.targetOpacity ?? 1.0;
  if (tMaster < drawStart || tMaster >= retractEnd) {
    return { progress: 0, opacity: 0, dx: 0, dy: 0, settled: true };
  }
  if (tMaster >= retractStart) {
    const op = (1 - slateSmootherstep(retractStart, retractEnd, tMaster)) * targetOpacity;
    return { progress: 1, opacity: op, dx: 0, dy: 0, settled: true };
  }
  const shiftEnd = opts?.shiftEnd ?? drawEnd;
  const settleAt = Math.max(drawEnd, shiftEnd);
  if (tMaster >= settleAt - 1e-6) {
    return { progress: 1, opacity: targetOpacity, dx: 0, dy: 0, settled: true };
  }

  const drawDur = Math.max(1e-6, drawEnd - drawStart);
  const uDraw = clamp01((tMaster - drawStart) / drawDur);
  const easeMode = opts?.easeMode ?? 'cubic-out';
  const progress =
    uDraw >= 1
      ? 1
      : easeMode === 'smootherstep'
        ? slateSmootherstep(0, 1, uDraw)
        : 1 - Math.pow(1 - uDraw, 3);

  const opDur = Math.min(0.14, drawDur * 0.65);
  const uOp = opDur <= 1e-6 ? 1 : clamp01((tMaster - drawStart) / opDur);
  const opacity = (uOp >= 1 ? 1 : 1 - Math.pow(1 - uOp, 2.0)) * targetOpacity;

  const dxFrom = opts?.dxFrom ?? 0;
  const dyFrom = opts?.dyFrom ?? 0;
  let dx = 0;
  let dy = 0;
  if (dxFrom !== 0 || dyFrom !== 0) {
    const shiftDur = Math.max(1e-6, shiftEnd - drawStart);
    const uShift = clamp01((tMaster - drawStart) / shiftDur);
    const rem =
      uShift >= 1
        ? 0
        : opts?.shiftEase === 'quartic-out'
          ? Math.pow(1 - uShift, 4)
          : 1 - slateSmootherstep(0, 1, uShift);
    dx = dxFrom * rem;
    dy = dyFrom * rem;
  }

  return { progress, opacity, dx, dy, settled: false };
}

export interface MasterClockMapping {
  readonly tMaster: number;
  readonly tInner: number;
  readonly activeSlateIdx: number;
  readonly slateLocalT: number;
  readonly extraWashAlpha: number;
}

/**
 * Pure piecewise-linear master -> inner clock mapper (`dt_inner / dt_master === 1.0` in main body, `=== 0.0` in slates).
 */
export function mapMasterToInnerClock(tMasterRaw: number): MasterClockMapping {
  let tMaster = ((tMasterRaw % DURATION) + DURATION) % DURATION;
  if (tMaster >= DURATION || !Number.isFinite(tMaster)) tMaster = 0;

  for (let k = 0; k < SLATES.length; k++) {
    const sl = SLATES[k]!;
    if (tMaster >= sl.mStart && tMaster < sl.mEnd) {
      return {
        tMaster,
        tInner: sl.pauseAt,
        activeSlateIdx: k,
        slateLocalT: tMaster - sl.mStart,
        extraWashAlpha: 1.0,
      };
    }

    const next = SLATES[k + 1];
    if (next && tMaster >= sl.mEnd && tMaster < next.mStart) {
      const tInner = sl.resumeAt + (tMaster - sl.mEnd);
      let extraWashAlpha = 0;
      if (sl.dOut > 0 && tInner < sl.resumeAt + sl.dOut) {
        const wOut = 1 - slateSmootherstep(sl.resumeAt, sl.resumeAt + sl.dOut, tInner);
        if (wOut > extraWashAlpha) extraWashAlpha = wOut;
      }
      if (next.dIn > 0 && tInner > next.pauseAt - next.dIn) {
        const wIn = slateSmootherstep(next.pauseAt - next.dIn, next.pauseAt, tInner);
        if (wIn > extraWashAlpha) extraWashAlpha = wIn;
      }
      return {
        tMaster,
        tInner,
        activeSlateIdx: -1,
        slateLocalT: 0,
        extraWashAlpha,
      };
    }
  }

  return {
    tMaster,
    tInner: INNER_DURATION,
    activeSlateIdx: SLATES.length - 1,
    slateLocalT: Math.max(0, tMaster - SLATES[SLATES.length - 1]!.mStart),
    extraWashAlpha: 1.0,
  };
}

/**
 * Inverse mapping from inner main-body timestamp `tInner ∈ (0, 200)` to exhibition master timestamp `tMaster`.
 */
export function mapInnerToMasterClock(tInner: number): number {
  if (tInner <= 13.0) return tInner + 8.0;
  if (tInner <= 43.6) return tInner + 16.0;
  if (tInner <= 76.55) return tInner + 24.0;
  if (tInner <= 149.6) return tInner + 32.0;
  return tInner + 40.0;
}
