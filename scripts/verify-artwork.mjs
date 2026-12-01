#!/usr/bin/env node
/**
 * Quantitative Museum-Grade Artwork Integrity & 7,560-Frame Kinematic Verifier
 * (`scripts/verify-artwork.mjs` — 252.0s / 126-Bar / G1~G9 Master Gate Suite)
 *
 * Evaluates 9 strict gates in Headless Chromium (`6480 × 432`, `/?raw=1` + Studio `1440 × 960`):
 *   - G1 (Deterministic Purity): 12 mapped main-body timestamps across `0..252s` (`max_abs_diff === 0 LSB`) + all `<img>` decoded.
 *   - G2 (2D/3D Zero Collision & Sanctuary):
 *       `press@M(7.5)`, `press@M(8.8)` (`>= 12px` formula clearance & `clip-path: none`),
 *       `page@M(50.5)`, `spectrum2D@M(65/70/75) (+20px barcode)`, `reading2D`, `meaning2D`, `orbit2D` (`0` AABB overlaps)
 *       + `sphere3D` (`0` central `.orbit-center-sanctuary` intrusions) + 5 pure-white canyons + 3D foreground + COS badges.
 *   - G3 (Pure-White Ground, `rgain=0.90` White-Point & Zero-Sticker Typography):
 *       Mean pure-white (`>= 245`) `>= 78%` + `/?raw=1&rgain=0.90` `RGB(255,255,255)` ground
 *       + floating typography (`backgroundColor === rgba(0,0,0,0)` & `boxShadow === none`).
 *   - G4 (Zero Chrome/HUD, 504-Timestamp Simultaneous Plate Disjointness & 3-Band Cosine Scan):
 *       Zero UI/HUD/PL.04 + `0.0s..251.5s` (`0.5s` step, `504` timestamps) DOM `<img>` + `<canvas>` simultaneous duplicate plates `=== 0`
 *       + `24/24` unique `Gen1+Gen2 Skewed` plates + `Act II.2` cosine arcs rendered across Upper (`Y<150`), Mid (`150..280`), Lower (`Y>280`).
 *   - G5 (30m Full-Span Active & Symmetric Pure-White Loop):
 *       13 mapped timestamps 3-zone active & `|corr| < 0.85` + `0.00s, 0.35s, 251.20s, 251.967s` pure white `100.00%` + loop (`0.0s` vs `251.967s`) `0 LSB`.
 *   - G6 (Zero-Freeze Full + Left/Right Archipelago Guard):
 *       16 mapped intervals `>= 5,000 px` + archipelago Left (`X<1650`) `>= 2,000 px` & Right (`X>5900`) `>= 1,500 px`.
 *   - G7 (Physical Bezel Safe Envelope): 16 mapped timestamps all visible elements strictly within `Y ∈ [20px, 410px]`.
 *   - G8 (7,560-Frame Kinematic Smoothness, Cold Webfont Race & 60fps Studio):
 *       1) `f = 0..7559` (`dt = 1/30s`): `.frag` chatter reversals `=== 0`, `.frag` `|Δop| > 0.20` `=== 0`,
 *          `.monolith-card` overlapping `z-index` flips `=== 0`, `getFocusX(t)` step `<= 12.0 px/frame` (incl. loop wrap).
 *       2) Cold network (`.woff2` delayed `150ms`) on `/?pause=1`: `history` 1-cycle rewind Y step `<= 2.5 px` (discontinuity `<= 1.0 px`)
 *          + Studio (`1440×960`) 30-frame avg render time in `Helix3D` & `Sphere3D` `<= 18.5 ms` (`>= 54 fps`).
 *   - G9 (6-Stanza Poetic Essay Slates & Fine-Press Colophon — 7 Sub-Checks):
 *       1) Webfont glyph completeness (`0` fallback: offline `.woff2` cmap + `fvar` `wght` + browser `document.fonts.check`)
 *       2) Zero underlay bleed (`100.00% RGB(255,255,255)` / `0 LSB` when `.essay-slate-layer` is hidden during all 6 slate holds)
 *       3) 3-zone active & non-duplicated (`>= 800 px` per zone & `|corr| < 0.25` for 6 stanzas + 3-wing colophon pixel render at `249.5s`)
 *       4) Rock-Still hold (`1.0s` delta `=== 0 px / 0 LSB` across all 6 stanzas `mStart+3.2 vs mStart+4.2` & colophon `248.5 vs 249.5`)
 *       5) Single-line & safe envelope (`Y ∈ [64, 368]`, `X ∈ [240, 6240]`, all 18 clauses `height <= 95px`, `0` AABB collisions)
 *       6) Pure carbon ink & zero-sticker/zero-filter + `?rgain=0.90` pure white `RGB(255,255,255)` preservation
 *       7) Exact `120 BPM` (`0.50s`) downbeat strike phase assertion across all 18 clauses & colophon (`< 1e-6` + live DOM probe)
 */

import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { chromium } from 'playwright';
import {
  DURATION,
  ensureBinaryInstalled,
  ensureChromiumInstalled,
  ensureDistBuilt,
  parseCliArgs,
  ROOT_DIR,
  STAGE_H,
  STAGE_W,
  startDistServer,
} from './lib/render-common.mjs';

const FRAME_PIXELS = STAGE_W * STAGE_H;
const FRAME_BYTES = FRAME_PIXELS * 3;
const TOTAL_FRAMES = Math.round(DURATION * 30);

const SLATES_SPEC = [
  {
    id: 'slate-1',
    layoutMode: 'aligned-rail',
    pauseAt: 0.0,
    resumeAt: 0.0,
    mStart: 0.0,
    mEnd: 8.0,
    dur: 8.0,
    retractStart: 8.1,
    retractEnd: 8.95,
    strikes: [0.5, 2.0, 3.5],
    moveDurs: [0.24, 0.24, 0.24],
    clauses: [
      '정답이 매끄러워질수록',
      '머뭇거리던 기억의 모서리는 깎이고,',
      '모든 질문은 하나의 평균에 갇힌다.',
    ],
  },
  {
    id: 'slate-2',
    layoutMode: 'skewed-refract',
    pauseAt: 13.0,
    resumeAt: 13.0,
    mStart: 21.0,
    mEnd: 29.0,
    dur: 8.0,
    retractStart: 28.6,
    retractEnd: 29.45,
    strikes: [21.5, 23.0, 25.0],
    moveDurs: [0.24, 0.24, 0.26],
    clauses: [
      '물음의 각도를 비스듬히 꺾자',
      '익숙한 대답의 바깥을 가로질러',
      '아득히 먼 시간의 지층이 드러난다.',
    ],
  },
  {
    id: 'slate-3',
    layoutMode: 'guillotine-shear',
    pauseAt: 43.6,
    resumeAt: 43.6,
    mStart: 59.6,
    mEnd: 67.6,
    dur: 8.0,
    retractStart: 67.2,
    retractEnd: 68.5,
    strikes: [60.0, 62.0, 64.0],
    moveDurs: [0.24, 0.42, 0.44],
    clauses: [
      '닫힌 문단은 시선을 한 줄로 묶는다.',
      '완결된 지면의 이음매를 갈라',
      '문장들을 낱개의 숨결로 풀어놓는다.',
    ],
  },
  {
    id: 'slate-4',
    layoutMode: 'periphery-canyon',
    pauseAt: 76.55,
    resumeAt: 78.0,
    mStart: 100.55,
    mEnd: 110.0,
    dur: 9.45,
    retractStart: 109.35,
    retractEnd: 110.48,
    strikes: [101.0, 102.5, 105.5],
    moveDurs: [0.24, 0.26, 0.24],
    clauses: [
      '평면의 기록은 거니는 시공간이 되고,',
      '가장 멀리 밀려난 희미한 조각마저',
      '지워지지 않은 채 자리를 지킨다.',
    ],
  },
  {
    id: 'slate-5',
    layoutMode: 'retrograde-east-west',
    pauseAt: 149.6,
    resumeAt: 150.0,
    mStart: 181.6,
    mEnd: 190.0,
    dur: 8.4,
    retractStart: 189.55,
    retractEnd: 190.52,
    strikes: [182.0, 184.0, 185.5],
    moveDurs: [0.24, 0.24, 0.24],
    clauses: [
      '가장자리의 한 구절에 눈길이 멈추면,',
      '애초에 품었던 목적은 허물어져',
      '처음의 질문마저 흔적 없이 흩어진다.',
    ],
  },
  {
    id: 'slate-6',
    layoutMode: 'centripetal-v',
    pauseAt: 200.0,
    resumeAt: 200.0,
    mStart: 240.0,
    mEnd: 256.0,
    dur: 16.0,
    retractStart: 247.45,
    retractEnd: 248.12,
    strikes: [240.0, 241.5, 243.5],
    moveDurs: [0.24, 0.24, 0.28],
    clauses: [
      '평균의 바깥에는 답으로 닿지 못한다.',
      '끝내 남겨진 파편 위에서',
      '사람의 다음 질문이 시작된다.',
    ],
  },
];

const COLOPHON_SPEC = {
  titleKo: '정렬과 사선',
  titleEn: 'ALIGNED / SKEWED',
  year: '2026',
  stampAt: 248.0,
  wingEnd: 249.45,
  holdA: 249.8,
  holdB: 250.8,
  stillT: 251.0,
  retractStart: 253.7,
  retractEnd: 254.2,
};

function mapInnerToMaster(tInner) {
  if (tInner <= 13.0) return Number((tInner + 8.0).toFixed(6));
  if (tInner <= 43.6) return Number((tInner + 16.0).toFixed(6));
  if (tInner <= 76.55) return Number((tInner + 24.0).toFixed(6));
  if (tInner <= 149.6) return Number((tInner + 32.0).toFixed(6));
  return Number((tInner + 40.0).toFixed(6));
}

function verifyOfflineFontCmaps() {
  const serifPath = path.join(ROOT_DIR, 'public/fonts/NotoSerifKR-Variable.woff2');
  const monoPath = path.join(ROOT_DIR, 'public/fonts/JetBrainsMono-Variable.woff2');
  const koreanRequired =
    SLATES_SPEC.flatMap((s) => s.clauses).join('') +
    `${COLOPHON_SPEC.titleKo}${COLOPHON_SPEC.titleEn}${COLOPHON_SPEC.year}`;
  const monoRequired = `${COLOPHON_SPEC.titleEn} ${COLOPHON_SPEC.year}`;

  const pyScript = `
import json, sys
from fontTools.ttLib import TTFont

serif_path, mono_path, ko_req, mono_req = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
sf = TTFont(serif_path)
scmap = sf.getBestCmap()
sfvar = {a.axisTag: [a.minValue, a.maxValue] for a in sf['fvar'].axes} if 'fvar' in sf else {}
ko_missing = sorted({ch for ch in ko_req if not ch.isspace() and ord(ch) not in scmap})

mf = TTFont(mono_path)
mcmap = mf.getBestCmap()
mono_missing = sorted({ch for ch in mono_req if not ch.isspace() and ord(ch) not in mcmap})

print(json.dumps({
    "serifGlyphs": len(sf.getGlyphOrder()),
    "serifWght": sfvar.get("wght"),
    "koMissing": ko_missing,
    "monoMissing": mono_missing,
}, ensure_ascii=False))
`;

  const res = spawnSync(
    'uv',
    ['run', '--with', 'fonttools', '--with', 'brotli', 'python', '-c', pyScript, serifPath, monoPath, koreanRequired, monoRequired],
    { encoding: 'utf-8', cwd: ROOT_DIR },
  );
  if (res.status !== 0) {
    return {
      ok: false,
      error: (res.stderr || res.stdout || 'uv fonttools failed').trim(),
      koMissing: ['<tool-error>'],
      monoMissing: ['<tool-error>'],
    };
  }
  const parsed = JSON.parse(res.stdout.trim());
  const wghtOk =
    Array.isArray(parsed.serifWght) && parsed.serifWght[0] <= 200 && parsed.serifWght[1] >= 900;
  return {
    ok: parsed.koMissing.length === 0 && parsed.monoMissing.length === 0 && wghtOk,
    ...parsed,
    wghtOk,
  };
}

function decodePngToRgb24(pngBuffer) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      'ffmpeg',
      ['-v', 'error', '-f', 'image2pipe', '-vcodec', 'png', '-i', 'pipe:0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'],
      { stdio: ['pipe', 'pipe', 'pipe'] },
    );
    const chunks = [];
    let total = 0;
    let stderr = '';
    proc.stdout.on('data', (c) => {
      chunks.push(c);
      total += c.length;
    });
    proc.stderr.on('data', (d) => {
      stderr += d.toString();
    });
    proc.on('error', reject);
    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`ffmpeg PNG decode failed (${code}): ${stderr.trim()}`));
        return;
      }
      const out = Buffer.concat(chunks, total);
      if (out.length !== FRAME_BYTES) {
        reject(new Error(`Unexpected RGB24 byte length: ${out.length} !== ${FRAME_BYTES}`));
      }
      resolve(out);
    });
    proc.stdin.end(pngBuffer);
  });
}

function maxAbsDiffBuffers(bufA, bufB) {
  let maxDiff = 0;
  for (let i = 0; i < bufA.length; i++) {
    const d = Math.abs(bufA[i] - bufB[i]);
    if (d > maxDiff) maxDiff = d;
  }
  return maxDiff;
}

function countChangedPixels(bufA, bufB, threshold = 6, minX = 0, maxX = STAGE_W) {
  let changed = 0;
  for (let y = 0; y < STAGE_H; y++) {
    const rowOff = y * STAGE_W;
    for (let x = minX; x < maxX; x++) {
      const i = (rowOff + x) * 3;
      const dR = Math.abs(bufA[i] - bufB[i]);
      const dG = Math.abs(bufA[i + 1] - bufB[i + 1]);
      const dB = Math.abs(bufA[i + 2] - bufB[i + 2]);
      if (dR >= threshold || dG >= threshold || dB >= threshold) {
        changed++;
      }
    }
  }
  return changed;
}

