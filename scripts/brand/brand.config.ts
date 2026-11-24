import type { BrandConfig } from './brand.ts';

/**
 * Social card of kiarashfa.github.io: the one image used for link previews and for the GitHub social preview.
 * Edit the values below and run `npm run brand`; the layout itself is in brand.ts.
 * Paths are relative to the folder that holds `public/`.
 */
export default {
  name: 'kiarashfa.github.io',
  // The wordmark as HTML. The families are the ones listed in `fonts`; an accent letter is a coloured span.
  wordmark: `<span style="font-family:Bodoni;font-weight:400">KiarashFa</span>`,
  wordmarkSize: 150,
  // One short creative line, specific to this project.
  line: 'Everything I made, in one place.',
  background: '#0a0c12',
  // Accent: rules, diamonds, first glow and most lights. Secondary: second glow and some lights.
  primary: '#d9dde8',
  secondary: '#e07a2f',
  // The icon tile shown on the card.
  icon: 'public/icon-512.png',
  bodyFont: 'Manrope',
  fonts: [
    { family: 'Bodoni', file: 'scripts/brand/fonts/bodoni-moda-400-normal.woff', weight: 400 },
    { family: 'Manrope', file: 'scripts/brand/fonts/manrope-500-normal.woff', weight: 500 },
  ],
  output: 'public/og-image.jpg',
} satisfies BrandConfig;
