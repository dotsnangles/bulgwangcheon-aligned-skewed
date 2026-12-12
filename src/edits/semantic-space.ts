import { PerspectiveCamera, Vector3 } from 'three';
import type { CorpusBundle } from '../data/corpus.ts';
import type { CloudEvaluator } from '../engine/stage.ts';
import { fragmentBox, type PanoramicLayouts } from '../layouts/deconstruct-layout.ts';
import { clamp, hash, lerp, smoothstep } from '../math.ts';
import { LED_EDIT } from './led90-clock.ts';

/** One continuous volume, projected by a single Three.js perspective camera.
 * Semantic hubs attract fragments without owning rectangular bays. Text and plates
 * face the camera, as in the website's CSS3D billboard view.
 */
export function createSemanticSpace(corpus: CorpusBundle, layouts: PanoramicLayouts): CloudEvaluator {
  const cfg = LED_EDIT.semanticSpace;
  const width = 6480;
  const height = 432;
  const lens = height * 0.5 / Math.tan(cfg.fov * Math.PI / 360);
  const camera = new PerspectiveCamera(cfg.fov, width / height, 10, 20000);
  const projected = new Vector3();
  const cameraPoint = new Vector3();
  const hubs = layouts.clusterHubIndex.map((index) => layouts.meaning2D[index]!);
  const reflectInside = (x: number) => {
    const span = width - 180;
    const u = ((x - 90) % (span * 2) + span * 2) % (span * 2);
    return 90 + (u < span ? u : span * 2 - u);
  };

  // Existing semantic neighbors determine attraction; seeded spread never adds edges.
  const seeds = corpus.fragments.map((f, i) => {
    const home = hubs[f.cluster]!;
    const near = corpus.neighbors[i]!.slice(0, 10);
    const weight = near.reduce((sum, n) => sum + n.weight, 0);
    const neighborX = weight > 0
      ? near.reduce((sum, n) => sum + hubs[corpus.fragments[n.index]!.cluster]!.x * n.weight, 0) / weight
      : home.x;
    const centerX = lerp(home.x, neighborX, 0.22);
    return {
      x: reflectInside(centerX + (hash(i * 37 + 5) * 2 - 1) * cfg.spread),
      y: 65 + hash(i * 53 + 17) * 302,
      z: lerp(cfg.farDepth, cfg.nearDepth, hash(i * 61 + 3)),
      phase: hash(i * 41 + 11) * Math.PI * 2,
      baseScale: f.type === 'img' ? 1.04 : f.tier === 'anchor' ? 1.06 : 0.96,
    };
  });
  const boxes = seeds.map((p, i) => fragmentBox(corpus.fragments[i]!,
    corpus.fragments[i]!.isMacroHub ? layouts.meaning2D[i]!.scale : p.baseScale * lens / (lens - p.z)));

  // One-time global spacing, never frame-to-frame repulsion or per-cluster gutters.
  // Different depth planes can overlap; the six keyword billboards stay in front.
  for (let pass = 0; pass < 110; pass++) {
    for (let i = 0; i < seeds.length; i++) {
      if (corpus.fragments[i]!.isMacroHub) continue;
      const a = seeds[i]!;
      const boxA = boxes[i]!;
      for (let j = 0; j < i; j++) {
        const g = corpus.fragments[j]!;
        const b = seeds[j]!;
        if (!g.isMacroHub && Math.abs(a.z - b.z) > 300) continue;
        const bp = g.isMacroHub ? layouts.meaning2D[j]! : b;
        const boxB = boxes[j]!;
        const dx = a.x - bp.x;
        const dy = a.y - bp.y;
        const overlapX = (boxA.w + boxB.w) * 0.5 + 14 - Math.abs(dx);
        const overlapY = (boxA.h + boxB.h) * 0.5 + 10 - Math.abs(dy);
        if (overlapX <= 0 || overlapY <= 0) continue;
        if (overlapX < overlapY * 2.8) a.x += Math.sign(dx || 1) * overlapX * 0.45;
        else a.y += Math.sign(dy || 1) * overlapY * 0.45;
        a.x = reflectInside(a.x);
        a.y = clamp(a.y, 54, 378);
      }
    }
  }
  const world = seeds.map((p) => {
    const unproject = (lens - p.z) / lens;
    return { x: (p.x - width / 2) * unproject, y: (height / 2 - p.y) * unproject, z: p.z };
  });
  let lastTime = Number.NaN;
  let camX = 0;
  let camY = 0;

  return (i, t) => {
    const f = corpus.fragments[i]!;
    const anchor = layouts.meaning2D[i]!;
    // Preserve the six original core keywords, their positions and typographic size.
    if (f.isMacroHub) {
      return { sx: anchor.x, sy: anchor.y, wz: 0, cs: anchor.scale, co: 1, cGray: 0, frontVis: 1 };
    }
    const dt = t - 112.5;
    if (lastTime !== t) {
      camX = Math.sin(dt * 0.23) * cfg.cameraTravel;
      camY = Math.sin(dt * 0.19) * 24;
      camera.position.set(camX, camY, lens + Math.sin(dt * 0.21) * 54);
      camera.lookAt(camX, camY, 0);
      camera.updateMatrixWorld(true);
      lastTime = t;
    }
    const seed = seeds[i]!;
    const p = world[i]!;
    projected.set(
      p.x + Math.sin(dt * 0.25 + seed.phase) * 65,
      p.y + Math.sin(dt * 0.31 + seed.phase * 1.7) * 18,
      p.z + Math.sin(dt * 0.28 + seed.phase) * 105,
    );
    const wz = projected.z;
    cameraPoint.copy(projected).applyMatrix4(camera.matrixWorldInverse);
    const depthScale = lens / -cameraPoint.z;
    projected.project(camera);
    // Compensate the z=0 reference plane's truck, leaving depth-dependent parallax.
    const sx = (projected.x + 1) * width / 2 + camX;
    const rawY = (1 - projected.y) * height / 2 - camY;
    const cs = seed.baseScale * depthScale;
    const halfHeight = fragmentBox(f, cs).h * 0.5;
    const radius = Math.max(60, 184 - halfHeight);
    const sy = height / 2 + radius * Math.tanh((rawY - height / 2) / radius);
    const frontVis = smoothstep(cfg.farDepth - 80, cfg.nearDepth + 100, wz);
    const edgeFade = smoothstep(-70, 70, sx) * smoothstep(-70, 70, width - sx);
    return {
      sx, sy, wz, cs,
      co: lerp(0.26, 1, frontVis) * edgeFade,
      cGray: lerp(145, 0, frontVis),
      frontVis,
    };
  };
}
