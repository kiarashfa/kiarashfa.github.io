import { defineSite } from './standards/site.ts';

export default defineSite({
  name: 'kiarashfa.github.io',
  dir: 'dist',
  base: '/',
  // The about and pages views fetch the sibling project sites on the same domain on purpose.
  allowExternal: [/^https:\/\/kiarashfa\.github\.io\//],
});
