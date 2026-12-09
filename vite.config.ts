import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const base = '/pet-adoption/';

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      // Automatically rewrites root-relative "/src/assets/" string literals
      // to include the Vite `base` path (e.g. "/pet-adoption/src/assets/") during build.
      {
        name: 'prefix-src-assets-base',
        apply: 'build',
        transform(code: string, id: string) {
          if (id.includes('node_modules')) return null;
          if (!/\.(tsx?|jsx?|html|json)$/.test(id)) return null;
          if (!code.includes('/src/assets/')) return null;

          const normalizedBase = base.endsWith('/') ? base : `${base}/`;
          const replaced = code.replace(
            /(["'`])\/src\/assets\//g,
            `$1${normalizedBase}src/assets/`
          );
          return replaced !== code ? {code: replaced, map: null} : null;
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
