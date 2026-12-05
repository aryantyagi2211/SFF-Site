import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const distDir = path.resolve('dist');
const outDir = path.resolve('docs/backdrop-check');
fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      let filePath = path.join(rootDir, reqPath === '/' ? 'index.html' : reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        const htmlCandidate = `${filePath}.html`;
        if (fs.existsSync(htmlCandidate)) filePath = htmlCandidate;
      }
      if (!fs.existsSync(filePath)) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath);
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

const ROUTES = [
  { route: '/', id: '01-home' },
  { route: '/how-it-works', id: '02-how-it-works' },
  { route: '/features', id: '03-features' },
  { route: '/who-its-for', id: '04-who-its-for' },
  { route: '/why-different', id: '05-why-different' },
  { route: '/devices', id: '06-devices' },
  { route: '/download', id: '07-download' },
  { route: '/voice-guide', id: '08-voice-guide' },
  { route: '/privacy', id: '09-privacy' },
  { route: '/faq', id: '10-faq' },
  { route: '/roadmap', id: '11-roadmap' },
  { route: '/about', id: '12-about' },
  { route: '/download-started', id: '13-download-started' },
  { route: '/quick-start', id: '14-quick-start' },
  { route: '/results-and-tips', id: '15-results-and-tips' },
  { route: '/speed', id: '16-speed' },
  { route: '/under-the-hood', id: '17-under-the-hood' },
  { route: '/settings', id: '18-settings' },
  { route: '/test-results', id: '19-test-results' },
  { route: '/whats-new', id: '20-whats-new' },
  { route: '/licenses', id: '21-licenses' },
  { route: '/404', id: '22-404' },
];

const { server, port } = await startStaticServer(distDir);
const baseUrl = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});

const report = [];

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();

  for (const r of ROUTES) {
    const entry = {
      route: r.route,
      desktopFixedTopOk: true,
      desktopMarginNoOverlap: true,
      desktopStripIdentical: true,
      mobileNoPlatformsOrRings: true,
    };

    // Desktop 1440px check
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}${r.route}`, { waitUntil: 'networkidle' });

    const desktopCheck = await page.evaluate(() => {
      const main = document.getElementById('main-content');
      const mainRect = main ? main.getBoundingClientRect() : null;
      const plats = Array.from(document.querySelectorAll('[data-backdrop-platform]'));
      const rings = Array.from(document.querySelectorAll('[data-collectible-ring]'));
      let overlap = false;
      if (mainRect) {
        for (const el of [...plats, ...rings]) {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          const horizOverlap = rect.right > mainRect.left + 2 && rect.left < mainRect.right - 2;
          if (horizOverlap) overlap = true;
        }
      }
      return { overlap };
    });
    entry.desktopMarginNoOverlap = !desktopCheck.overlap;

    const stripShots = [];
    for (const pct of [0, 50, 100]) {
      await page.evaluate((p) => {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo(0, Math.round((maxY * p) / 100));
      }, pct);
      await page.waitForTimeout(80);

      const bdTop = await page.evaluate(() => {
        const bd = document.querySelector('[data-level-backdrop]');
        return bd ? Math.round(bd.getBoundingClientRect().top) : -1;
      });
      if (bdTop !== 0) entry.desktopFixedTopOk = false;

      await page.screenshot({
        path: path.join(outDir, `${r.id}-1440-s${pct}.png`),
        fullPage: false,
      });

      // Capture left uncovered margin strip (x: 32..88, y: 140..360) to prove pixel-identical fixed backdrop
      const stripBuf = await page.screenshot({
        clip: { x: 32, y: 140, width: 56, height: 220 },
      });
      stripShots.push(stripBuf);
    }

    if (stripShots.length === 3) {
      entry.desktopStripIdentical =
        stripShots[0].equals(stripShots[1]) && stripShots[1].equals(stripShots[2]);
    }

    // Mobile 390px check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(80);
    const mobileHidden = await page.evaluate(() => {
      const plats = Array.from(document.querySelectorAll('[data-backdrop-platform]'));
      const rings = Array.from(document.querySelectorAll('[data-collectible-ring]'));
      return [...plats, ...rings].every((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width === 0 && rect.height === 0;
      });
    });
    entry.mobileNoPlatformsOrRings = mobileHidden;

    for (const pct of [0, 50, 100]) {
      await page.evaluate((p) => {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo(0, Math.round((maxY * p) / 100));
      }, pct);
      await page.waitForTimeout(60);
      await page.screenshot({
        path: path.join(outDir, `${r.id}-390-s${pct}.png`),
        fullPage: false,
      });
    }

    report.push(entry);
    console.log(
      `${r.route} | fixed=${entry.desktopFixedTopOk} | stripIdentical=${entry.desktopStripIdentical} | noOverlap=${entry.desktopMarginNoOverlap} | mobileClean=${entry.mobileNoPlatformsOrRings}`,
    );
  }
} finally {
  await browser.close();
  server.close();
}

fs.writeFileSync(path.join(outDir, 'backdrop-report.json'), JSON.stringify(report, null, 2));
