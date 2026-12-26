import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import {buildStaticRouteFiles} from './src/utils/staticRoutes';

function spaStaticRoutesPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'vibia-spa-static-routes',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, outDir);
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');
      const files = buildStaticRouteFiles(baseHtml);

      for (const file of files) {
        const targetPath = path.join(distDir, file.relativePath);
        fs.mkdirSync(path.dirname(targetPath), {recursive: true});
        fs.writeFileSync(targetPath, file.html, 'utf8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), spaStaticRoutesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
