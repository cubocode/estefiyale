import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Política de seguridad (CSP): solo en la versión publicada.
// En desarrollo Vite necesita scripts propios y la bloquearía.
const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
  "font-src 'self' data:; img-src 'self' data: blob:; media-src 'self' blob:; " +
  "connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

const cspPlugin = {
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml(html) {
    return html.replace(
      '<meta charset="UTF-8" />',
      `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`
    );
  },
};

export default defineConfig({
  // La invitación va en la raíz del dominio (o subdominio), así funcionan /1, /2, /4...
  base: '/',
  plugins: [react(), cspPlugin],
  build: { assetsInlineLimit: 0 },
});
