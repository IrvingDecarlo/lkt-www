import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

describe('starter design groundwork', () => {
  it('keeps the night-sky tokens in one stylesheet', () => {
    const tokens = readFileSync(resolve(root, 'src/styles/tokens.css'), 'utf8');
    expect(tokens).toContain('--night-900: #05031a');
    expect(tokens).toContain('--night-700: #0e0848');
    expect(tokens).toContain('--indigo: #1c0e9e');
    expect(tokens).toContain('--text: #f3f1ff');
    expect(tokens).toContain('--halo: #8f86ff');
    expect(tokens).toContain('--gradient-intro:');
  });

  it('shortens motion and turns off smooth scrolling when reduced motion is requested', () => {
    const globalCss = readFileSync(resolve(root, 'src/styles/global.css'), 'utf8');
    expect(globalCss).toContain('scroll-behavior: smooth');
    expect(globalCss).toContain('@media (prefers-reduced-motion: reduce)');
    expect(globalCss).toContain('scroll-behavior: auto !important');
    expect(globalCss).toContain('animation-duration: 0.01ms !important');
    expect(globalCss).toContain('animation-delay: 0s !important');
    expect(globalCss).toContain('transition-duration: 0.01ms !important');
    expect(globalCss).toContain('transition-delay: 0s !important');
    expect(globalCss).toContain('transition-duration: 300ms !important');
  });
});
