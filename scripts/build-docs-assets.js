'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const { ROOT } = require('./lib/icons');

// Independent entry points measure one named import with the framework external.
async function measureBundles() {
  const { build } = require('esbuild');
  const { gzipSync } = require('node:zlib');
  const icons = require('../packages/core/dist/manifest.json');
  const sizes = {};
  for (const kind of ['React', 'Vue', 'Core']) {
    const entry = path.join(ROOT, 'packages', kind.toLowerCase(), 'dist/esm/index.js');
    const result = await build({
      entryPoints: Object.keys(icons), outdir: 'dist', bundle: true, format: 'esm',
      write: false, minify: true, external: ['react', 'vue'],
      plugins: [{
        name: 'single-icon',
        setup(build) {
          build.onResolve({ filter: /Icon$/ }, args => ({ path: args.path, namespace: 'icon' }));
          build.onLoad({ filter: /.*/, namespace: 'icon' }, args => ({
            contents: `export { ${args.path} } from ${JSON.stringify(entry)};`, resolveDir: ROOT,
          }));
        },
      }],
    });
    sizes[kind] = Object.fromEntries(result.outputFiles.map(file =>
      [path.basename(file.path, '.js'), gzipSync(file.contents).length]));
  }
  return sizes;
}

async function main() {
  const publicDir = path.join(ROOT, 'apps/docs/public');
  const output = path.join(publicDir, 'icons');
  await fs.rm(output, { recursive: true, force: true });
  await fs.cp(path.join(ROOT, 'optimized'), output, { recursive: true });
  await fs.writeFile(path.join(output, 'sizes.json'), JSON.stringify(await measureBundles()));
  await sharp(path.join(publicDir, 'social-card.svg')).png().toFile(path.join(publicDir, 'social-card.png'));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
