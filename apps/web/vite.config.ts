import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Where `pnpm dev` starts the API: PORT of .env, 3000 by default.
const API_URL = 'http://localhost:3000';

export default defineConfig({
  plugins: [react()],
  // Vite builds the VITE_* variables of .env files into the JavaScript sent to every
  // visitor. The web app needs none: no .env file is read, so no secret can end up there.
  envDir: false,
  build: {
    // By default, Vite writes the images under 4 kB (the icons of roles, objectives and
    // ranks) into the JavaScript and CSS as data: addresses. The Content-Security-Policy of
    // the site (deploy/server/etc/caddy/statslol.caddy) only lets the page load images from
    // itself and from Data Dragon, so the browser refused them all. 0: every image is a file.
    assetsInlineLimit: 0,
  },
  server: {
    // The page calls the API at the same address as itself (/api/...), and the Vite server
    // forwards these requests to the API, as Caddy will in production. For the browser, the
    // page and the API have the same origin: no CORS to allow, and the API's protection
    // against requests from other websites (Sec-Fetch-Site) lets them through.
    proxy: { '/api/': API_URL },
  },
});
