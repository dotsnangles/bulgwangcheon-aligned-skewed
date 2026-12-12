import edit from './led90.json';

/** Source times address the original 200-second body, without the essay intertitles. */
let cursor = 0;
export const LED_SEGMENTS = edit.segments.map((segment) => {
  const start = cursor;
  cursor += segment.duration;
  return { ...segment, start, end: cursor };
});
export const LED_DURATION = cursor;
export { edit as LED_EDIT };

export function mapLedTime(seconds: number) {
  const t = Number.isFinite(seconds) ? ((seconds % LED_DURATION) + LED_DURATION) % LED_DURATION : 0;
  const index = LED_SEGMENTS.findIndex((segment) => t < segment.end);
  const segment = LED_SEGMENTS[Math.max(0, index)]!;
  const u = (t - segment.start) / segment.duration;
  const [a, b] = segment.source as [number, number];
  const rate = (i: number) => {
    const s = LED_SEGMENTS[i]!;
    return (s.source[1]! - s.source[0]!) / s.duration;
  };
  const speed = rate(index);
  // Harmonic-mean slopes preserve continuous speed through each edit boundary.
  const join = (x: number, y: number) => 2 * x * y / (x + y);
  const m0 = (index > 0 ? join(rate(index - 1), speed) : speed) * segment.duration;
  const m1 = (index + 1 < LED_SEGMENTS.length ? join(speed, rate(index + 1)) : speed) * segment.duration;
  const sourceTime = (2*u**3 - 3*u**2 + 1)*a + (u**3 - 2*u**2 + u)*m0
    + (-2*u**3 + 3*u**2)*b + (u**3 - u**2)*m1;
  const smooth = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v*v*v*(v*(v*6-15)+10); };
  const fade = Math.min(smooth(t / edit.loopFadeSeconds), smooth((LED_DURATION - 1/30 - t) / edit.loopFadeSeconds));
  return { t, sourceTime, segment, opacity: fade };
}