function computeWhiteRatioPct(rgb, minVal = 245) {
  let whiteCount = 0;
  for (let i = 0; i < FRAME_BYTES; i += 3) {
    if (rgb[i] >= minVal && rgb[i + 1] >= minVal && rgb[i + 2] >= minVal) {
      whiteCount++;
    }
  }
  return (whiteCount / FRAME_PIXELS) * 100;
}

function countCrimsonByVerticalBands(rgb) {
  let upper = 0;
  let mid = 0;
  let lower = 0;
  for (let y = 0; y < STAGE_H; y++) {
    const rowOff = y * STAGE_W;
    for (let x = 0; x < STAGE_W; x++) {
      const i = (rowOff + x) * 3;
      if (rgb[i] >= 195 && rgb[i + 1] <= 60 && rgb[i + 2] <= 60) {
        if (y < 150) upper++;
        else if (y <= 280) mid++;
        else lower++;
      }
    }
  }
  return { upper, mid, lower };
}

function analyzeThreeZones(rgb) {
  const zoneW = STAGE_W / 3;
  const zoneLen = zoneW * STAGE_H;
  const z0 = new Float64Array(zoneLen);
  const z1 = new Float64Array(zoneLen);
  const z2 = new Float64Array(zoneLen);
  let ink0 = 0;
  let ink1 = 0;
  let ink2 = 0;

  for (let y = 0; y < STAGE_H; y++) {
    const rowOff = y * STAGE_W;
    const zRow = y * zoneW;
    for (let x = 0; x < zoneW; x++) {
      const i0 = (rowOff + x) * 3;
      const i1 = (rowOff + zoneW + x) * 3;
      const i2 = (rowOff + zoneW * 2 + x) * 3;

      const g0 = 0.299 * rgb[i0] + 0.587 * rgb[i0 + 1] + 0.114 * rgb[i0 + 2];
      const g1 = 0.299 * rgb[i1] + 0.587 * rgb[i1 + 1] + 0.114 * rgb[i1 + 2];
      const g2 = 0.299 * rgb[i2] + 0.587 * rgb[i2 + 1] + 0.114 * rgb[i2 + 2];

      z0[zRow + x] = g0;
      z1[zRow + x] = g1;
      z2[zRow + x] = g2;

      if (g0 < 240) ink0++;
      if (g1 < 240) ink1++;
      if (g2 < 240) ink2++;
    }
  }

  const pearson = (a, b) => {
    let sumA = 0;
    let sumB = 0;
    for (let i = 0; i < a.length; i++) {
      sumA += a[i];
      sumB += b[i];
    }
    const meanA = sumA / a.length;
    const meanB = sumB / b.length;
    let num = 0;
    let denA = 0;
    let denB = 0;
    for (let i = 0; i < a.length; i++) {
      const da = a[i] - meanA;
      const db = b[i] - meanB;
      num += da * db;
      denA += da * da;
      denB += db * db;
    }
    const den = Math.sqrt(denA * denB);
    return den < 1e-9 ? 0 : num / den;
  };

  return {
    ink: [ink0, ink1, ink2],
    corr01: pearson(z0, z1),
    corr12: pearson(z1, z2),
  };
}

async function captureRgbAt(page, t) {
  await page.evaluate((sec) => window.renderAt(sec), t);
  const png = await page.screenshot({ type: 'png', timeout: 0 });
  return decodePngToRgb24(png);
}

