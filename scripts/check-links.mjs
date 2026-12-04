import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(distDir);

const broken = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('#') ||
      href.startsWith('[')
    ) {
      continue;
    }
    const clean = href.split('#')[0].split('?')[0];
    if (!clean) continue;
    const rel = clean.replace(/^\//, '');
    const candidates = [
      path.join(distDir, rel),
      path.join(distDir, rel, 'index.html'),
      path.join(distDir, `${rel}.html`),
    ];
    if (!candidates.some((c) => fs.existsSync(c))) {
      broken.push({ file: path.relative(distDir, file), href });
    }
  }
}

if (broken.length > 0) {
  console.error('Broken internal links found:', broken);
  process.exit(1);
}
console.log(`Checked ${htmlFiles.length} HTML files — 0 broken internal links.`);
