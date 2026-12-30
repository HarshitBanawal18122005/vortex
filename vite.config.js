import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

// Emits dist/sw.js with every built file in its precache list,
// so the whole app (hashed JS/CSS included) works offline after first load.
function serviceWorker() {
  return {
    name: 'idea-vortex-sw',
    apply: 'build',
    generateBundle(_, bundle) {
      const files = Object.keys(bundle).filter((f) => !f.endsWith('.map'));
      const extra = ['manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
      const precache = ['./', ...new Set([...files, ...extra])].map((f) => (f === './' ? f : './' + f));
      const source = readFileSync(new URL('./src/sw-template.js', import.meta.url), 'utf8')
        .replace('__VERSION__', Date.now().toString(36))
        .replace('__PRECACHE__', JSON.stringify(precache, null, 2));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

// Drops the "go to ./app/" script of the source page from the built page.
function builtPage() {
  return {
    name: 'vortex-built-page',
    apply: 'build',
    transformIndexHtml: (html) => html.replace(/\s*<!-- source only[^]*?<\/script>/, ''),
  };
}

export default defineConfig({
  base: './',
  plugins: [serviceWorker(), builtPage()],
  build: { target: 'es2020' },
});