async function main() {
  const { flags } = parseCliArgs(process.argv.slice(2));
  const skipBuild = flags['skip-build'] === true || flags['skip-build'] === '1';

  ensureBinaryInstalled('ffmpeg', 'brew install ffmpeg');
  ensureChromiumInstalled(chromium);
  ensureDistBuilt({ skipBuild });

  const server = await startDistServer();
  let browser = null;

  const gates = [];

  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        '--enable-webgl',
        '--ignore-gpu-blocklist',
        '--disable-background-timer-throttling',
        '--disable-renderer-backgrounding',
        '--disable-backgrounding-occluded-windows',
      ],
    });
    const context = await browser.newContext({
      viewport: { width: STAGE_W, height: STAGE_H },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const url = `${server.origin}/?raw=1`;
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(() => window.motionReady);

    // Cross-assert browser `window.mapInnerToMaster` agrees with verifier `mapInnerToMaster`
    const mapParityOk = await page.evaluate((pairs) => {
      if (typeof window.mapInnerToMaster !== 'function') return false;
      return pairs.every(([ti, expected]) => Math.abs(window.mapInnerToMaster(ti) - expected) < 1e-6);
    }, [
      [7.5, mapInnerToMaster(7.5)],
      [28.0, mapInnerToMaster(28.0)],
      [56.0, mapInnerToMaster(56.0)],
      [94.5, mapInnerToMaster(94.5)],
      [144.0, mapInnerToMaster(144.0)],
      [182.0, mapInnerToMaster(182.0)],
    ]);
    if (!mapParityOk) {
      throw new Error('window.mapInnerToMaster 가 노출되지 않았거나 검증기 매핑과 불일치합니다.');
    }

    console.log('\n================================================================================================');
    console.log(` 〈정렬과 사선 (Aligned / Skewed)〉 — ${DURATION.toFixed(1)}s (${TOTAL_FRAMES}f) 9대 정량 & 운동학 무결성 검증 (G1~G9)`);
    console.log('================================================================================================');

    // -------------------------------------------------------------------------
    // G1: Deterministic Purity (`max_abs_diff === 0 LSB` across 12 mapped timestamps + all `<img>` decoded)
    // -------------------------------------------------------------------------
    const g1InnerTimes = [7.5, 15.6, 28.0, 45.2, 50.5, 68.5, 82.5, 94.5, 108.5, 133.0, 144.0, 182.0];
    const g1Times = g1InnerTimes.map(mapInnerToMaster);
    const forwardBufs = new Map();
    for (const t of g1Times) {
      forwardBufs.set(t, await captureRgbAt(page, t));
    }

    const scrambledInner = [144.0, 28.0, 182.0, 7.5, 108.5, 45.2, 133.0, 68.5, 15.6, 94.5, 50.5, 82.5];
    const scrambledTimes = scrambledInner.map(mapInnerToMaster);
    let g1MaxDiff = 0;
    const g1DiffNotes = [];
    for (const t of scrambledTimes) {
      const scrBuf = await captureRgbAt(page, t);
      const diff = maxAbsDiffBuffers(forwardBufs.get(t), scrBuf);
      if (diff > 0) g1DiffNotes.push(`t=${t}s:${diff}LSB`);
      if (diff > g1MaxDiff) g1MaxDiff = diff;
    }
    if (g1DiffNotes.length > 0) {
      console.error('  [G1 시점별 오차]:', g1DiffNotes.join(', '));
    }

    const imgCheck = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const broken = imgs.filter((im) => !im.complete || im.naturalWidth <= 0).map((im) => im.src);
      return { total: imgs.length, brokenCount: broken.length, broken };
    });

    const g1Pass = g1MaxDiff === 0 && imgCheck.total > 0 && imgCheck.brokenCount === 0;
    gates.push({
      id: 'G1 (결정론적 순수성)',
      passed: g1Pass,
      detail: `12시점 max_abs_diff = ${g1MaxDiff} LSB · decoded <img> = ${imgCheck.total - imgCheck.brokenCount}/${imgCheck.total}`,
    });

    // -------------------------------------------------------------------------
    // G2: 2D Settled Views Zero Collision + `press@M(8.8)` Formula Clearance + `sphere3D@M(144.0)` Sanctuary
    // -------------------------------------------------------------------------
    const g2Specs = [
      {
        name: 'press',
        t: 7.5,
        selector: '.press-hero-query, .press-memory-line, .press-formula-stamp',
        minOp: 0.25,
        barcodePad: 0,
      },
      {
        name: 'page',
        t: 50.5,
        selector: '.frag, .spread-hero-slot',
        minOp: 0.25,
        barcodePad: 0,
      },
      { name: 'spectrum2D', t: 65.0, selector: '.frag', minOp: 0.05, barcodePad: 20 },
      { name: 'spectrum2D', t: 70.0, selector: '.frag', minOp: 0.05, barcodePad: 20 },
      { name: 'spectrum2D', t: 75.0, selector: '.frag', minOp: 0.05, barcodePad: 20 },
      { name: 'reading2D', t: 80.5, selector: '.frag', minOp: 0.25, barcodePad: 0 },
      { name: 'reading2D', t: 82.5, selector: '.frag', minOp: 0.25, barcodePad: 0 },
      { name: 'reading2D', t: 84.5, selector: '.frag', minOp: 0.25, barcodePad: 0 },
      { name: 'reading2D', t: 86.0, selector: '.frag', minOp: 0.25, barcodePad: 0 },
      { name: 'meaning2D', t: 106.5, selector: '.frag', minOp: 0.25, barcodePad: 0 },
      { name: 'meaning2D', t: 108.5, selector: '.frag', minOp: 0.25, barcodePad: 0 },
      { name: 'orbit2D', t: 130.5, selector: '.frag, .orbit-center-sanctuary', minOp: 0.25, barcodePad: 0 },
      { name: 'orbit2D', t: 133.0, selector: '.frag, .orbit-center-sanctuary', minOp: 0.25, barcodePad: 0 },
      { name: 'orbit2D', t: 135.5, selector: '.frag, .orbit-center-sanctuary', minOp: 0.25, barcodePad: 0 },
      { name: 'orbit2D', t: 137.2, selector: '.frag, .orbit-center-sanctuary', minOp: 0.25, barcodePad: 0 },
      { name: 'act4Bg', t: 155.0, selector: '.frag', minOp: 0.05, barcodePad: 0 },
      { name: 'act4Bg', t: 160.5, selector: '.frag', minOp: 0.05, barcodePad: 0 },
    ];

    let g2TotalCollisions = 0;
    const g2Details = [];

    for (const sp of g2Specs) {
      await page.evaluate((sec) => window.renderAt(sec), mapInnerToMaster(sp.t));
      const res = await page.evaluate(
        ({ selector, minOp, barcodePad }) => {
          const nodes = Array.from(document.querySelectorAll(selector));
          const boxes = [];
          for (const el of nodes) {
            let effOp = 1.0;
            let cur = el;
            while (cur && cur instanceof HTMLElement) {
              const cs = window.getComputedStyle(cur);
              effOp *= parseFloat(cs.opacity || '1');
              if (cs.display === 'none' || cs.visibility === 'hidden') {
                effOp = 0;
                break;
              }
              cur = cur.parentElement;
            }
            if (effOp < minOp) continue;
            const r = el.getBoundingClientRect();
            if (r.width <= 0.5 || r.height <= 0.5) continue;
            if (r.right < 0 || r.left > 6480) continue;
            const extraBottom = barcodePad > 0 && el.classList.contains('frag') ? barcodePad : 0;
            boxes.push({
              text: (el.textContent || el.className || '').trim().slice(0, 22),
              left: r.left,
              top: r.top,
              right: r.right,
              bottom: r.bottom + extraBottom,
            });
          }

          const collisions = [];
          for (let i = 0; i < boxes.length; i++) {
            const a = boxes[i];
            for (let j = i + 1; j < boxes.length; j++) {
              const b = boxes[j];
              const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
              const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
              if (ox > 0.5 && oy > 0.5) {
                collisions.push(`"${a.text}" <-> "${b.text}" (${ox.toFixed(1)}x${oy.toFixed(1)}px)`);
              }
            }
          }
          return { visibleCount: boxes.length, collisionCount: collisions.length, samples: collisions.slice(0, 5) };
        },
        { selector: sp.selector, minOp: sp.minOp, barcodePad: sp.barcodePad },
      );

      g2TotalCollisions += res.collisionCount;
      g2Details.push(`${sp.name}@${sp.t}s:${res.collisionCount}`);
      if (res.collisionCount > 0) {
        console.error(`  [G2 충돌 상세 - ${sp.name}@${sp.t}s]:`, res.samples);
      }
    }

    // Check `press@M(8.8)` formula clearance (`>= 12px`) & `clip-path: none`
    await page.evaluate((sec) => window.renderAt(sec), mapInnerToMaster(8.8));
    const press88Check = await page.evaluate(() => {
      const upCp = window.getComputedStyle(document.querySelector('.press-clip-upper')).clipPath;
      const loCp = window.getComputedStyle(document.querySelector('.press-clip-lower')).clipPath;
      const fEl = document.querySelector('.press-formula-stamp');
      const fOp = parseFloat(window.getComputedStyle(fEl).opacity || '0');
      const fRect = fEl.getBoundingClientRect();
      let minFormulaGap = Infinity;
      for (const el of document.querySelectorAll('.press-memory-line')) {
        const cs = window.getComputedStyle(el);
        if (parseFloat(cs.opacity || '0') < 0.1) continue;
        const r = el.getBoundingClientRect();
        if (r.right < fRect.left || r.left > fRect.right) continue;
        const gap = r.bottom <= fRect.top ? fRect.top - r.bottom : r.top - fRect.bottom;
        if (gap < minFormulaGap) minFormulaGap = gap;
      }
      return {
        clipUsed: upCp !== 'none' || loCp !== 'none',
        formulaOp: fOp,
        minFormulaGap,
      };
    });

    // Check `sphere3D` & `orbit2D ↔ sphere3D` transitions across 9 mapped timestamps for central `.orbit-center-sanctuary` intrusion (`=== 0`)
    const sanctTimes = [129.5, 133.0, 138.8, 139.2, 140.0, 144.0, 147.8, 148.4, 149.0];
    let totalSanctIntrusions = 0;
    const sanctIntrusionSamples = [];
    for (const st of sanctTimes) {
      await page.evaluate((sec) => window.renderAt(sec), mapInnerToMaster(st));
      const sRes = await page.evaluate(() => {
        const sanct = document.querySelector('.orbit-center-sanctuary');
        const sanctOp = parseFloat(window.getComputedStyle(sanct).opacity || '0');
        if (sanctOp < 0.1) return { sanctOp, intrusionCount: 0, samples: [] };
        const sRect = sanct.getBoundingClientRect();
        const pad = 3;
        const intrusions = [];
        for (const el of document.querySelectorAll('.frag')) {
          const op = parseFloat(window.getComputedStyle(el).opacity || '0');
          if (op < 0.12) continue;
          const r = el.getBoundingClientRect();
          const ox = Math.min(r.right, sRect.right + pad) - Math.max(r.left, sRect.left - pad);
          const oy = Math.min(r.bottom, sRect.bottom + pad) - Math.max(r.top, sRect.top - pad);
          if (ox > 0.5 && oy > 0.5) {
            intrusions.push(`"${(el.textContent || '').trim().slice(0, 18)}" (${ox.toFixed(1)}x${oy.toFixed(1)})`);
          }
        }
        return { sanctOp, intrusionCount: intrusions.length, samples: intrusions.slice(0, 4) };
      });
      totalSanctIntrusions += sRes.intrusionCount;
      if (sRes.intrusionCount > 0) {
        sanctIntrusionSamples.push(`t=${st}s:${sRes.samples.join(',')}`);
      }
    }

    // Check 5 Pure-White Silence Canyons (`meaning2D@M(108.5)`: 6 Star Clusters separated by 5 `304px` Canyons, `0` `.frag` intrusions!)
    await page.evaluate((sec) => window.renderAt(sec), mapInnerToMaster(108.5));
    const canyonCheck = await page.evaluate(() => {
      const canyonCores = [
        [896, 1120],
        [2012, 2236],
        [3128, 3352],
        [4244, 4468],
        [5360, 5584],
      ];
      const hits = [];
      for (const el of document.querySelectorAll('.frag')) {
        const op = parseFloat(window.getComputedStyle(el).opacity || '0');
        if (op < 0.05) continue;
        const r = el.getBoundingClientRect();
        for (let cIdx = 0; cIdx < canyonCores.length; cIdx++) {
          const [cL, cR] = canyonCores[cIdx];
          if (r.right > cL && r.left < cR) {
            hits.push(`canyon#${cIdx + 1}:"${(el.textContent || '').trim().slice(0, 16)}"[${r.left.toFixed(0)}..${r.right.toFixed(0)}]`);
          }
        }
      }
      return { count: hits.length, samples: hits.slice(0, 5) };
    });

    // Check 3D Foreground Lattice Zero-Collision (`helix3D`/`sphere3D` `effOp >= 0.45`, `cloud3D` `effOp >= 0.25`!)
    const fg3DSpecs = [
      { name: 'helix3D', t: 90.5, minOp: 0.45 },
      { name: 'helix3D', t: 94.5, minOp: 0.45 },
      { name: 'helix3D', t: 98.5, minOp: 0.45 },
      { name: 'cloud3D', t: 116.0, minOp: 0.25 },
      { name: 'cloud3D', t: 120.5, minOp: 0.25 },
      { name: 'cloud3D', t: 125.0, minOp: 0.25 },
      { name: 'sphere3D', t: 141.5, minOp: 0.45 },
      { name: 'sphere3D', t: 144.0, minOp: 0.45 },
      { name: 'sphere3D', t: 146.5, minOp: 0.45 },
      { name: 'sphere3D', t: 148.5, minOp: 0.45 },
      { name: 'sphereToAct4', t: 149.5, minOp: 0.45 },
      { name: 'act4Resonant', t: 151.8, minOp: 0.45 },
    ];
    let total3DFgCollisions = 0;
    const fg3DNotes = [];
    for (const fsp of fg3DSpecs) {
      await page.evaluate((sec) => window.renderAt(sec), mapInnerToMaster(fsp.t));
      const cRes = await page.evaluate((minOp) => {
        const boxes = [];
        for (const el of document.querySelectorAll('.frag')) {
          const op = parseFloat(window.getComputedStyle(el).opacity || '0');
          if (op < minOp) continue;
          const r = el.getBoundingClientRect();
          if (r.width <= 0.5 || r.height <= 0.5 || r.right < 0 || r.left > 6480) continue;
          boxes.push({
            text: (el.textContent || '').trim().slice(0, 18),
            left: r.left,
            top: r.top,
            right: r.right,
            bottom: r.bottom,
          });
        }
        const cols = [];
        for (let i = 0; i < boxes.length; i++) {
          const a = boxes[i];
          for (let j = i + 1; j < boxes.length; j++) {
            const b = boxes[j];
            const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (ox > 0.5 && oy > 0.5) {
              cols.push(`"${a.text}"<->"${b.text}"(${ox.toFixed(1)}x${oy.toFixed(1)})`);
            }
          }
        }
        return { count: cols.length, samples: cols.slice(0, 5) };
      }, fsp.minOp);
      total3DFgCollisions += cRes.count;
      if (cRes.count > 0) {
        fg3DNotes.push(`${fsp.name}@${fsp.t}s:${cRes.count}[${cRes.samples.join(',')}]`);
      }
    }

    // Check Active `COS` Badge Sanctuary Zero-Collision (`65.8, 68.5, 71.2, 74.0s`, mapped via `M`)
    const cosWaveTimes = [65.8, 68.5, 71.2, 74.0];
    let totalCosBadgeCollisions = 0;
    const cosBadgeNotes = [];
    for (const ct of cosWaveTimes) {
      await page.evaluate((sec) => window.renderAt(sec), mapInnerToMaster(ct));
      const bRes = await page.evaluate(() => {
        const stage = document.querySelector('.motion-stage');
        const raw = stage?.dataset.activeCosineBoxes || '';
        const cosBoxes = raw
          .split(';')
          .filter(Boolean)
          .map((s) => {
            const [l, t, r, b] = s.split(',').map(Number);
            return { left: l, top: t, right: r, bottom: b };
          });
        const hits = [];
        for (const el of document.querySelectorAll('.frag')) {
          const op = parseFloat(window.getComputedStyle(el).opacity || '0');
          if (op < 0.05) continue;
          const r = el.getBoundingClientRect();
          for (const cb of cosBoxes) {
            const ox = Math.min(r.right, cb.right) - Math.max(r.left, cb.left);
            const oy = Math.min(r.bottom, cb.bottom) - Math.max(r.top, cb.top);
            if (ox > 0.5 && oy > 0.5) {
              hits.push(`"${(el.textContent || '').trim().slice(0, 16)}"(${ox.toFixed(1)}x${oy.toFixed(1)})`);
            }
          }
        }
        return { badgeCount: cosBoxes.length, collisionCount: hits.length, samples: hits.slice(0, 4) };
      });
      if (bRes.badgeCount === 0) {
        totalCosBadgeCollisions += 1;
        cosBadgeNotes.push(`t=${ct}s:no_badges`);
      } else if (bRes.collisionCount > 0) {
        totalCosBadgeCollisions += bRes.collisionCount;
        cosBadgeNotes.push(`t=${ct}s:${bRes.samples.join(',')}`);
      }
    }

    const g2PressOk = !press88Check.clipUsed && press88Check.formulaOp >= 0.85 && press88Check.minFormulaGap >= 12.0;
    const g2SphereOk =
      totalSanctIntrusions === 0 &&
      total3DFgCollisions === 0 &&
      totalCosBadgeCollisions === 0 &&
      canyonCheck.count === 0;
    if (!g2PressOk) console.error('  [G2 press@8.8s 결함]:', press88Check);
    if (canyonCheck.count > 0) console.error('  [G2 5대 순백 협곡 침범]:', canyonCheck.samples);
    if (totalSanctIntrusions > 0) console.error('  [G2 중앙 성소 침범]:', sanctIntrusionSamples);
    if (total3DFgCollisions > 0) console.error('  [G2 3D 전면 충돌]:', fg3DNotes);
    if (totalCosBadgeCollisions > 0) console.error('  [G2 COS 배지 충돌]:', cosBadgeNotes);

    gates.push({
      id: 'G2 (2D/3D무충돌·6성단5협곡·COS)',
      passed: g2TotalCollisions === 0 && g2PressOk && g2SphereOk,
      detail: `${g2Details.join(' · ')} · 5협곡침범=${canyonCheck.count} · 3D전면충돌=${total3DFgCollisions} · 9시점성소침범=${totalSanctIntrusions} · COS배지충돌=${totalCosBadgeCollisions} · press@8.8s=${press88Check.minFormulaGap.toFixed(1)}px`,
    });

    // -------------------------------------------------------------------------
    // G3: Pure-White Ground (`>= 78%`), `rgain=0.90` White-Point & Zero-Sticker Floating Text
    // -------------------------------------------------------------------------
    const g3InnerTimes = [6.0, 15.6, 28.0, 50.5, 68.5, 82.5, 94.5, 108.5, 121.0, 133.0, 144.0, 154.0, 182.0];
    const g3Times = g3InnerTimes.map(mapInnerToMaster);
    const whitePcts = [];
    const cachedRgb = new Map(forwardBufs);
    const getOrCapture = async (t) => {
      if (!cachedRgb.has(t)) {
        cachedRgb.set(t, await captureRgbAt(page, t));
      }
      return cachedRgb.get(t);
    };

    for (const t of g3Times) {
      const rgb = await getOrCapture(t);
      whitePcts.push(computeWhiteRatioPct(rgb));
    }
    const meanWhitePct = whitePcts.reduce((a, b) => a + b, 0) / whitePcts.length;
    const minWhitePct = Math.min(...whitePcts);

    const rgainPage = await context.newPage();
    await rgainPage.goto(`${server.origin}/?raw=1&rgain=0.90`, { waitUntil: 'load', timeout: 60000 });
    await rgainPage.evaluate(() => window.motionReady);
    const rgainMeanBuf = await captureRgbAt(rgainPage, mapInnerToMaster(108.5));
    const rgainPure255Pct = computeWhiteRatioPct(rgainMeanBuf, 255);
    const canyonOff = (216 * STAGE_W + 1004) * 3;
    const canyonRgb = [rgainMeanBuf[canyonOff], rgainMeanBuf[canyonOff + 1], rgainMeanBuf[canyonOff + 2]];

    // Capture rgain=0.90 frames for G9 slate & colophon white-point check while rgainPage is open!
    const rgainSlate1Buf = await captureRgbAt(rgainPage, 5.5);
    const rgainColophonBuf = await captureRgbAt(rgainPage, COLOPHON_SPEC.stillT);
    await rgainPage.close();

    // Verify zero opaque rectangular white stickers on floating text across active moments
    const stickerCheck = await page.evaluate(() => {
      const checkInnerTimes = [28.0, 108.5, 133.0, 154.0, 160.5, 167.5];
      const selectors =
        '.orbit-center-sanctuary, .awakened-sentence, .fault-shard, .gale-wind-banner, .periphery-num-tag, .station-meta-col, .frag:not(.is-img)';
      const bad = [];
      for (const ti of checkInnerTimes) {
        const tm = window.mapInnerToMaster(ti);
        window.renderAt(tm);
        for (const el of document.querySelectorAll(selectors)) {
          const cs = window.getComputedStyle(el);
          if (parseFloat(cs.opacity || '0') < 0.05) continue;
          const bg = cs.backgroundColor.replace(/\s+/g, '');
          const bs = cs.boxShadow;
          if (bg !== 'rgba(0,0,0,0)' && bg !== 'transparent') {
            bad.push(`${el.className}@${ti}s bg=${cs.backgroundColor}`);
            if (bad.length >= 6) return { count: bad.length, samples: bad };
          }
          if (bs !== 'none') {
            bad.push(`${el.className}@${ti}s shadow=${bs}`);
            if (bad.length >= 6) return { count: bad.length, samples: bad };
          }
        }
      }
      return { count: bad.length, samples: bad };
    });

    const rgainWhiteOk =
      canyonRgb[0] === 255 && canyonRgb[1] === 255 && canyonRgb[2] === 255 && rgainPure255Pct >= 75.0;
    if (stickerCheck.count > 0) console.error('  [G3 흰 스티커 잔존]:', stickerCheck.samples);

    gates.push({
      id: 'G3 (순백·화이트·무스티커)',
      passed: meanWhitePct >= 78.0 && rgainWhiteOk && stickerCheck.count === 0,
      detail: `평균 순백=${meanWhitePct.toFixed(2)}% (최소 ${minWhitePct.toFixed(2)}%) · rgain=0.90 RGB(${canyonRgb.join(',')}) · 부유텍스트 스티커=${stickerCheck.count}건`,
    });

    // -------------------------------------------------------------------------
    // G4: Zero Chrome/HUD + `0.0s..251.5s` (`504` Timestamps) Simultaneous Plate Disjointness
    //     + `24/24` Unique Skewed Plates + `Act II.2` 3-Band Cosine Caliper Verification!
    // -------------------------------------------------------------------------
    const forbiddenStrings = [
      '←',
      '↻',
      '0.14 + 0.86',
      '6480×432',
      '6480x432',
      'ACT I',
      'BEAT ',
      'ORIGIN NUCLEUS',
      'RE-ASK',
      '1024-DIM · SCAN',
      'PL.04',
      '0.0 s',
      '30.0 s',
    ];
    const g4StepCount = Math.round(DURATION * 2); // 504 steps (`0.0s .. 251.5s`)

    const g4Sweep = await page.evaluate(
      ({ forbidden, stepCount }) => {
        const stage = document.querySelector('.motion-stage') || document.body;
        let uiViolations = 0;
        const uiSamples = [];
        let dupFrames = 0;
        const dupSamples = [];
        let pl04Hits = 0;

        const allImgs = Array.from(stage.querySelectorAll('img'));

        for (let step = 0; step < stepCount; step++) {
          const t = step * 0.5;
          window.renderAt(t);

          if (step % 25 === 0) {
            const controls = stage.querySelectorAll('button, input, select, textarea').length;
            const txt = stage.textContent || '';
            const hits = forbidden.filter((f) => txt.includes(f));
            if (controls + hits.length > 0) {
              uiViolations += controls + hits.length;
              if (uiSamples.length < 4) uiSamples.push(`t=${t}s:[${hits.join(',')}]`);
            }
          }

          const fadeEl = stage.querySelector('.stage-fade');
          const washOp = fadeEl ? parseFloat(fadeEl.style.opacity || '0') : 0;
          if (washOp >= 0.995) continue;

          const visiblePlates = [];

          for (const img of allImgs) {
            let effOp = 1.0 - washOp;
            let cur = img;
            while (cur && cur !== stage && cur instanceof HTMLElement) {
              if (cur.style.display === 'none' || cur.style.visibility === 'hidden') {
                effOp = 0;
                break;
              }
              const inlineOp = cur.style.opacity;
              if (inlineOp !== '') {
                effOp *= parseFloat(inlineOp);
              }
              if (effOp < 0.05) break;
              cur = cur.parentElement;
            }
            if (effOp < 0.05) continue;
            const r = img.getBoundingClientRect();
            if (r.width <= 1 || r.height <= 1 || r.right <= 0 || r.left >= 6480 || r.bottom <= 0 || r.top >= 432) {
              continue;
            }
            const pid = img.dataset.plate || ((img.getAttribute('src') || '').match(/plate-\d+/)?.[0] ?? '');
            if (pid) visiblePlates.push(pid);
          }

          const canvasStr = stage.dataset.activeCanvasPlates || '';
          if (canvasStr) {
            for (const pid of canvasStr.split(',')) {
              if (pid) visiblePlates.push(pid);
            }
          }

          if (visiblePlates.includes('plate-04')) pl04Hits++;
          const seen = new Set();
          const dupsHere = [];
          for (const p of visiblePlates) {
            if (seen.has(p)) dupsHere.push(p);
            seen.add(p);
          }
          if (dupsHere.length > 0) {
            dupFrames++;
            if (dupSamples.length < 6) {
              dupSamples.push(`t=${t.toFixed(1)}s:[${Array.from(new Set(dupsHere)).join(',')}]`);
            }
          }
        }

        // Audit 24 Skewed cards (`Gen1` 12 + `Gen2` 12 = `24/24` unique) + `0` Aligned reuse
        const cards = Array.from(stage.querySelectorAll('.monolith-card'));
        const g1Aligned = [];
        const g2Aligned = [];
        const g1Skewed = [];
        const g2Skewed = [];
        for (const c of cards) {
          const gen = c.dataset.gen;
          const grp = c.dataset.group;
          const pid = c.dataset.plate || '';
          if (gen === '1' && grp === 'aligned') g1Aligned.push(pid);
          if (gen === '2' && grp === 'aligned') g2Aligned.push(pid);
          if (gen === '1' && grp === 'skewed') g1Skewed.push(pid);
          if (gen === '2' && grp === 'skewed') g2Skewed.push(pid);
        }
        const all24SkewedUnique = new Set([...g1Skewed, ...g2Skewed]).size;
        const g1AlignedUnique = new Set(g1Aligned).size;
        const g2AlignedUnique = new Set(g2Aligned).size;

        // Check cosine caliper bands across all 4 waves (mapped inner -> master)
        const waveTestTimes = [65.8, 68.5, 71.2, 74.0];
        const waveBands = waveTestTimes.map((wt) => {
          window.renderAt(window.mapInnerToMaster(wt));
          return stage.dataset.activeCosineBands || '';
        });

        return {
          uiViolations,
          uiSamples,
          dupFrames,
          dupSamples,
          pl04Hits,
          all24SkewedUnique,
          g1AlignedUnique,
          g2AlignedUnique,
          waveBands,
        };
      },
      { forbidden: forbiddenStrings, stepCount: g4StepCount },
    );

    const cosRgb68 = await getOrCapture(mapInnerToMaster(68.5));
    const cosRgb65 = await getOrCapture(mapInnerToMaster(65.8));
    const bands68 = countCrimsonByVerticalBands(cosRgb68);
    const bands65 = countCrimsonByVerticalBands(cosRgb65);
    const cosineThreeBandPixelsOk =
      Math.max(bands65.upper, bands68.upper) >= 400 &&
      Math.max(bands65.mid, bands68.mid) >= 400 &&
      Math.max(bands65.lower, bands68.lower) >= 400 &&
      g4Sweep.waveBands.every((b) => b === 'lower,mid,upper');

    const g4Pass =
      g4Sweep.uiViolations === 0 &&
      g4Sweep.dupFrames === 0 &&
      g4Sweep.pl04Hits === 0 &&
      g4Sweep.all24SkewedUnique === 24 &&
      g4Sweep.g1AlignedUnique === 6 &&
      g4Sweep.g2AlignedUnique === 6 &&
      cosineThreeBandPixelsOk;

    if (!g4Pass) {
      console.error('  [G4 상세]:', { g4Sweep, bands65, bands68 });
    }

    gates.push({
      id: `G4 (${g4StepCount}시점 무중복·3대역스캔)`,
      passed: g4Pass,
      detail: `HUD=0 · ${g4StepCount}시점 동시중복=${g4Sweep.dupFrames}건 · Skewed고유=${g4Sweep.all24SkewedUnique}/24 · 코사인3대역 픽셀(상${bands68.upper}/중${bands68.mid}/하${bands68.lower})`,
    });

    // -------------------------------------------------------------------------
    // G5: `252.0s` 13-Timestamp 3-Zone Active (`|corr| < 0.85`)
    //     + Symmetric Pure-White (`0.00s, 0.35s, 251.20s, 251.967s` === `100.00%`) + Loop `0 LSB`
    // -------------------------------------------------------------------------
    const g5InnerTimes = [1.65, 7.5, 15.6, 28.0, 45.8, 50.5, 68.5, 82.5, 94.5, 108.5, 121.0, 144.0, 182.0];
    const g5Times = g5InnerTimes.map(mapInnerToMaster);
    let g5AllActive = true;
    let g5MaxCorr = 0;
    const g5FailNotes = [];

    for (const t of g5Times) {
      const rgb = await getOrCapture(t);
      const z = analyzeThreeZones(rgb);
      const activeHere = z.ink[0] >= 500 && z.ink[1] >= 500 && z.ink[2] >= 500;
      const maxC = Math.max(Math.abs(z.corr01), Math.abs(z.corr12));
      if (maxC > g5MaxCorr) g5MaxCorr = maxC;
      if (!activeHere || maxC >= 0.85) {
        g5AllActive = false;
        g5FailNotes.push(`t=${t}s ink=[${z.ink.join(',')}] corr=(${z.corr01.toFixed(3)}, ${z.corr12.toFixed(3)})`);
      }
    }

    const loopStartBuf = await getOrCapture(0.0);
    const start035Buf = await getOrCapture(0.35);
    const endTailBuf = await getOrCapture(254.25);
    const loopEndBuf = await getOrCapture(255.967);
    const white000Pct = computeWhiteRatioPct(loopStartBuf, 255);
    const white035Pct = computeWhiteRatioPct(start035Buf, 255);
    const whiteTailPct = computeWhiteRatioPct(endTailBuf, 255);
    const whiteEndPct = computeWhiteRatioPct(loopEndBuf, 255);
    const loopMaxDiff = maxAbsDiffBuffers(loopStartBuf, loopEndBuf);

    const g5Pass =
      g5AllActive &&
      g5MaxCorr < 0.85 &&
      white000Pct === 100 &&
      white035Pct === 100 &&
      whiteTailPct === 100 &&
      whiteEndPct === 100 &&
      loopMaxDiff === 0;
    gates.push({
      id: 'G5 (30m 전폭 & 양단 순백 루프)',
      passed: g5Pass,
      detail:
        g5FailNotes.length > 0
          ? g5FailNotes.join(' | ')
          : `13시점 3권역 활성 · |corr|=${g5MaxCorr.toFixed(3)} · 순백(0s=${white000Pct.toFixed(2)}%/0.35s=${white035Pct.toFixed(2)}%/254.25s=${whiteTailPct.toFixed(2)}%/255.967s=${whiteEndPct.toFixed(2)}%) · 루프=${loopMaxDiff} LSB`,
    });

    // -------------------------------------------------------------------------
    // G6: `252.0s` 16-Interval Zero-Freeze + Left (`X<1650`) & Right (`X>5900`) Archipelago Guard
    // -------------------------------------------------------------------------
    const g6InnerTimes = [6, 14, 24, 34, 44, 54, 67, 81, 93, 107, 120, 143, 154, 166, 177, 187];
    const partialGuardTimes = new Set([24, 34, 177, 187]);
    let g6MinChanged = Infinity;
    let g6MinLeft = Infinity;
    let g6MinRight = Infinity;
    const g6FailNotes = [];

    for (const ti of g6InnerTimes) {
      const tA = mapInnerToMaster(ti);
      const tB = mapInnerToMaster(ti + 1.0);
      const bufA = await getOrCapture(tA);
      const bufB = await getOrCapture(tB);
      const changed = countChangedPixels(bufA, bufB, 6, 0, STAGE_W);
      if (changed < g6MinChanged) g6MinChanged = changed;
      if (changed < 5000) {
        g6FailNotes.push(`${ti}->${ti + 1}s 전체:${changed}px`);
      }

      if (partialGuardTimes.has(ti)) {
        const leftChanged = countChangedPixels(bufA, bufB, 6, 0, 1650);
        const rightChanged = countChangedPixels(bufA, bufB, 6, 5900, STAGE_W);
        if (leftChanged < g6MinLeft) g6MinLeft = leftChanged;
        if (rightChanged < g6MinRight) g6MinRight = rightChanged;
        if (leftChanged < 2000) {
          g6FailNotes.push(`${ti}->${ti + 1}s 좌권역:${leftChanged}px(<2000)`);
        }
        if (rightChanged < 1500) {
          g6FailNotes.push(`${ti}->${ti + 1}s 우권역:${rightChanged}px(<1500)`);
        }
      }
    }

    gates.push({
      id: 'G6 (16구간 전폭·좌우 유영)',
      passed: g6FailNotes.length === 0,
      detail:
        g6FailNotes.length === 0
          ? `16구간 최소 전체=${g6MinChanged.toLocaleString('en-US')}px · 좌권역(X<1650)=${g6MinLeft.toLocaleString('en-US')}px · 우권역(X>5900)=${g6MinRight.toLocaleString('en-US')}px`
          : `정지 감지: ${g6FailNotes.join(', ')}`,
    });

    // -------------------------------------------------------------------------
    // G7: Physical Bezel Vertical Safety Envelope (`rect.top >= 20`, `rect.bottom <= 410`)
    // -------------------------------------------------------------------------
    const g7InnerTimes = [7.5, 8.8, 15.6, 24.0, 34.0, 45.5, 50.5, 56.5, 68.5, 82.5, 94.5, 108.5, 133.0, 144.0, 160.5, 182.0];
    const g7Selector =
      '.press-hero-query, .press-memory-line, .press-formula-stamp, .datum-query-anchor, .prism-gate-label, .monolith-card, .station-beacon, .spread-hero-slot, .frag, .orbit-center-sanctuary, .periphery-num-tag, .awakened-sentence, .fault-shard, .gale-wind-banner';
    let g7TotalViolations = 0;
    let g7MinTop = Infinity;
    let g7MaxBottom = -Infinity;
    const g7FailSamples = [];

    for (const ti of g7InnerTimes) {
      await page.evaluate((sec) => window.renderAt(sec), mapInnerToMaster(ti));
      const bRes = await page.evaluate((selector) => {
        const nodes = Array.from(document.querySelectorAll(selector));
        const violations = [];
        let minT = Infinity;
        let maxB = -Infinity;

        for (const el of nodes) {
          let effOp = 1.0;
          let cur = el;
          while (cur && cur instanceof HTMLElement) {
            const cs = window.getComputedStyle(cur);
            effOp *= parseFloat(cs.opacity || '1');
            if (cs.display === 'none' || cs.visibility === 'hidden') {
              effOp = 0;
              break;
            }
            cur = cur.parentElement;
          }
          if (effOp < 0.20) continue;
          const r = el.getBoundingClientRect();
          if (r.width <= 0.5 || r.height <= 0.5) continue;
          if (r.right < 0 || r.left > 6480) continue;

          if (r.top < minT) minT = r.top;
          if (r.bottom > maxB) maxB = r.bottom;
          if (r.top < 20.0 || r.bottom > 410.0) {
            violations.push(
              `"${(el.textContent || el.className || '').trim().slice(0, 20)}" [${r.top.toFixed(1)}..${r.bottom.toFixed(1)}]`,
            );
          }
        }
        return { violations, minT, maxB };
      }, g7Selector);

      if (bRes.minT < g7MinTop) g7MinTop = bRes.minT;
      if (bRes.maxB > g7MaxBottom) g7MaxBottom = bRes.maxB;
      if (bRes.violations.length > 0) {
        g7TotalViolations += bRes.violations.length;
        g7FailSamples.push(`t=${ti}s: ${bRes.violations.slice(0, 3).join(', ')}`);
      }
    }

    gates.push({
      id: 'G7 (물리 베젤 안전여백)',
      passed: g7TotalViolations === 0,
      detail:
        g7TotalViolations === 0
          ? `16시점 전 요소 Y ∈ [${g7MinTop.toFixed(1)}px, ${g7MaxBottom.toFixed(1)}px] (기준 [20, 410], 침범 0건)`
          : g7FailSamples.join(' | '),
    });

    // -------------------------------------------------------------------------
    // G8: 7,560-Frame Kinematic Continuity + Cold `.woff2` (`150ms`) History Race + Studio `60fps`
    // -------------------------------------------------------------------------
    console.log(` [G8] ${TOTAL_FRAMES.toLocaleString('en-US')}프레임(0..${TOTAL_FRAMES - 1}) 전수 운동학 연속성 스캔 및 콜드 웹폰트·60fps 계측 중...`);

    const kinematicScan = await page.evaluate(({ totalFrames, slates, colSpec }) => {
      const dt = 1 / 30;
      const fragEls = Array.from(document.querySelectorAll('.frag'));
      const cardEls = Array.from(document.querySelectorAll('.monolith-card'));
      const nF = fragEls.length;
      const nC = cardEls.length;

      const prev2X = new Float64Array(nF);
      const prev2Y = new Float64Array(nF);
      const prev2Op = new Float64Array(nF);
      const prev1X = new Float64Array(nF);
      const prev1Y = new Float64Array(nF);
      const prev1Op = new Float64Array(nF);

      const prevCardOp = new Float64Array(nC);
      const prevCardZ = new Int32Array(nC);
      const prevCardL = new Float64Array(nC);
      const prevCardR = new Float64Array(nC);
      const prevCardT = new Float64Array(nC);
      const prevCardB = new Float64Array(nC);

      const curCardOp = new Float64Array(nC);
      const curCardZ = new Int32Array(nC);
      const curCardL = new Float64Array(nC);
      const curCardR = new Float64Array(nC);
      const curCardT = new Float64Array(nC);
      const curCardB = new Float64Array(nC);

      let chatterReversals = 0;
      let opacityJumps = 0;
      let maxFragDeltaOp = 0;
      let cardZFlips = 0;
      let maxMainFocusStep = 0;
      let maxVisibleSlateFocusStep = 0;
      let maxSlateFocusStep = 0;
      const sampleErrors = [];

      const M = window.mapInnerToMaster;
      const g1CardStart = M(18.4);
      const g1Slate3Start = 59.6;
      const g1Slate3End = 67.6;
      const g1CardEnd = M(44.1);
      const g2CardStart = M(171.4);
      const g2CardEnd = M(199.5);

      const fadeEl = document.querySelector('.stage-fade');
      const focusFn = window.getFocusX || (() => 3240);
      let prevFocus = focusFn(0);
      let prevWashOp = 1.0;

      const isVisibleSlateInterval = (tSec) => {
        for (const sl of slates) {
          if (tSec >= sl.strikes[0] && tSec <= sl.retractStart) return true;
        }
        return tSec >= colSpec.stampAt && tSec <= colSpec.retractEnd;
      };

      const parseTranslate = (tr) => {
        if (!tr || tr.startsWith('translate3d(-9999')) return null;
        const p0 = tr.indexOf('(');
        if (p0 < 0) return null;
        const c1 = tr.indexOf(',', p0);
        const c2 = tr.indexOf(',', c1 + 1);
        if (c1 < 0 || c2 < 0) return null;
        const x = parseFloat(tr.slice(p0 + 1, c1));
        const y = parseFloat(tr.slice(c1 + 1, c2));
        return Number.isFinite(x) && Number.isFinite(y) ? [x, y] : null;
      };

      for (let f = 0; f < totalFrames; f++) {
        const t = f * dt;
        window.renderAt(t);

        const curFocus = focusFn(t);
        const curWashOp = fadeEl ? parseFloat(fadeEl.style.opacity || '0') : 0;
        if (f > 0) {
          const df = Math.abs(curFocus - prevFocus);
          if (curWashOp < 0.999 && prevWashOp < 0.999) {
            if (df > maxMainFocusStep) maxMainFocusStep = df;
          } else if (isVisibleSlateInterval(t)) {
            if (df > maxVisibleSlateFocusStep) maxVisibleSlateFocusStep = df;
          } else {
            if (df > maxSlateFocusStep) maxSlateFocusStep = df;
          }
        }
        prevFocus = curFocus;
        prevWashOp = curWashOp;

        const stageVis = Math.max(0, 1 - curWashOp);
        if (curWashOp >= 0.999) {
          // Stage world is 100% masked by pure-white curtain (`0%` visible): reset `.frag` & card history
          // so hidden `pauseAt -> resumeAt` jumps on `slate-4`/`slate-5` never report phantom jumps.
          prev1Op.fill(0);
          prev2Op.fill(0);
          prevCardOp.fill(0);
          continue;
        }

        // 1) `.frag` kinematic continuity (effective screen opacity = `fragOp * (1 - fadeWash)`)
        for (let i = 0; i < nF; i++) {
          const el = fragEls[i];
          const op = parseFloat(el.style.opacity || '0') * stageVis;
          let x = prev1X[i];
          let y = prev1Y[i];
          if (op > 0.004) {
            const xy = parseTranslate(el.style.transform);
            if (xy) {
              x = xy[0];
              y = xy[1];
            }
          }

          if (f >= 1 && (op >= 0.15 || prev1Op[i] >= 0.15)) {
            const dOp = Math.abs(op - prev1Op[i]);
            if (dOp > maxFragDeltaOp) maxFragDeltaOp = dOp;
            if (dOp > 0.20) {
              opacityJumps++;
              if (sampleErrors.length < 6) {
                sampleErrors.push(`frag#${i}@${t.toFixed(2)}s Δop=${dOp.toFixed(3)}`);
              }
            }
          }

          if (f >= 2 && prev2Op[i] >= 0.15 && prev1Op[i] >= 0.15 && op >= 0.15) {
            const vx1 = prev1X[i] - prev2X[i];
            const vx2 = x - prev1X[i];
            const vy1 = prev1Y[i] - prev2Y[i];
            const vy2 = y - prev1Y[i];
            if ((vx1 * vx2 < -4.0 && Math.abs(vx2 - vx1) > 5.0) || (vy1 * vy2 < -4.0 && Math.abs(vy2 - vy1) > 5.0)) {
              chatterReversals++;
              if (sampleErrors.length < 6) {
                sampleErrors.push(
                  `frag#${i}@${t.toFixed(2)}s chatter vx(${vx1.toFixed(1)}->${vx2.toFixed(1)}) vy(${vy1.toFixed(1)}->${vy2.toFixed(1)})`,
                );
              }
            }
          }

          prev2X[i] = prev1X[i];
          prev2Y[i] = prev1Y[i];
          prev2Op[i] = prev1Op[i];
          prev1X[i] = x;
          prev1Y[i] = y;
          prev1Op[i] = op;
        }

        // 2) `.monolith-card` overlapping z-index pop check (mapped across 252s)
        const cardsActive =
          (t >= g1CardStart && t < g1Slate3Start) ||
          (t >= g1Slate3End && t <= g1CardEnd) ||
          (t >= g2CardStart && t <= g2CardEnd);
        if (cardsActive) {
          const visIdx = [];
          for (let c = 0; c < nC; c++) {
            const el = cardEls[c];
            const op = parseFloat(el.style.opacity || '0');
            curCardOp[c] = op;
            if (op >= 0.25) {
              const r = el.getBoundingClientRect();
              curCardZ[c] = parseInt(el.style.zIndex || '0', 10);
              curCardL[c] = r.left;
              curCardR[c] = r.right;
              curCardT[c] = r.top;
              curCardB[c] = r.bottom;
              visIdx.push(c);
            }
          }

          if (f >= 1) {
            for (let a = 0; a < visIdx.length; a++) {
              const ia = visIdx[a];
              if (prevCardOp[ia] < 0.25) continue;
              for (let b = a + 1; b < visIdx.length; b++) {
                const ib = visIdx[b];
                if (prevCardOp[ib] < 0.25) continue;

                const dzPrev = prevCardZ[ia] - prevCardZ[ib];
                const dzCur = curCardZ[ia] - curCardZ[ib];
                if (dzPrev * dzCur < 0) {
                  const oxCur = Math.min(curCardR[ia], curCardR[ib]) - Math.max(curCardL[ia], curCardL[ib]);
                  const oyCur = Math.min(curCardB[ia], curCardB[ib]) - Math.max(curCardT[ia], curCardT[ib]);
                  const oxPrev = Math.min(prevCardR[ia], prevCardR[ib]) - Math.max(prevCardL[ia], prevCardL[ib]);
                  const oyPrev = Math.min(prevCardB[ia], prevCardB[ib]) - Math.max(prevCardT[ia], prevCardT[ib]);
                  if ((oxCur > 4 && oyCur > 4) || (oxPrev > 4 && oyPrev > 4)) {
                    cardZFlips++;
                    if (sampleErrors.length < 6) {
                      sampleErrors.push(`card(${ia},${ib})@${t.toFixed(2)}s zFlip overlap=${oxCur.toFixed(1)}x${oyCur.toFixed(1)}`);
                    }
                  }
                }
              }
            }
          }

          for (let c = 0; c < nC; c++) {
            prevCardOp[c] = curCardOp[c];
            prevCardZ[c] = curCardZ[c];
            prevCardL[c] = curCardL[c];
            prevCardR[c] = curCardR[c];
            prevCardT[c] = curCardT[c];
            prevCardB[c] = curCardB[c];
          }
        } else {
          prevCardOp.fill(0);
        }
      }

      // Check loop wrap step `f = 7679 -> f = 0`
      const wrapStep = Math.abs(focusFn(0) - prevFocus);
      if (wrapStep > maxSlateFocusStep) maxSlateFocusStep = wrapStep;

      return {
        chatterReversals,
        opacityJumps,
        maxFragDeltaOp,
        cardZFlips,
        maxMainFocusStep,
        maxVisibleSlateFocusStep,
        maxSlateFocusStep,
        wrapStep,
        sampleErrors,
      };
    }, { totalFrames: TOTAL_FRAMES, slates: SLATES_SPEC, colSpec: COLOPHON_SPEC });

    // G8.2: Cold Network (`.woff2` delayed `150ms`) Studio History Rewind & `60fps` Benchmark
    const studioCtx = await browser.newContext({
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1,
    });
    let delayedFontCount = 0;
    await studioCtx.route('**/*.woff2', async (route) => {
      delayedFontCount++;
      await new Promise((r) => setTimeout(r, 150));
      await route.continue();
    });

    const studioPage = await studioCtx.newPage();
    await studioPage.goto(`${server.origin}/?pause=1`, { waitUntil: 'load', timeout: 60000 });
    await studioPage.evaluate(() => window.motionReady);

    const studioBench = await studioPage.evaluate(async () => {
      const M = window.mapInnerToMaster;
      // 1) Measure 1-cycle rewind continuity on `.detail-pan-layer` `history` belt after `150ms` cold webfont load
      window.renderAt(M(20.0));
      const belt = document.querySelector('#detail-pan-layer ol.history-list[data-belt="gen1"]');
      const h0 = belt.querySelector('li.history-head[data-copy="0"]');
      const h1 = belt.querySelector('li.history-head[data-copy="1"]');
      const h2 = belt.querySelector('li.history-head[data-copy="2"]');
      const cyclePx = h1.offsetTop - h0.offsetTop;

      // Exact wrap timestamp in inner `[22s, 40s]` where `(tInner * 44.0) % cyclePx` wraps `cyclePx -> 0`
      const kWrap = Math.ceil((22.0 * 44.0) / cyclePx);
      const tWrapInner = (kWrap * cyclePx) / 44.0;
      const dt = 1 / 30;

      window.renderAt(M(tWrapInner - 0.5 * dt));
      const yBefore = h2.getBoundingClientRect().top;

      window.renderAt(M(tWrapInner + 0.5 * dt));
      const yAfter = h1.getBoundingClientRect().top;

      window.renderAt(M(tWrapInner + 1.5 * dt));
      const yNext = h1.getBoundingClientRect().top;

      const wrapStepPx = Math.abs(yAfter - yBefore);
      const normalStepPx = Math.abs(yNext - yAfter);
      const seamErrorPx = Math.abs((yAfter - yBefore) - (yNext - yAfter));

      // 2) Studio `1440×960` 30-frame render benchmark in `Act III.2 Helix3D` & `Act III.6 Sphere3D`
      const measureSpanMs = async (startInnerSec) => {
        const startMasterSec = M(startInnerSec);
        for (let w = 0; w < 3; w++) {
          window.renderAt(startMasterSec + w * dt);
          document.body.getBoundingClientRect();
        }
        await new Promise((r) => requestAnimationFrame(() => r()));

        let totalMs = 0;
        for (let f = 0; f < 30; f++) {
          const t0 = performance.now();
          window.renderAt(startMasterSec + f * dt);
          document.getElementById('overview-frame').getBoundingClientRect();
          document.getElementById('detail-viewport').getBoundingClientRect();
          totalMs += performance.now() - t0;
        }
        return totalMs / 30;
      };

      const helixAvgMs = await measureSpanMs(92.0);
      const sphereAvgMs = await measureSpanMs(142.0);

      return {
        cyclePx,
        tWrapInner,
        wrapStepPx,
        normalStepPx,
        seamErrorPx,
        helixAvgMs,
        sphereAvgMs,
      };
    });

    await studioCtx.close();

    const g8KinematicOk =
      kinematicScan.chatterReversals === 0 &&
      kinematicScan.opacityJumps === 0 &&
      kinematicScan.cardZFlips === 0 &&
      kinematicScan.maxMainFocusStep <= 12.0 &&
      kinematicScan.maxVisibleSlateFocusStep <= 380.0 &&
      kinematicScan.maxSlateFocusStep <= 800.0 &&
      kinematicScan.wrapStep <= 12.0;

    const g8StudioOk =
      delayedFontCount >= 2 &&
      studioBench.wrapStepPx <= 2.5 &&
      studioBench.seamErrorPx <= 1.0 &&
      studioBench.helixAvgMs <= 18.5 &&
      studioBench.sphereAvgMs <= 18.5;

    if (!g8KinematicOk) console.error('  [G8 운동학 결함]:', kinematicScan);
    if (!g8StudioOk) console.error('  [G8 스튜디오/폰트 결함]:', { delayedFontCount, studioBench });

    gates.push({
      id: `G8 (${TOTAL_FRAMES}f 운동학·콜드폰트·60fps)`,
      passed: g8KinematicOk && g8StudioOk,
      detail: `진동=${kinematicScan.chatterReversals} · max|Δop|=${kinematicScan.maxFragDeltaOp.toFixed(3)} · 카드팝업=${kinematicScan.cardZFlips} · focusStep(본편=${kinematicScan.maxMainFocusStep.toFixed(2)}/가시슬레이트=${kinematicScan.maxVisibleSlateFocusStep.toFixed(1)}/순백선행=${kinematicScan.maxSlateFocusStep.toFixed(1)}/루프=${kinematicScan.wrapStep.toFixed(2)}px/f) · 콜드폰트되감기=${studioBench.wrapStepPx.toFixed(2)}px(오차 ${studioBench.seamErrorPx.toFixed(3)}px) · 스튜디오=${studioBench.helixAvgMs.toFixed(2)}/${studioBench.sphereAvgMs.toFixed(2)}ms`,
    });

    // -------------------------------------------------------------------------
    // G9: 6-Stanza Concrete Poetics Slates, SVG Drafting Apparatus, Step-Hold 18/18 Dwell & Mirror Colophon
    // -------------------------------------------------------------------------
    console.log(' [G9] 6연 구체시 위상 · SVG 도면 비침범 · Step-Hold 18/18 정지독해 · 거울대칭 콜로폰 · 병렬워커 0LSB 검증 중...');

    // 9.1 Webfont glyph completeness (offline .woff2 cmap + fvar wght + browser document.fonts.check across all 45..70px / 480..740 weights & Roman Serif Colophon)
    const offlineCmap = verifyOfflineFontCmaps();
    const browserFontCheck = await page.evaluate(
      ({ koText, monoText }) => {
        const specs = [
          ['480 45px "Noto Serif KR"', koText],
          ['500 46px "Noto Serif KR"', koText],
          ['540 48px "Noto Serif KR"', koText],
          ['580 49px "Noto Serif KR"', koText],
          ['620 50px "Noto Serif KR"', koText],
          ['660 50px "Noto Serif KR"', koText],
          ['680 52px "Noto Serif KR"', koText],
          ['720 55px "Noto Serif KR"', koText],
          ['740 58px "Noto Serif KR"', koText],
          ['700 72px "Noto Serif KR"', '정렬과 사선'],
          ['620 24px "Noto Serif KR"', monoText],
          ['640 23px "Noto Serif KR"', '2026'],
        ];
        const results = specs.map(([font, txt]) => ({ font, ok: document.fonts.check(font, txt) }));
        return { ok: results.every((r) => r.ok), failed: results.filter((r) => !r.ok) };
      },
      {
        koText: SLATES_SPEC.flatMap((s) => s.clauses).join(''),
        monoText: COLOPHON_SPEC.titleEn,
      },
    );
    const g9FontOk = offlineCmap.ok && browserFontCheck.ok;

    // 9.2 Zero Underlay Bleed (`100.00% RGB(255,255,255)` / `0 LSB` when `.essay-slate-layer` hidden at `tHold = retractStart - 1.5`)
    const g9BleedFailures = [];
    let g9MinMaskedWhite255 = 100;
    for (const sl of SLATES_SPEC) {
      const tHold = Number((sl.retractStart - 1.5).toFixed(4));
      await page.evaluate((sec) => {
        window.renderAt(sec);
      }, tHold);
      const fadeOp = await page.evaluate(() => {
        const el = document.querySelector('.stage-fade');
        return parseFloat(window.getComputedStyle(el).opacity || '0');
      });
      await page.evaluate(() => {
        const layer = document.querySelector('.essay-slate-layer');
        if (layer) layer.style.display = 'none';
      });
      const pngMasked = await page.screenshot({ type: 'png', timeout: 0 });
      await page.evaluate(() => {
        const layer = document.querySelector('.essay-slate-layer');
        if (layer) layer.style.display = '';
      });
      const rgbMasked = await decodePngToRgb24(pngMasked);
      const pure255Pct = computeWhiteRatioPct(rgbMasked, 255);
      if (pure255Pct < g9MinMaskedWhite255) g9MinMaskedWhite255 = pure255Pct;
      if (fadeOp < 0.9999 || pure255Pct !== 100) {
        g9BleedFailures.push(`${sl.id}@${tHold}s(fade=${fadeOp.toFixed(4)},white255=${pure255Pct.toFixed(4)}%)`);
      }
    }
    const g9ZeroBleedOk = g9BleedFailures.length === 0;

    // 9.3 3-Zone Active & Non-Duplicated (`>= 800px` & `|corr| < 0.25` for 6 stanzas + Colophon 3-zone render at `251.0s`)
    let g9MinZoneInk = Infinity;
    let g9MaxCorr = 0;
    const g9ZoneFailures = [];
    const slateHoldRgb = new Map();
    for (const sl of SLATES_SPEC) {
      const tHold = Number((sl.retractStart - 1.5).toFixed(4));
      const rgb = await captureRgbAt(page, tHold);
      slateHoldRgb.set(sl.id, rgb);
      const z = analyzeThreeZones(rgb);
      const minInkHere = Math.min(z.ink[0], z.ink[1], z.ink[2]);
      const maxCorrHere = Math.max(Math.abs(z.corr01), Math.abs(z.corr12));
      if (minInkHere < g9MinZoneInk) g9MinZoneInk = minInkHere;
      if (maxCorrHere > g9MaxCorr) g9MaxCorr = maxCorrHere;
      if (minInkHere < 800 || maxCorrHere >= 0.25) {
        g9ZoneFailures.push(`${sl.id}:ink=[${z.ink.join(',')}],corr=(${z.corr01.toFixed(3)},${z.corr12.toFixed(3)})`);
      }
    }
    const colophonRgbStill = await captureRgbAt(page, COLOPHON_SPEC.stillT);
    const colZ = analyzeThreeZones(colophonRgbStill);
    const colDomWings = await page.evaluate(() => {
      const els = [
        document.querySelector('.colophon-wing.is-left'),
        document.querySelector('.colophon-center'),
        document.querySelector('.colophon-wing.is-right'),
      ];
      return els.map((el) => {
        if (!el) return null;
        const cs = window.getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          op: parseFloat(cs.opacity || '0'),
          vis: cs.visibility,
          cx: (r.left + r.right) * 0.5,
          left: r.left,
          right: r.right,
          w: r.width,
          h: r.height,
        };
      });
    });
    const colZonesOk =
      colZ.ink[0] >= 400 &&
      colZ.ink[1] >= 2500 &&
      colZ.ink[2] >= 400 &&
      colDomWings.every((w) => w && w.op >= 0.999 && w.vis === 'visible' && w.w > 80 && w.h > 20) &&
      colDomWings[0].left < 2160 &&
      colDomWings[1].cx >= 2160 &&
      colDomWings[1].cx < 4320 &&
      colDomWings[2].right >= 4320;
    if (!colZonesOk) {
      g9ZoneFailures.push(`colophon@${COLOPHON_SPEC.stillT}s:ink=[${colZ.ink.join(',')}]`);
    }
    const g9ThreeZoneOk = g9ZoneFailures.length === 0;

    // 9.4 Rock-Still Hold (`1.0s` interval `[retractStart - 2.0, retractStart - 1.0]` === `0 px / 0 LSB` across all 6 stanzas + Colophon)
    let g9RockMaxDiff = 0;
    let g9RockChangedPx = 0;
    const g9RockFailures = [];
    for (const sl of SLATES_SPEC) {
      const bufA = await captureRgbAt(page, Number((sl.retractStart - 2.0).toFixed(4)));
      const bufB = await captureRgbAt(page, Number((sl.retractStart - 1.0).toFixed(4)));
      const maxD = maxAbsDiffBuffers(bufA, bufB);
      const chPx = countChangedPixels(bufA, bufB, 1, 0, STAGE_W);
      if (maxD > g9RockMaxDiff) g9RockMaxDiff = maxD;
      g9RockChangedPx += chPx;
      if (maxD !== 0 || chPx !== 0) {
        g9RockFailures.push(`${sl.id}(${maxD}LSB/${chPx}px)`);
      }
    }
    const colBufA = await captureRgbAt(page, COLOPHON_SPEC.holdA);
    const colBufB = await captureRgbAt(page, COLOPHON_SPEC.holdB);
    const colMaxD = maxAbsDiffBuffers(colBufA, colBufB);
    const colChPx = countChangedPixels(colBufA, colBufB, 1, 0, STAGE_W);
    if (colMaxD > g9RockMaxDiff) g9RockMaxDiff = colMaxD;
    g9RockChangedPx += colChPx;
    if (colMaxD !== 0 || colChPx !== 0) {
      g9RockFailures.push(`colophon(${colMaxD}LSB/${colChPx}px)`);
    }
    const g9RockStillOk = g9RockFailures.length === 0;

    // 9.5, 9.6 & 9.9 Safe Envelope, Single-Line, Zero Text/SVG Collisions, Concrete Poetics 6-Stanza Anti-Monotony Topology,
    //                Mirror-Symmetric Roman Serif Colophon, Causal Lead-in Active (`12/12`), & Live Strike Witness (`18/18` + `>= 1.00s` dwell)!
    const g9LayoutAndStyle = await page.evaluate(
      ({ slates, colSpec }) => {
        const envelopeViolations = [];
        const lineHeightViolations = [];
        const collisionViolations = [];
        const svgCollisionViolations = [];
        const styleViolations = [];
        const verbatimViolations = [];
        const topologyViolations = [];
        const trackingViolations = [];
        const causalLeadInViolations = [];
        const svgCounts = [];
        const typoCombos = new Set();

        let maxClauseH = 0;
        let minSvgTextClearance = Infinity;
        let minTop = Infinity;
        let maxBottom = -Infinity;
        let minLeft = Infinity;
        let maxRight = -Infinity;
        let clausesChecked = 0;
        let trackedCount = 0;
        let liveWitnessCount = 0;
        let causalLeadInCount = 0;
        let maxTrackingDist = 0;
        let minDwellSec = Infinity;
        let visibleReverseCount = 0;

        const checkBoxes = (label, boxes) => {
          for (const b of boxes) {
            if (b.top < minTop) minTop = b.top;
            if (b.bottom > maxBottom) maxBottom = b.bottom;
            if (b.left < minLeft) minLeft = b.left;
            if (b.right > maxRight) maxRight = b.right;
            if (b.top < 64 || b.bottom > 368 || b.left < 240 || b.right > 6240) {
              envelopeViolations.push(
                `${label}:${b.name}[X:${b.left.toFixed(1)}..${b.right.toFixed(1)},Y:${b.top.toFixed(1)}..${b.bottom.toFixed(1)}]`,
              );
            }
          }
          for (let i = 0; i < boxes.length; i++) {
            for (let j = i + 1; j < boxes.length; j++) {
              const a = boxes[i];
              const b = boxes[j];
              const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
              const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
              if (ox > 0.5 && oy > 0.5) {
                collisionViolations.push(`${label}:${a.name}<->${b.name}`);
              }
            }
          }
        };

        const checkCleanStyle = (label, el, checkCarbonInk, checkTransformNone = false) => {
          const cs = window.getComputedStyle(el);
          const bg = cs.backgroundColor.replace(/\s+/g, '');
          if (bg !== 'rgba(0,0,0,0)' && bg !== 'transparent') {
            styleViolations.push(`${label}:bg=${cs.backgroundColor}`);
          }
          if (cs.boxShadow !== 'none') {
            styleViolations.push(`${label}:shadow=${cs.boxShadow}`);
          }
          if (cs.filter !== 'none') {
            styleViolations.push(`${label}:filter=${cs.filter}`);
          }
          if (checkCarbonInk && cs.color.replace(/\s+/g, '') !== 'rgb(0,0,0)') {
            styleViolations.push(`${label}:color=${cs.color}`);
          }
          if (checkTransformNone && cs.transform !== 'none') {
            styleViolations.push(`${label}:transform=${cs.transform}`);
          }
        };

        const focusFn = window.getFocusX || (() => 3240);
        const dt = 1 / 30;

        for (let sIdx = 0; sIdx < slates.length; sIdx++) {
          const sl = slates[sIdx];
          const tHold = Number((sl.retractStart - 1.5).toFixed(4));
          window.renderAt(tHold);

          const groupEl = document.querySelector(`.slate-stanza-group[data-slate-index="${sIdx}"]`);
          const visibleWraps = Array.from(document.querySelectorAll('.slate-clause-wrap')).filter((el) => {
            const cs = window.getComputedStyle(el);
            const pCs = window.getComputedStyle(el.parentElement);
            return cs.visibility !== 'hidden' && pCs.visibility !== 'hidden' && parseFloat(cs.opacity || '0') > 0.5;
          });
          if (visibleWraps.length !== 3) {
            verbatimViolations.push(`${sl.id}:visibleWraps=${visibleWraps.length}`);
          }

          const boxes = [];
          for (let c = 0; c < visibleWraps.length; c++) {
            const wrap = visibleWraps[c];
            const txtEl = wrap.querySelector('.slate-clause-text');
            const actualText = (txtEl?.textContent || '').trim();
            if (actualText !== sl.clauses[c]) {
              verbatimViolations.push(`${sl.id}#${c}:"${actualText}"!="${sl.clauses[c]}"`);
            }
            const wr = wrap.getBoundingClientRect();
            const tr = txtEl.getBoundingClientRect();
            const txtCs = window.getComputedStyle(txtEl);
            typoCombos.add(`${txtCs.fontSize}/${txtCs.fontWeight}`);
            if (txtCs.whiteSpace !== 'nowrap') {
              styleViolations.push(`${sl.id}#${c}:whiteSpace=${txtCs.whiteSpace}`);
            }

            clausesChecked++;
            if (tr.height > maxClauseH) maxClauseH = tr.height;
            if (tr.height > 95.0) {
              lineHeightViolations.push(`${sl.id}#${c}:h=${tr.height.toFixed(1)}px`);
            }
            boxes.push({
              name: `${sl.id}#${c}`,
              left: wr.left,
              top: wr.top,
              right: wr.right,
              bottom: wr.bottom,
              cx: (wr.left + wr.right) * 0.5,
              cy: (wr.top + wr.bottom) * 0.5,
            });
            checkCleanStyle(`${sl.id}#${c}-wrap`, wrap, false, true);
            checkCleanStyle(`${sl.id}#${c}-text`, txtEl, true, false);
          }

          checkBoxes(sl.id, boxes);

          // Check SVG apparatus elements: count `>= 3`, envelope `X ∈ [240, 6240], Y ∈ [64, 368]`,
          // settled `stroke-dashoffset === '0'`, no active `clip-path`, `transform === 'none'`, and `>= 12px` clearance!
          const svgEl = groupEl?.querySelector('.slate-apparatus-svg');
          const svgNodes = svgEl
            ? Array.from(svgEl.querySelectorAll('path, line, circle, rect, polyline, polygon')).filter((el) => {
                if (el.closest('defs')) return false;
                const cs = window.getComputedStyle(el);
                return cs.visibility !== 'hidden' && parseFloat(cs.opacity || '0') > 0.05;
              })
            : [];
          svgCounts.push(svgNodes.length);
          if (svgNodes.length < 3) {
            topologyViolations.push(`${sl.id}:svgVisible=${svgNodes.length}(<3)`);
          }

          for (let nIdx = 0; nIdx < svgNodes.length; nIdx++) {
            const node = svgNodes[nIdx];
            const sr = node.getBoundingClientRect();
            const sw = parseFloat(node.getAttribute('stroke-width') || '0');
            const halfSw = sw * 0.5;
            const sBox = {
              left: sr.left - halfSw,
              top: sr.top - halfSw,
              right: sr.right + halfSw,
              bottom: sr.bottom + halfSw,
            };
            if (sBox.top < minTop) minTop = sBox.top;
            if (sBox.bottom > maxBottom) maxBottom = sBox.bottom;
            if (sBox.left < minLeft) minLeft = sBox.left;
            if (sBox.right > maxRight) maxRight = sBox.right;
            if (sBox.top < 64 || sBox.bottom > 368 || sBox.left < 240 || sBox.right > 6240) {
              envelopeViolations.push(
                `${sl.id}:svg#${nIdx}[X:${sBox.left.toFixed(1)}..${sBox.right.toFixed(1)},Y:${sBox.top.toFixed(1)}..${sBox.bottom.toFixed(1)}]`,
              );
            }
            if (node.getAttribute('stroke') && node.getAttribute('stroke-dashoffset') !== '0') {
              styleViolations.push(`${sl.id}:svg#${nIdx} dashoffset=${node.getAttribute('stroke-dashoffset')}`);
            }
            if (node.hasAttribute('clip-path')) {
              styleViolations.push(`${sl.id}:svg#${nIdx} lingering clip-path`);
            }
            if (node.style.transform !== '' && node.style.transform !== 'none') {
              styleViolations.push(`${sl.id}:svg#${nIdx} lingering transform=${node.style.transform}`);
            }
            for (const tb of boxes) {
              const dx = Math.max(0, Math.max(sBox.left - tb.right, tb.left - sBox.right));
              const dy = Math.max(0, Math.max(sBox.top - tb.bottom, tb.top - sBox.bottom));
              const sep = Math.max(dx, dy);
              if (sep < minSvgTextClearance) minSvgTextClearance = sep;
              if (sep < 12.0) {
                svgCollisionViolations.push(
                  `${sl.id}:svg#${nIdx}<->${tb.name}(sep=${sep.toFixed(1)}px)`,
                );
              }
            }
          }

          // 9.9 Anti-Monotony Concrete Poetics Topology Assertions (6 distinct asymmetric spatial schemas!)
          if (boxes.length === 3) {
            const [b0, b1, b2] = boxes;
            if (sl.id === 'slate-1') {
              const maxDev = Math.max(Math.abs(b0.cy - 216), Math.abs(b1.cy - 216), Math.abs(b2.cy - 216));
              if (maxDev > 2.0) topologyViolations.push(`slate-1 horizontal lock dev=${maxDev.toFixed(1)}px`);
            } else if (sl.id === 'slate-2') {
              if (!(b2.cy - b0.cy >= 155 && b0.cy < b1.cy && b1.cy < b2.cy)) {
                topologyViolations.push(`slate-2 steep skew cy=[${b0.cy.toFixed(1)},${b1.cy.toFixed(1)},${b2.cy.toFixed(1)}]`);
              }
            } else if (sl.id === 'slate-3') {
              if (!(b1.cy < b0.cy - 65 && b2.cy > b0.cy + 65)) {
                topologyViolations.push(`slate-3 shear split cy=[${b0.cy.toFixed(1)},${b1.cy.toFixed(1)},${b2.cy.toFixed(1)}]`);
              }
            } else if (sl.id === 'slate-4') {
              const gap12 = b1.left - b0.right;
              const gap23 = b2.left - b1.right;
              if (gap23 - gap12 < 900) {
                topologyViolations.push(`slate-4 canyon gap23(${gap23.toFixed(0)})-gap12(${gap12.toFixed(0)})=${(gap23 - gap12).toFixed(0)}<900`);
              }
            } else if (sl.id === 'slate-5') {
              if (!(b0.cx >= 4320 && b1.cx >= 2160 && b1.cx < 4320 && b2.cx < 2160)) {
                topologyViolations.push(`slate-5 retrograde cx=[${b0.cx.toFixed(0)},${b1.cx.toFixed(0)},${b2.cx.toFixed(0)}]`);
              }
              // Reversed `/` silhouette (East-Upper -> Center-Mid -> West-Lower, opposite to Stanza 2 `\`)
              if (!(b0.cy < b1.cy && b1.cy < b2.cy && b2.cy - b0.cy >= 145)) {
                topologyViolations.push(`slate-5 reversed / silhouette cy=[${b0.cy.toFixed(1)},${b1.cy.toFixed(1)},${b2.cy.toFixed(1)}]`);
              }
            } else if (sl.id === 'slate-6') {
              if (!(b1.cy > b0.cy + 110 && b1.cy > b2.cy + 60)) {
                topologyViolations.push(`slate-6 centripetal V cy=[${b0.cy.toFixed(1)},${b1.cy.toFixed(1)},${b2.cy.toFixed(1)}]`);
              }
            }

            // 9.9 Ride-the-Line Studio 1:1 Camera Assertions:
            //   (a) Zero premature reverse inside `100%`-opacity reading interval `[strikes[0], retractStart)`
            //   (b) Pre-positioned motionless arrival at `t = strikes[0]` on `c0`
            //   (e) `18 / 18` Live Strike Witness (already arrived & motionless at exact `t = strikes[c]`) + `>= 1.00s` motionless dwell
            const isRetro = sl.id === 'slate-5';
            let prevFx = focusFn(sl.strikes[0]);
            for (let t = sl.strikes[0] + dt; t <= sl.retractStart - 1e-6; t += dt) {
              const curFx = focusFn(t);
              const step = curFx - prevFx;
              if (!isRetro && step < -1e-4) {
                visibleReverseCount++;
                trackingViolations.push(`${sl.id}@${t.toFixed(2)}s reverse=${step.toFixed(2)}px`);
                break;
              }
              if (isRetro && step > 1e-4) {
                visibleReverseCount++;
                trackingViolations.push(`${sl.id}@${t.toFixed(2)}s retro-reverse=${step.toFixed(2)}px`);
                break;
              }
              prevFx = curFx;
            }

            const preArrDist = Math.abs(focusFn(sl.strikes[0]) - b0.cx);
            const preArrVel = Math.abs(focusFn(sl.strikes[0] + dt) - focusFn(sl.strikes[0]));
            if (preArrDist > 420 || preArrVel > 1e-4) {
              trackingViolations.push(`${sl.id}#0 preArrival(dist=${preArrDist.toFixed(0)},vel=${preArrVel.toFixed(3)})`);
            }

            for (let c = 0; c < 3; c++) {
              const t0 = sl.strikes[c];
              const t1 = sl.retractEnd;
              const cx = boxes[c].cx;

              // (e) Live Strike Witness at exact strike instant `t = sl.strikes[c]`
              const strikeFx = focusFn(t0);
              const strikeNextFx = focusFn(t0 + dt);
              const strikeDist = Math.abs(strikeFx - cx);
              const strikeVel = Math.abs(strikeNextFx - strikeFx);
              if (strikeDist <= 420 && strikeVel < 1e-4) {
                liveWitnessCount++;
              } else {
                trackingViolations.push(
                  `${sl.id}#${c} liveWitness@${t0}s(dist=${strikeDist.toFixed(0)}px,vel=${strikeVel.toFixed(3)})`,
                );
              }

              let bestDist = Infinity;
              let curStreak = 0;
              let bestStreak = 0;
              for (let step = 0; ; step++) {
                const t = t0 + step * dt;
                if (t > t1 - dt + 1e-6) break;
                const fx = focusFn(t);
                const fxNext = focusFn(t + dt);
                const d = Math.abs(fx - cx);
                if (d < bestDist) bestDist = d;
                if (d <= 420 && Math.abs(fxNext - fx) < 1e-4) {
                  curStreak++;
                  if (curStreak > bestStreak) bestStreak = curStreak;
                } else {
                  curStreak = 0;
                }
              }
              const dwellSec = bestStreak * dt;
              if (bestDist > maxTrackingDist) maxTrackingDist = bestDist;
              if (dwellSec < minDwellSec) minDwellSec = dwellSec;
              if (bestDist <= 420 && dwellSec >= 1.00 - 1e-6) {
                trackedCount++;
              } else {
                trackingViolations.push(
                  `${sl.id}#${c}(cx=${cx.toFixed(0)},minDist=${bestDist.toFixed(0)}px,dwell=${dwellSec.toFixed(2)}s)`,
                );
              }
            }
          }

          // 9.9 (d) Causal Lead-in Active (`12 / 12` transitions: `c = 1, 2` at `tProbe = sl.strikes[c] - 0.15`)
          for (const c of [1, 2]) {
            const tProbe = Number((sl.strikes[c] - 0.15).toFixed(4));
            window.renderAt(tProbe);
            const activeLeadEls = svgEl
              ? Array.from(svgEl.querySelectorAll('path, line, circle, rect, polyline, polygon')).filter((el) => {
                  if (el.closest('defs')) return false;
                  const cs = window.getComputedStyle(el);
                  if (cs.visibility !== 'visible') return false;
                  const dashOff = el.getAttribute('stroke-dashoffset');
                  const dashVal = dashOff !== null ? parseFloat(dashOff) : NaN;
                  const midDash =
                    dashOff !== null &&
                    dashOff !== '0' &&
                    Number.isFinite(dashVal) &&
                    dashVal > 0.01 &&
                    dashVal < 0.99;
                  return midDash || el.hasAttribute('clip-path');
                })
              : [];
            if (activeLeadEls.length >= 1) {
              causalLeadInCount++;
            } else {
              causalLeadInViolations.push(`${sl.id}#${c}@${tProbe}s(activeLead=0)`);
            }
          }
        }

        if (typoCombos.size < 5) {
          topologyViolations.push(`typoCombos=${typoCombos.size}(<5)`);
        }

        // Colophon check at `251.0s`: 100.0% mirror symmetry + Roman Serif (`Noto Serif KR`) + `transform: none`
        window.renderAt(colSpec.stillT);
        const colBlocks = [
          { name: 'left', el: document.querySelector('.colophon-wing.is-left') },
          { name: 'center', el: document.querySelector('.colophon-center') },
          { name: 'right', el: document.querySelector('.colophon-wing.is-right') },
        ];
        const colBoxes = [];
        for (const cb of colBlocks) {
          const r = cb.el.getBoundingClientRect();
          colBoxes.push({ name: cb.name, left: r.left, top: r.top, right: r.right, bottom: r.bottom });
          checkCleanStyle(`colophon-${cb.name}`, cb.el, false, true);
        }
        checkBoxes('colophon', colBoxes);

        const leftOuter = 3240 - colBoxes[0].left;
        const rightOuter = colBoxes[2].right - 3240;
        const leftInner = 3240 - colBoxes[0].right;
        const rightInner = colBoxes[2].left - 3240;
        const colWingSymmetryErr = Math.max(Math.abs(leftOuter - rightOuter), Math.abs(leftInner - rightInner));
        if (colWingSymmetryErr > 2.0) {
          topologyViolations.push(
            `colophon wing asymmetry outer(${leftOuter.toFixed(1)} vs ${rightOuter.toFixed(1)}) inner(${leftInner.toFixed(1)} vs ${rightInner.toFixed(1)})`,
          );
        }

        for (const ruleEl of document.querySelectorAll('.colophon-rule')) {
          const rCs = window.getComputedStyle(ruleEl);
          if (rCs.transform !== 'none') {
            styleViolations.push(`colophon-rule:transform=${rCs.transform}`);
          }
        }

        const koEl = document.querySelector('.colophon-title-ko');
        const enEl = document.querySelector('.colophon-title-en');
        const enL = document.querySelector('.colophon-en-left');
        const enS = document.querySelector('.colophon-en-slash');
        const enR = document.querySelector('.colophon-en-right');
        const yrEl = document.querySelector('.colophon-year');
        if ((koEl?.textContent || '').trim() !== colSpec.titleKo) verbatimViolations.push('colophon-ko mismatch');
        const enJoined = `${(enL?.textContent || '').trim()} ${(enS?.textContent || '').trim()} ${(enR?.textContent || '').trim()}`;
        if (enJoined !== colSpec.titleEn) verbatimViolations.push(`colophon-en mismatch: "${enJoined}"`);
        if ((yrEl?.textContent || '').trim() !== colSpec.year) verbatimViolations.push('colophon-year mismatch');
        if (!window.getComputedStyle(enEl).fontFamily.includes('Noto Serif KR')) {
          styleViolations.push(`colophon-en not Roman Serif: ${window.getComputedStyle(enEl).fontFamily}`);
        }
        if (!window.getComputedStyle(yrEl).fontFamily.includes('Noto Serif KR')) {
          styleViolations.push(`colophon-year not Roman Serif: ${window.getComputedStyle(yrEl).fontFamily}`);
        }
        checkCleanStyle('colophon-ko', koEl, true);
        checkCleanStyle('colophon-en', enEl, true);
        checkCleanStyle('colophon-en-left', enL, true);
        checkCleanStyle('colophon-en-slash', enS, true);
        checkCleanStyle('colophon-en-right', enR, true);
        checkCleanStyle('colophon-year', yrEl, true);

        const slashRect = enS.getBoundingClientRect();
        const slashCenterX = (slashRect.left + slashRect.right) * 0.5;
        const slashOffsetPx = Math.abs(slashCenterX - 3240);

        return {
          clausesChecked,
          maxClauseH,
          minSvgTextClearance,
          svgCounts,
          typoComboCount: typoCombos.size,
          typoCombos: Array.from(typoCombos),
          trackedCount,
          liveWitnessCount,
          causalLeadInCount,
          maxTrackingDist,
          minDwellSec,
          visibleReverseCount,
          colWingSymmetryErr,
          slashCenterX,
          slashOffsetPx,
          minTop,
          maxBottom,
          minLeft,
          maxRight,
          envelopeViolations,
          lineHeightViolations,
          collisionViolations,
          svgCollisionViolations,
          styleViolations,
          verbatimViolations,
          topologyViolations,
          trackingViolations,
          causalLeadInViolations,
        };
      },
      { slates: SLATES_SPEC, colSpec: COLOPHON_SPEC },
    );

    const g9EnvelopeOk =
      g9LayoutAndStyle.clausesChecked === 18 &&
      g9LayoutAndStyle.envelopeViolations.length === 0 &&
      g9LayoutAndStyle.lineHeightViolations.length === 0 &&
      g9LayoutAndStyle.collisionViolations.length === 0 &&
      g9LayoutAndStyle.svgCollisionViolations.length === 0 &&
      g9LayoutAndStyle.verbatimViolations.length === 0 &&
      g9LayoutAndStyle.slashOffsetPx <= 2.0 &&
      g9LayoutAndStyle.colWingSymmetryErr <= 2.0;

    const g9ConcreteTopologyOk =
      g9LayoutAndStyle.topologyViolations.length === 0 &&
      g9LayoutAndStyle.trackingViolations.length === 0 &&
      g9LayoutAndStyle.causalLeadInViolations.length === 0 &&
      g9LayoutAndStyle.visibleReverseCount === 0 &&
      g9LayoutAndStyle.minDwellSec >= 1.00 - 1e-6 &&
      g9LayoutAndStyle.typoComboCount >= 5 &&
      g9LayoutAndStyle.trackedCount === 18 &&
      g9LayoutAndStyle.liveWitnessCount === 18 &&
      g9LayoutAndStyle.causalLeadInCount === 12 &&
      g9LayoutAndStyle.svgCounts.every((n) => n >= 3);

    const rgainSlatePaperOff = (40 * STAGE_W + 40) * 3;
    const rgainSlateRgb = [
      rgainSlate1Buf[rgainSlatePaperOff],
      rgainSlate1Buf[rgainSlatePaperOff + 1],
      rgainSlate1Buf[rgainSlatePaperOff + 2],
    ];
    const rgainColRgb = [
      rgainColophonBuf[rgainSlatePaperOff],
      rgainColophonBuf[rgainSlatePaperOff + 1],
      rgainColophonBuf[rgainSlatePaperOff + 2],
    ];
    const rgainSlate255Pct = computeWhiteRatioPct(rgainSlate1Buf, 255);
    const rgainCol255Pct = computeWhiteRatioPct(rgainColophonBuf, 255);
    const g9StyleAndRgainOk =
      g9LayoutAndStyle.styleViolations.length === 0 &&
      rgainSlateRgb[0] === 255 &&
      rgainSlateRgb[1] === 255 &&
      rgainSlateRgb[2] === 255 &&
      rgainColRgb[0] === 255 &&
      rgainColRgb[1] === 255 &&
      rgainColRgb[2] === 255 &&
      rgainSlate255Pct >= 95.0 &&
      rgainCol255Pct >= 95.0;

    // 9.7 120 BPM Downbeat Strike Phase Assertion (`0.50s` exact multiple `< 1e-6` + live DOM probe)
    const allStrikeTimes = [...SLATES_SPEC.flatMap((s) => s.strikes), COLOPHON_SPEC.stampAt];
    let g9MaxBeatErr = 0;
    for (const st of allStrikeTimes) {
      const err = Math.abs(st * 2 - Math.round(st * 2));
      if (err > g9MaxBeatErr) g9MaxBeatErr = err;
    }
    const g9LivePhaseCheck = await page.evaluate(
      ({ slates, colStamp, colWingEnd }) => {
        const bad = [];
        for (let sIdx = 0; sIdx < slates.length; sIdx++) {
          const sl = slates[sIdx];
          for (let c = 0; c < 3; c++) {
            const st = sl.strikes[c];
            const moveDur = sl.moveDurs?.[c] ?? 0.24;
            const el = document.querySelector(`.slate-clause-wrap[data-slate-index="${sIdx}"][data-clause-index="${c}"]`);
            window.renderAt(Math.max(0, st - 0.02));
            const opPre = parseFloat(window.getComputedStyle(el).opacity || '0');
            window.renderAt(st + 0.18);
            const opInk = parseFloat(window.getComputedStyle(el).opacity || '0');
            window.renderAt(st + moveDur);
            const csLanded = window.getComputedStyle(el);
            const opLanded = parseFloat(csLanded.opacity || '0');
            if (opPre > 0.001 || opInk < 0.999 || opLanded < 0.999 || csLanded.transform !== 'none') {
              bad.push(`${sl.id}#${c}@${st}s(pre=${opPre},ink=${opInk},landed=${opLanded},tr=${csLanded.transform})`);
            }
          }
        }
        const colEl = document.querySelector('.colophon-center');
        window.renderAt(colStamp - 0.02);
        const colPre = parseFloat(window.getComputedStyle(colEl).opacity || '0');
        window.renderAt(colStamp + 0.24);
        const colCs = window.getComputedStyle(colEl);
        const colLanded = parseFloat(colCs.opacity || '0');
        window.renderAt(colWingEnd);
        const colRulesSettled = Array.from(document.querySelectorAll('.colophon-rule')).every(
          (r) => window.getComputedStyle(r).transform === 'none',
        );
        const colRegsSettled = Array.from(document.querySelectorAll('.colophon-reg-mark')).every(
          (r) => parseFloat(window.getComputedStyle(r).opacity || '0') >= 0.999,
        );
        if (colPre > 0.001 || colLanded < 0.999 || colCs.transform !== 'none' || !colRulesSettled || !colRegsSettled) {
          bad.push(`colophon@${colStamp}s(pre=${colPre},landed=${colLanded},tr=${colCs.transform},rules=${colRulesSettled},regs=${colRegsSettled})`);
        }
        return bad;
      },
      { slates: SLATES_SPEC, colStamp: COLOPHON_SPEC.stampAt, colWingEnd: COLOPHON_SPEC.wingEnd },
    );
    const g9DownbeatOk = allStrikeTimes.length === 19 && g9MaxBeatErr < 1e-6 && g9LivePhaseCheck.length === 0;

    // 9.8 Parallel-Worker GPU Subpixel Identity (`Page A` fractional warmup vs fresh `Page B` at `5.5s`, `187.85s`, `251.0s` === `0 LSB`)
    await page.evaluate(() => window.renderAt(0.55));
    await page.screenshot({ type: 'png', timeout: 0 });
    const workerASlate1Buf = await captureRgbAt(page, 5.5);

    await page.evaluate(() => window.renderAt(182.05));
    await page.screenshot({ type: 'png', timeout: 0 });
    const workerASlate5Buf = await captureRgbAt(page, 187.85);

    await page.evaluate(() => window.renderAt(248.85));
    await page.screenshot({ type: 'png', timeout: 0 });
    const workerAColBuf = await captureRgbAt(page, COLOPHON_SPEC.stillT);

    const workerPageB = await context.newPage();
    await workerPageB.goto(url, { waitUntil: 'load', timeout: 60000 });
    await workerPageB.evaluate(() => window.motionReady);
    const workerBSlate1Buf = await captureRgbAt(workerPageB, 5.5);
    const workerBSlate5Buf = await captureRgbAt(workerPageB, 187.85);
    const workerBColBuf = await captureRgbAt(workerPageB, COLOPHON_SPEC.stillT);
    await workerPageB.close();

    const workerSlate1Diff = maxAbsDiffBuffers(workerASlate1Buf, workerBSlate1Buf);
    const workerSlate5Diff = maxAbsDiffBuffers(workerASlate5Buf, workerBSlate5Buf);
    const workerColDiff = maxAbsDiffBuffers(workerAColBuf, workerBColBuf);
    const g9ParallelWorkerOk = workerSlate1Diff === 0 && workerSlate5Diff === 0 && workerColDiff === 0;

    const g9Pass =
      g9FontOk &&
      g9ZeroBleedOk &&
      g9ThreeZoneOk &&
      g9RockStillOk &&
      g9EnvelopeOk &&
      g9ConcreteTopologyOk &&
      g9StyleAndRgainOk &&
      g9DownbeatOk &&
      g9ParallelWorkerOk;

    if (!g9Pass) {
      console.error('  [G9 결함 상세]:', {
        g9FontOk,
        offlineCmap,
        browserFontCheck,
        g9ZeroBleedOk,
        g9BleedFailures,
        g9ThreeZoneOk,
        g9ZoneFailures,
        colZ,
        g9RockStillOk,
        g9RockFailures,
        g9EnvelopeOk,
        g9ConcreteTopologyOk,
        g9LayoutAndStyle,
        g9StyleAndRgainOk,
        rgainSlateRgb,
        rgainColRgb,
        g9DownbeatOk,
        g9MaxBeatErr,
        g9LivePhaseCheck,
        g9ParallelWorkerOk,
        workerSlate1Diff,
        workerSlate5Diff,
        workerColDiff,
      });
    }

    const totalMissingGlyphs = (offlineCmap.koMissing?.length ?? 1) + (offlineCmap.monoMissing?.length ?? 1);
    gates.push({
      id: 'G9 (6연 구체시·도면·인과체인·콜로폰)',
      passed: g9Pass,
      detail: `폰트폴백=${totalMissingGlyphs} · 차폐=${g9MinMaskedWhite255.toFixed(2)}% · 3권역최소먹=${g9MinZoneInk}px(|corr|=${g9MaxCorr.toFixed(3)}) · 바위정지=${g9RockChangedPx}px(${g9RockMaxDiff}LSB) · 병렬워커=${workerSlate1Diff}/${workerSlate5Diff}/${workerColDiff}LSB · 활자조합=${g9LayoutAndStyle.typoComboCount}종 · SVG최소이격=${g9LayoutAndStyle.minSvgTextClearance.toFixed(1)}px(요소=[${g9LayoutAndStyle.svgCounts.join('/')}]) · 인과선행=${g9LayoutAndStyle.causalLeadInCount}/12 · 라이브목격=${g9LayoutAndStyle.liveWitnessCount}/18 · StepHold=${g9LayoutAndStyle.trackedCount}/18(최소정지=${g9LayoutAndStyle.minDwellSec.toFixed(2)}s,역주행=${g9LayoutAndStyle.visibleReverseCount},maxΔ=${g9LayoutAndStyle.maxTrackingDist.toFixed(0)}px) · 콜로폰대칭오차=${g9LayoutAndStyle.colWingSymmetryErr.toFixed(1)}px · 엔벨로프X[${g9LayoutAndStyle.minLeft.toFixed(0)}..${g9LayoutAndStyle.maxRight.toFixed(0)}]Y[${g9LayoutAndStyle.minTop.toFixed(0)}..${g9LayoutAndStyle.maxBottom.toFixed(0)}] · 120BPM정박=${allStrikeTimes.length}/19`,
    });

    for (const g of gates) {
      console.log(` [${g.passed ? 'PASS' : 'FAIL'}] ${g.id.padEnd(28)} : ${g.detail}`);
    }
    console.log('------------------------------------------------------------------------------------------------');

    const passedCount = gates.filter((g) => g.passed).length;
    const allPassed = passedCount === gates.length;
    console.log(
      ` 최종 판정: ${
        allPassed
          ? `${passedCount}/${gates.length} 100% PASS (G1~G9 ${DURATION.toFixed(1)}s ${TOTAL_FRAMES.toLocaleString('en-US')}프레임 마스터 정량·운동학·철학시·콜로폰 전수 통과)`
          : `${passedCount}/${gates.length} FAIL (미통과 게이트 교정 필요)`
      }`,
    );
    console.log('================================================================================================\n');

    if (!allPassed) {
      process.exit(1);
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    await server.close().catch(() => {});
  }
}

main().catch((err) => {
  console.error('\n[ERROR] verify-artwork 실행 실패:', err?.message ?? err);
  process.exit(1);
});
