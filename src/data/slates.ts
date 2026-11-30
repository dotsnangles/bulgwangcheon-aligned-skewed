/**
 * 6-Stanza Single-Line Poetic Essay Intertitles & Fine-Press Title Colophon (`v2.1 — Round 2 Master`)
 *
 * Pure deterministic clock mapping between the `256.0s` (`128 bars @ 120 BPM = 7,680 frames @ 30fps`)
 * exhibition master clock and the zero-regression `200.0s` (`100 bars = 6,000 frames`) inner main body.
 *
 * Invariants:
 *   - Unit slope (`dt_inner / dt_master === 1.0`) across all 5 main-body segments.
 *   - Zero slope (`dt_inner / dt_master === 0.0`) inside all 6 pure-white slate holds.
 *   - Separate `pauseAt` / `resumeAt` on `slate-4` (`76.55 -> 78.00`) and `slate-5` (`149.60 -> 150.00`)
 *     preserve exact `120 BPM` bar phase (`+8, +16, +24, +32, +40s`) while eliminating dark static gaps.
 *   - 6-frame letterpress impression (`PRESS_Y_DUR = 0.20s`, `PRESS_OP_DUR = 0.18s`, `PRESS_Y_OFFSET_PX = 3.5px`)
 *     followed by pure integer-pixel `transform: none` rock-still hold (`0 LSB` across parallel GPU workers).
 */

export const INNER_DURATION = 200.0;
export const DURATION = 256.0; // 128 bars @ 120 BPM = 7,680 frames @ 30fps

export const CLAUSE_STAGGER = 1.0; // 1.00s (2 beats @ 120 BPM) between West -> Center -> East clauses
export const PRESS_Y_DUR = 0.20; // 6 frames @ 30fps weighted letterpress drop
export const PRESS_OP_DUR = 0.18; // 5.4 frames @ 30fps deliberate ink emergence
export const PRESS_Y_OFFSET_PX = 3.5; // +3.5px -> 0px crisp letterpress impression

export const CLAUSE_OUTER_MARGIN_X = 820; // Symmetric M_L = M_R = 820px -> dynamic equal gaps Gap_12 === Gap_23
export const CLAUSE_Y_CENTERS: readonly [number, number, number] = [148, 216, 284]; // ±68px (~2.0° architectural skew)

export interface SlateSpec {
  readonly id: string;
  readonly index: number;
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
}

export interface ColophonSpec {
  readonly titleKo: string;
  readonly titleEnLeft: string;
  readonly titleEnSlash: string;
  readonly titleEnRight: string;
  readonly titleEn: string;
  readonly year: string;
  readonly stampAt: number;
  readonly holdStart: number;
  readonly holdEnd: number;
  readonly retractStart: number;
  readonly retractEnd: number;
  readonly y: number;
  readonly leftX: number;
  readonly centerX: number;
  readonly rightX: number;
}

