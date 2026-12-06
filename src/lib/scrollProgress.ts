/**
 * How far the intro has traveled through its sticky range, from 0 to 1.
 *
 * `stageTop` is the stage's top relative to the viewport (negative once
 * the user scrolls). The distance is the stage height minus the viewport,
 * which matches the CSS view-timeline `contain` range on that stage.
 */
export function introScrollProgress(
  stageTop: number,
  stageHeight: number,
  viewportHeight: number,
): number {
  if (!Number.isFinite(stageTop) || !Number.isFinite(stageHeight) || !Number.isFinite(viewportHeight)) {
    return 0;
  }
  const distance = stageHeight - viewportHeight;
  if (distance <= 0) return 0;
  const scrolled = Math.min(Math.max(-stageTop, 0), distance);
  return scrolled / distance;
}
