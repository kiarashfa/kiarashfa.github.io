import site from './site.config.ts';
import { defineE2E } from './standards/config.ts';

// CI's 2-core runner timed out the home page's cookie, head and icon checks at 30 s when pages ran in
// parallel. One worker and a 60 s limit, as in Cinemarium.
export default defineE2E(site, { timeout: 60_000, workers: 1 });