export const SLATES: readonly SlateSpec[] = [
  {
    id: 'slate-1',
    index: 0,
    pauseAt: 0.0,
    resumeAt: 0.0,
    mStart: 0.0,
    mEnd: 8.0,
    dur: 8.0,
    dIn: 0.0,
    dOut: 0.0,
    retractStart: 6.75,
    retractEnd: 7.2,
    strikeTimes: [0.5, 1.5, 2.5],
    clauses: [
      '정답이 매끄러워질수록',
      '머뭇거리던 기억의 모서리는 깎이고,',
      '모든 질문은 하나의 평균에 갇힌다.',
    ],
  },
  {
    id: 'slate-2',
    index: 1,
    pauseAt: 13.0,
    resumeAt: 13.0,
    mStart: 21.0,
    mEnd: 29.0,
    dur: 8.0,
    dIn: 0.4,
    dOut: 0.45,
    retractStart: 27.75,
    retractEnd: 28.2,
    strikeTimes: [21.5, 22.5, 23.5],
    clauses: [
      '물음의 각도를 비스듬히 꺾자',
      '익숙한 대답의 바깥을 가로질러',
      '아득히 먼 시간의 지층이 드러난다.',
    ],
  },
  {
    id: 'slate-3',
    index: 2,
    pauseAt: 43.6,
    resumeAt: 43.6,
    mStart: 59.6,
    mEnd: 67.6,
    dur: 8.0,
    dIn: 0.5,
    dOut: 0.4,
    retractStart: 66.35,
    retractEnd: 66.8,
    strikeTimes: [60.0, 61.0, 62.0],
    clauses: [
      '닫힌 문단은 시선을 한 줄로 묶는다.',
      '완결된 지면의 이음매를 갈라',
      '문장들을 낱개의 숨결로 풀어놓는다.',
    ],
  },
  {
    id: 'slate-4',
    index: 3,
    pauseAt: 76.55,
    resumeAt: 78.0,
    mStart: 100.55,
    mEnd: 110.0,
    dur: 9.45,
    dIn: 0.55,
    dOut: 0.5,
    retractStart: 108.55,
    retractEnd: 109.0,
    strikeTimes: [101.0, 102.0, 103.0],
    clauses: [
      '평면의 기록은 거니는 시공간이 되고,',
      '가장 멀리 밀려난 희미한 조각마저',
      '지워지지 않은 채 자리를 지킨다.',
    ],
  },
  {
    id: 'slate-5',
    index: 4,
    pauseAt: 149.6,
    resumeAt: 150.0,
    mStart: 181.6,
    mEnd: 190.0,
    dur: 8.4,
    dIn: 0.55,
    dOut: 0.55,
    retractStart: 188.75,
    retractEnd: 189.2,
    strikeTimes: [182.0, 183.0, 184.0],
    clauses: [
      '가장자리의 한 구절에 눈길이 멈추면,',
      '애초에 품었던 목적은 허물어져',
      '처음의 질문마저 흔적 없이 흩어진다.',
    ],
  },
  {
    id: 'slate-6',
    index: 5,
    pauseAt: 200.0,
    resumeAt: 200.0,
    mStart: 240.0,
    mEnd: 256.0,
    dur: 16.0,
    dIn: 0.0,
    dOut: 0.0,
    retractStart: 246.6,
    retractEnd: 247.05,
    strikeTimes: [240.0, 241.0, 242.0],
    clauses: [
      '평균의 바깥에는 답으로 닿지 못한다.',
      '끝내 남겨진 파편 위에서',
      '사람의 다음 질문이 시작된다.',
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
  stampAt: 248.5,
  holdStart: 248.7,
  holdEnd: 253.7,
  retractStart: 253.7,
  retractEnd: 254.2,
  y: 216,
  leftX: 1360,
  centerX: 3240,
  rightX: 5120,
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
 * Deterministic 6-frame weighted letterpress stamp-in -> pure integer rock-still hold -> opacity-only retract.
 */
export function evalStampEnvelope(
  tMaster: number,
  stampAt: number,
  retractStart: number,
  retractEnd: number,
): ElementMotionState {
  if (tMaster < stampAt || tMaster >= retractEnd) {
    return { opacity: 0, yOff: 0, settled: true };
  }
  if (tMaster >= retractStart) {
    const op = 1 - slateSmootherstep(retractStart, retractEnd, tMaster);
    return { opacity: op, yOff: 0, settled: true };
  }
  const dt = tMaster - stampAt;
  if (dt >= PRESS_Y_DUR) {
    return { opacity: 1, yOff: 0, settled: true };
  }
  const uY = clamp01(dt / PRESS_Y_DUR);
  const yOff = PRESS_Y_OFFSET_PX * Math.pow(1 - uY, 4);
  const uOp = clamp01(dt / PRESS_OP_DUR);
  const opacity = uOp >= 1 ? 1 : 1 - Math.pow(1 - uOp, 2.4);
  return { opacity, yOff, settled: false };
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
