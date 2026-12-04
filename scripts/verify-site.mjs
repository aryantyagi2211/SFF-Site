import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const distDir = path.resolve('dist');
const stitchHtmlDir = path.resolve('docs/stitch-reference/html');
const stitchRefDir = path.resolve('docs/stitch-reference');
const siteShotsDir = path.resolve('docs/site-screenshots');

fs.mkdirSync(stitchRefDir, { recursive: true });
fs.mkdirSync(siteShotsDir, { recursive: true });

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
      const addr = server.address();
      resolve({ server, port: addr.port });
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

const VIEWPORTS = [1440, 1024, 768, 390];

const { server, port } = await startStaticServer(distDir);
const baseUrl = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});

const summary = {
  baseUrl,
  routes: [],
};

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  // 1. Render Stitch reference HTMLs to PNGs (1440 and 390)
  for (const r of ROUTES.slice(0, 21)) {
    const htmlFile = path.join(stitchHtmlDir, `${r.id}.html`);
    if (fs.existsSync(htmlFile)) {
      const fileUrl = `file:///${htmlFile.replace(/\\/g, '/')}`;
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(fileUrl, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(stitchRefDir, `${r.id}-1440.png`), fullPage: false });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(100);
      await page.screenshot({ path: path.join(stitchRefDir, `${r.id}-390.png`), fullPage: false });
    }
  }

  // 2. Verify all 22 built routes (axe + screenshots at 4 viewports + overflow check)
  for (const r of ROUTES) {
    const routeReport = { route: r.route, id: r.id, axeViolations: [], overflow: {} };
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}${r.route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(150);

    const axeResults = await new AxeBuilder({ page }).analyze();
    routeReport.axeViolations = axeResults.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    }));

    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.waitForTimeout(100);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      routeReport.overflow[width] = hasOverflow;
      await page.screenshot({
        path: path.join(siteShotsDir, `${r.id}-${width}.png`),
        fullPage: false,
      });
    }

    summary.routes.push(routeReport);
    console.log(
      `${r.route} | axe=${routeReport.axeViolations.length} | overflow=${JSON.stringify(routeReport.overflow)}`,
    );
  }
} finally {
  await browser.close();
  server.close();
}

fs.writeFileSync(path.resolve('docs/verify-summary.json'), JSON.stringify(summary, null, 2));
