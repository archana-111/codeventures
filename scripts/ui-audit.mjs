import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'tmp', 'ui-audit');
mkdirSync(outDir, { recursive: true });

const baseURL = process.env.AUDIT_URL ?? 'http://localhost:3000';
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];
const themes = ['dark', 'light'];
const homeSections = [
  'services',
  'credibility',
  'advantage',
  'portfolio',
  'process',
  'pricing',
  'founder',
  'perks',
  'faq',
  'apply',
];

const issues = [];

async function setTheme(page, theme) {
  await page.evaluate((mode) => {
    const root = document.documentElement;
    if (mode === 'light') root.classList.remove('dark');
    else root.classList.add('dark');
    localStorage.setItem('codeventures-theme', mode);
  }, theme);
  await page.waitForTimeout(250);
}

async function measureOverflow(page, label) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
    };
  });
  if (overflow.scrollWidth > overflow.clientWidth + 2) {
    issues.push(
      `${label}: horizontal overflow ${overflow.scrollWidth}px > ${overflow.clientWidth}px`
    );
  }
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    for (const theme of themes) {
      await page.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
      await setTheme(page, theme);
      await page.goto(baseURL, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await setTheme(page, theme);
      await page.waitForTimeout(400);

      const prefix = `${theme}-${viewport.name}`;
      await page.screenshot({
        path: join(outDir, `${prefix}-home.png`),
        fullPage: true,
      });
      await measureOverflow(page, `${prefix} home`);

      for (const id of homeSections) {
        const el = page.locator(`#${id}`);
        if ((await el.count()) === 0) {
          issues.push(`${prefix}: missing #${id}`);
          continue;
        }
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        await el.screenshot({
          path: join(outDir, `${prefix}-${id}.png`),
        });
      }

      await page.goto(`${baseURL}/blog`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await setTheme(page, theme);
      await page.waitForTimeout(400);
      await page.screenshot({
        path: join(outDir, `${prefix}-blog.png`),
        fullPage: true,
      });
      await measureOverflow(page, `${prefix} blog`);
    }
  }

  await browser.close();

  if (issues.length) {
    console.error('UI audit issues:\n' + issues.map((i) => `- ${i}`).join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`UI audit complete. Screenshots in ${outDir}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
