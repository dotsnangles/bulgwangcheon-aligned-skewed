/** Browser-only review checks. Creates PNG review stills; never encodes an MP4. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';
import { ensureDistBuilt, startDistServer, ROOT_DIR } from './lib/render-common.mjs';
import { getRenderEdition } from './lib/editions.mjs';

// PNG encoding can differ while the actual RGB pixels are identical.
const pixelsEqual = (a, b) => {
  if (a.equals(b)) return true;
  const decode = (png) => {
    const result = spawnSync('ffmpeg', ['-v', 'error', '-f', 'image2pipe', '-i', 'pipe:0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'],
      { input: png, maxBuffer: 12_000_000 });
    assert.equal(result.status, 0, String(result.stderr));
    return result.stdout;
  };
  return decode(a).equals(decode(b));
};

const edition = getRenderEdition('led90');
assert.equal(edition.duration, 90, 'The complete edit must be 90 seconds');
ensureDistBuilt({ skipBuild: process.argv.includes('--skip-build') });
const server = await startDistServer();
const browser = await chromium.launch({ headless: true });
const out = path.join(ROOT_DIR, 'renders/led90-review');
fs.mkdirSync(out, { recursive: true });
const errors = [];
const page = await browser.newPage({ viewport: { width: 6480, height: 432 }, deviceScaleFactor: 1 });
page.on('pageerror', (error) => errors.push(error.message));
const frames = edition.stills;
const reports = [];
try {
  await page.goto(`${server.origin}/?raw=1&edition=led90`, { waitUntil: 'load' });
  await page.evaluate(() => window.motionReady);
  assert.equal(await page.evaluate(() => window.MOTION_DURATION), 90);
  const fonts = await page.evaluate(() => [...document.fonts].map((f) => ({ family: f.family, status: f.status })));
  assert(fonts.every((f) => f.status === 'loaded'), JSON.stringify(fonts));
  const broken = await page.locator('img').evaluateAll((images) => images.filter((img) => !img.complete || !img.naturalWidth).map((img) => img.src));
  assert.deepEqual(broken, []);
  let previous = -Infinity;
  for (let t = 0; t < 90; t += 0.5) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    const time = Number(await page.locator('.motion-stage').getAttribute('data-source-time'));
    assert(time >= previous, `Non-monotonic source clock at ${t}`);
    previous = time;
  }
  assert.equal(await page.evaluate(() => window.getFocusX(1)), 3240);
  const typed = [];
  for (const t of [0.4, 0.8, 1.6, 2.8]) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    typed.push(await page.locator('.led-search > span').first().textContent());
  }
  assert.equal(typed[0], '');
  assert(typed[1].length < typed[2].length && typed[2].length < typed[3].length);
  assert.equal(typed[3], '김치찌개 끓이는 법');
  const cursor = [];
  for (const t of [0.2, 0.7, 1.1]) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    cursor.push(await page.locator('.led-search-caret').evaluate((el) => getComputedStyle(el).opacity));
  }
  assert.deepEqual(cursor, ['1', '0', '1']);
  for (const t of frames) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    const stats = await page.evaluate(() => {
      const visible = (el) => {
        for (let p = el; p; p = p.parentElement) {
          const s = getComputedStyle(p);
          if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.05) return false;
        }
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.right > 0 && r.left < 6480 && r.bottom > 0 && r.top < 432;
      };
      const forbidden = [...document.querySelectorAll('.essay-slate-layer, .datum-query-anchor, .station-meta-col, .monolith-body, .monolith-metric, .prism-gate-label, .history-rail-wrap, .frag-lab, .orbit-center-sanctuary')].filter(visible);
      const labels = [...document.querySelectorAll('.monolith-code')].filter(visible).map((el) => el.textContent);
      const words = [...document.querySelectorAll('.frag:not(.is-img), .led-depth-word')].filter(visible).map((el) => {
        const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
        return { text: el.textContent, px: Number.parseFloat(getComputedStyle(el).fontSize) * Math.hypot(m.a, m.b) };
      });
      return { forbidden: forbidden.map((el) => el.className), labels, words, count: document.querySelectorAll('.stage-world .frag').length };
    });
    assert.equal(stats.count, 200, `Original corpus density lost at ${t}`);
    assert.deepEqual(stats.forbidden, [], `Unexpected information at ${t}`);
    assert(stats.labels.every((text) => /^\d+$/.test(text)), `Non-numeric card labels at ${t}`);
    const file = path.join(out, `t${String(t).padStart(3, '0')}.png`);
    const a = await page.screenshot({ path: file, animations: 'disabled' });
    await page.evaluate(() => window.renderAt(88));
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    const b = await page.screenshot({ animations: 'disabled' });
    if (!pixelsEqual(a, b)) fs.writeFileSync(path.join(out, `seek-mismatch-${t}.png`), b);
    assert(pixelsEqual(a, b), `Seek-order pixel mismatch at ${t}`);
    reports.push({ t, fragments: stats.count, visibleWords: stats.words.length,
      minFontPx: Math.min(...stats.words.map((w) => w.px)), words: stats.words.map((w) => w.text), file });
  }
  // Additional prose fragments appear only in the requested helix and dome scenes.
  const density = [];
  for (const [t, minimum] of [[49, 300], [85, 340], [39, 0], [67, 0]]) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    const info = await page.evaluate(() => {
      const source = [...document.querySelectorAll('.stage-world .frag:not(.is-img)')].map((el) => el.textContent);
      const entries = [...document.querySelectorAll('.led-depth-word')];
      const visible = entries.filter((el) => {
        const s = getComputedStyle(el), b = el.getBoundingClientRect();
        return s.visibility !== 'hidden' && Number(s.opacity) > 0.1 && b.right > 0 && b.left < 6480;
      });
      return { total: entries.length, visible: visible.length,
        unique: new Set(entries.map((el) => el.textContent)).size,
        fromSource: entries.every((el) => source.some((text) => text.includes(el.textContent))),
        safe: visible.every((el) => {const r=el.getBoundingClientRect();return r.top >= 20 && r.bottom <= 410;}) };
    });
    assert.equal(info.total, 480, 'Dome phrase pool was exhausted');
    assert.equal(info.unique, info.total, 'Additional phrases must be unique');
    assert(info.fromSource && info.safe, JSON.stringify(info));
    assert(minimum ? info.visible >= minimum : info.visible === 0, `Unexpected text density at ${t}: ${JSON.stringify(info)}`);
    density.push({ t, ...info });
  }
  const domeDistribution = [];
  for (const t of [83, 85, 88]) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    const bins = await page.locator('.led-depth-word').evaluateAll((els) => {
      const cells = Array(48).fill(0);
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const x = r.x + r.width / 2, y = r.y + r.height / 2;
        if (Number(el.style.opacity) < 0.1 || x < 0 || x >= 6480 || y < 24 || y >= 408) continue;
        cells[Math.floor((y - 24) / 96) * 12 + Math.floor(x / 540)]++;
      }
      return cells;
    });
    assert(Math.min(...bins) >= 4, `Empty dome area at ${t}: ${bins}`);
    assert(Math.max(...bins) / Math.min(...bins) < 5, `Dome words are too concentrated at ${t}: ${bins}`);
    domeDistribution.push({ t, min: Math.min(...bins), max: Math.max(...bins) });
  }
  // Selection stays image-only. The separate HTML page contains the exact text that scatters.
  await page.evaluate(() => window.renderAt(20.2));
  assert.equal(await page.locator('.led-webpage').evaluate((el) => getComputedStyle(el).opacity), '0');
  assert.equal(await page.locator('.led-selected-card').evaluate((el) => getComputedStyle(el).opacity), '1');
  await page.evaluate(() => window.renderAt(85));
  assert.equal(await page.locator('.led-selected-card .monolith-plate-wrap').evaluate((el) => getComputedStyle(el).visibility), 'hidden', 'Selected image leaks outside the transition');
  await page.evaluate(() => window.renderAt(22));
  const prose = await page.evaluate(() => {
    const layer = document.querySelector('.led-card-dissolve');
    const article = layer.querySelector('.led-webpage');
    const words = [...article.querySelectorAll('.led-web-fragment')].map((el) => {
      const b = el.getBoundingClientRect();
      const clone = layer.querySelector(`.led-dissolve-fragment[data-fragment-id="${el.dataset.fragmentId}"]`);
      return { same: el.textContent === clone.textContent, left: b.left, right: b.right, top: b.top, bottom: b.bottom };
    });
    return { words, opacity: getComputedStyle(article).opacity,
      paragraphs: article.querySelectorAll('p').length, links: article.querySelectorAll('a[href]').length,
      hasSameImage: !!layer.querySelector(`.led-dissolve-fragment[data-plate="${layer.dataset.sourcePlate}"]`),
      worldOpacity: document.querySelector('.stage-world').style.opacity };
  });
  assert.equal(Number(prose.worldOpacity), 0);
  assert.equal(prose.opacity, '1');
  assert(prose.hasSameImage && prose.words.every((w) => w.same));
  assert.equal(prose.words.length, 180);
  assert(prose.paragraphs > 1 && prose.links > 0);
  assert(Math.min(...prose.words.map((w) => w.left)) < 150);
  assert(Math.max(...prose.words.map((w) => w.right)) > 6300);
  assert(prose.words.every((w) => w.top >= 26 && w.bottom <= 404), 'HTML prose must fit vertically');
  await page.evaluate(() => window.renderAt(26));
  const scattered = await page.evaluate(() => [...document.querySelectorAll('.led-dissolve-fragment')]
    .filter((el) => Number(el.style.opacity) > 0.05).map((el) => {
      const b = el.getBoundingClientRect(); return b.left + b.width / 2;
    }));
  assert(Math.min(...scattered) < 100 && Math.max(...scattered) > 6380, 'Scatter must reach both ends');
  // The removed ladder is drawn on canvas, separately from its HTML label.
  await page.evaluate(() => window.renderAt(12));
  const hatchPixels = await page.evaluate(() => {
    const data = document.querySelector('.stage-canvas').getContext('2d').getImageData(1720,40,125,350).data;
    let n=0; for(let i=3;i<data.length;i+=4) if(data[i]>10) n++; return n;
  });
  assert.equal(hatchPixels, 0, 'Refraction ladder still appears');

  // Unchanged scenes preserve the original words, type sizes and exact motion poses.
  const original = await browser.newPage({ viewport: { width: 6480, height: 432 }, deviceScaleFactor: 1 });
  await original.goto(`${server.origin}/?raw=1`, { waitUntil: 'load' });
  await original.evaluate(() => window.motionReady);
  const typography = (p) => p.locator('.stage-world .frag').evaluateAll((els) => els.map((el) => ({
    text: el.textContent, transform: el.style.transform, opacity: el.style.opacity,
    fontSize: el.style.fontSize, fontWeight: el.style.fontWeight,
  })));
  for (const t of [28, 39, 49, 59, 76, 85]) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    const sourceTime = Number(await page.locator('.motion-stage').getAttribute('data-source-time'));
    await original.evaluate((seconds) => window.renderAt(window.mapInnerToMaster(seconds)), sourceTime);
    assert.deepEqual(await typography(page), await typography(original), `Original typography changed at ${t}`);
  }
  // Only the semantic 3D arrangement changes; its source text and type hierarchy do not.
  await page.evaluate(() => window.renderAt(67));
  const cloudSourceTime = Number(await page.locator('.motion-stage').getAttribute('data-source-time'));
  await original.evaluate((seconds) => window.renderAt(window.mapInnerToMaster(seconds)), cloudSourceTime);
  const content = (items) => items.map(({ text, fontSize, fontWeight }) => ({ text, fontSize, fontWeight }));
  assert.deepEqual(content(await typography(page)), content(await typography(original)));

  const space = [];
  for (const t of [64, 67, 70]) {
    await page.evaluate((seconds) => window.renderAt(seconds), t);
    const poses = await page.locator('.stage-world .frag').evaluateAll((els) => els.map((el) => {
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return { hub: el.classList.contains('is-macro-hub'), text: el.textContent,
        x: box.x + box.width / 2, y: box.y + box.height / 2,
        scale: new DOMMatrixReadOnly(style.transform).a, z: Number(style.zIndex),
        opacity: Number(style.opacity), transform: el.style.transform };
    }));
    const hubs = poses.filter((p) => p.hub);
    assert.equal(hubs.length, 6);
    if (space.length) assert.deepEqual(hubs, space[0].hubs, 'Core keyword anchors must stay fixed');
    assert(poses.every((p) => [p.x, p.y, p.scale].every(Number.isFinite)));
    const fragments = poses.filter((p) => !p.hub && p.opacity > 0.1);
    const gutterCounts = [1008, 2124, 3240, 4356, 5472].map((x) =>
      fragments.filter((p) => Math.abs(p.x - x) < 140).length);
    assert(gutterCounts.every((n) => n >= 2), `Empty cluster gutters remain at ${t}: ${gutterCounts}`);
    const scales = fragments.map((p) => p.scale);
    assert(Math.max(...scales) / Math.min(...scales) > 2.2, 'Perspective depth is too flat');
    assert(new Set(fragments.map((p) => p.z)).size > 8, 'Fragments still share cluster-wide depth');
    space.push({ t, hubs, poses, gutterCounts });
  }
  const displacements = space[0].poses.filter((p) => !p.hub).map((p, i) =>
    space[2].poses.filter((q) => !q.hub)[i].x - p.x);
  assert(Math.max(...displacements) - Math.min(...displacements) > 60, 'Depth parallax is missing');

  // Positive control: the original still has tall red scan cursors, the edit has none.
  const longestRedColumn = (p) => p.locator('.stage-canvas').evaluate((canvas) => {
    const { width, height } = canvas;
    const pixels = canvas.getContext('2d').getImageData(0, 0, width, height).data;
    let longest = 0;
    for (let x = 0; x < width; x++) {
      let run = 0;
      for (let y = 30; y < height - 30; y++) {
        const i = (y * width + x) * 4;
        run = pixels[i] > 180 && pixels[i+1] < 70 && pixels[i+2] < 70 && pixels[i+3] > 25 ? run + 1 : 0;
        longest = Math.max(longest, run);
      }
    }
    return longest;
  });
  await page.evaluate(() => window.renderAt(39));
  const readingSourceTime = Number(await page.locator('.motion-stage').getAttribute('data-source-time'));
  await original.evaluate((seconds) => window.renderAt(window.mapInnerToMaster(seconds)), readingSourceTime);
  const readingScan = { original: await longestRedColumn(original), led90: await longestRedColumn(page) };
  assert(readingScan.original > 300, JSON.stringify(readingScan));
  assert(readingScan.led90 < 100, JSON.stringify(readingScan));
  await original.close();

  // Fresh rendering context must agree with the existing seek-heavy context.
  const cold = await browser.newPage({ viewport: { width: 6480, height: 432 }, deviceScaleFactor: 1 });
  await cold.goto(`${server.origin}/?raw=1&edition=led90`, { waitUntil: 'load' });
  await cold.evaluate(() => window.motionReady);
  for (const t of [20.2, 22, 24.5, 49, 67, 85]) {
    await cold.evaluate((seconds) => window.renderAt(seconds), t);
    const reference = fs.readFileSync(path.join(out, `t${String(t).padStart(3, '0')}.png`));
    assert(pixelsEqual(reference, await cold.screenshot()), `Fresh-context pixel mismatch at ${t}`);
  }
  await cold.close();
  await page.evaluate(() => window.renderAt(0));
  const first = await page.screenshot();
  await page.evaluate(() => window.renderAt(90 - 1/30));
  assert(pixelsEqual(first, await page.screenshot()), 'Loop endpoints differ');
  assert.deepEqual(errors, []);
  fs.writeFileSync(path.join(out, 'checks.json'), JSON.stringify({ duration: 90, fonts, reports, readingScan, space, density, domeDistribution, errors }, null, 2));
  console.log(JSON.stringify({ result: 'PASS', duration: 90, seekChecks: frames.length, fonts, readingScan, density, domeDistribution, continuous3D: space.map(({ t, gutterCounts }) => ({ t, gutterCounts })), frames: reports.map(({ t, fragments, visibleWords }) => ({ t, fragments, visibleWords })) }, null, 2));
} finally {
  await browser.close();
  await server.close();
}
