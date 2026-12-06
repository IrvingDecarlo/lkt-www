import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

const faces = [
  {
    family: 'Inter',
    file: 'node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2',
  },
  {
    family: 'Cormorant Garamond',
    file: 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2',
  },
  {
    family: 'Cormorant Garamond',
    file: 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2',
  },
  {
    family: 'Cormorant Garamond',
    file: 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2',
  },
];

describe('self-hosted fonts', () => {
  it('declares Latin woff2 faces with font-display: swap and no font CDN', () => {
    const globalCss = readFileSync(resolve(root, 'src/styles/global.css'), 'utf8');

    expect(globalCss.match(/font-display:\s*swap/g)).toHaveLength(faces.length);
    expect(globalCss).not.toMatch(/fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net/i);
    expect(globalCss).not.toMatch(/\.woff["')]/);
    expect(globalCss).toContain('font-style: italic');
    expect(globalCss).toContain('font-weight: 500');

    for (const face of faces) {
      expect(globalCss).toContain(`font-family: "${face.family}"`);
      expect(globalCss).toContain(face.file.replace('node_modules/', ''));
      expect(readFileSync(resolve(root, face.file)).byteLength).toBeGreaterThan(0);
    }
  });
});
