import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/yoeld/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';
const width = parseInt(process.argv[4] || '1440');

const screenshotDir = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir);

const existing = fs.readdirSync(screenshotDir).filter(f => f.endsWith('.png'));
const nums = existing.map(f => parseInt(f.match(/screenshot-(\d+)/)?.[1] || '0')).filter(Boolean);
const next = nums.length ? Math.max(...nums) + 1 : 1;
const filename = label ? `screenshot-${next}-${label}.png` : `screenshot-${next}.png`;
const outPath = path.join(screenshotDir, filename);

const browser = await puppeteer.launch({
  executablePath: 'C:/Users/yoeld/.cache/puppeteer/chrome/win64-146.0.7680.153/chrome-win64/chrome.exe',
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});
const page = await browser.newPage();
await page.setViewport({ width, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
// Force-reveal all animated elements for full-page screenshot
await page.evaluate(async () => {
  // Trigger all reveal elements immediately
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('on'));
  document.querySelectorAll('.hero-stats').forEach(el => el.style.opacity = '1');
  // Run stat counters to final values
  document.querySelectorAll('.count').forEach(el => {
    el.textContent = el.dataset.target;
  });
  // Slow scroll so IntersectionObserver also fires
  await new Promise(resolve => {
    let pos = 0;
    const total = document.body.scrollHeight;
    const steps = 20;
    const step = Math.ceil(total / steps);
    const id = setInterval(() => {
      window.scrollBy(0, step);
      pos += step;
      if (pos >= total) {
        window.scrollTo(0, 0);
        clearInterval(id);
        setTimeout(resolve, 600);
      }
    }, 60);
  });
});
await new Promise(r => setTimeout(r, 1000));
await page.screenshot({ path: outPath, fullPage: true });
await browser.close();
console.log('Screenshot saved:', outPath);
