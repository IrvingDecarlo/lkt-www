import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { introScrollProgress } from './scrollProgress';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

describe('introScrollProgress', () => {
  const stageHeight = 1600;
  const viewport = 800;

  it('is 0 before the stage moves and at the top', () => {
    expect(introScrollProgress(0, stageHeight, viewport)).toBe(0);
    expect(introScrollProgress(40, stageHeight, viewport)).toBe(0);
  });

  it('advances across the sticky range and clamps at the end', () => {
    expect(introScrollProgress(-400, stageHeight, viewport)).toBe(0.5);
    expect(introScrollProgress(-800, stageHeight, viewport)).toBe(1);
    expect(introScrollProgress(-2000, stageHeight, viewport)).toBe(1);
  });

  it('is 0 when the stage is not taller than the viewport or the numbers are not finite', () => {
    expect(introScrollProgress(-10, 800, 800)).toBe(0);
    expect(introScrollProgress(-10, 400, 800)).toBe(0);
    expect(introScrollProgress(Number.NaN, stageHeight, viewport)).toBe(0);
    expect(introScrollProgress(0, Number.POSITIVE_INFINITY, viewport)).toBe(0);
  });
});

describe('intro motion stays on transform and opacity', () => {
  it('matches the scroll distances in CSS and the fallback script', () => {
    const css = readFileSync(resolve(root, 'src/styles/site.css'), 'utf8');
    const script = readFileSync(resolve(root, 'src/scripts/motion.ts'), 'utf8');

    expect(css).toContain('translateY(-30%)');
    expect(css).toContain('translateY(-8%)');
    expect(css).toContain('translateY(16px)');
    expect(css).toContain('600ms ease-out');
    expect(css).toContain('[data-reveal]:not(.is-in)');
    expect(css).toContain('[data-reveal].is-in');
    // Multiplying the max() travel length is dropped by the browser, so the
    // mission never overlaps the intro. Keep the subtraction form.
    expect(css).toContain('margin-top: calc(0px - var(--intro-travel))');
    expect(css).not.toContain('calc(-1 * var(--intro-travel))');
    expect(css).toContain('animation-timeline: --intro');
    expect(css).toContain('animation-range: contain 0% contain 28%');
    expect(css).toContain('animation-range: contain 0% contain 40%');
    expect(script).toContain('const NARROW_COPY_FADE = 0.28');
    expect(script).toContain('const DESKTOP_COPY_FADE = 0.4');
    expect(script).toContain('translateY(-30%)');
    expect(script).toContain('translateY(-8%)');
    expect(script).not.toContain('.style');
    expect(script).not.toContain('setAttribute');
  });
});
