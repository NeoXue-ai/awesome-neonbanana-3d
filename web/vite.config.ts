import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function copyDirRecursive(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Serves root `scenes/` and `data/` cleanly during `vite dev` / `vite preview`,
 * and copies them into `web/dist/` on `vite build` for zero-config GitHub Pages deploy.
 */
function awesomeDataPlugin(): Plugin {
  return {
    name: 'awesome-nano-banana-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (urlPath.startsWith('/scenes/') || urlPath.startsWith('/data/')) {
          const filePath = path.join(ROOT, urlPath.slice(1));
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            const mime: Record<string, string> = {
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.webp': 'image/webp',
              '.svg': 'image/svg+xml',
              '.json': 'application/json; charset=utf-8',
            };
            res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
            res.setHeader('Cache-Control', 'no-cache');
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
        next();
      });
    },
    closeBundle() {
      const distDir = path.join(__dirname, 'dist');
      copyDirRecursive(path.join(ROOT, 'scenes'), path.join(distDir, 'scenes'));
      copyDirRecursive(path.join(ROOT, 'data'), path.join(distDir, 'data'));
      const ogSrc = path.join(ROOT, 'assets', 'og-preview.png');
      if (fs.existsSync(ogSrc)) {
        fs.copyFileSync(ogSrc, path.join(distDir, 'og-preview.png'));
      }
    },
  };
}

export default defineConfig({
  root: __dirname,
  base: './',
  plugins: [awesomeDataPlugin()],
  build: {
    outDir: path.join(__dirname, 'dist'),
    emptyOutDir: true,
    target: 'es2022',
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
