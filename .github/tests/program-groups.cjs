// Run against a served site: BASE_URL=http://127.0.0.1:4000 node .github/tests/program-groups.cjs
// Requires Playwright to be available through Node's module resolution (e.g. NODE_PATH).
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4000';
const cases = [
  { name: 'desktop', width: 1366, height: 768, mobile: false },
  { name: 'mobile portrait', width: 390, height: 844, mobile: true },
  { name: 'mobile landscape', width: 844, height: 390, mobile: true },
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const viewport of cases) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        isMobile: viewport.mobile,
        hasTouch: viewport.mobile,
        reducedMotion: 'reduce',
      });
      try {
        const page = await context.newPage();
        if (process.env.DISABLE_PROGRAM_SCROLL === '1') {
          await page.route('**/js/program-groups.js*', (route) => route.fulfill({ contentType: 'application/javascript', body: '' }));
        }
        await page.goto(`${baseURL}/planetarium/`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const groups = page.locator('.program-group');
        const summaries = page.locator('.program-group > summary');
        assert.equal(await groups.count(), 3);
        await page.evaluate(() => {
          window.programScrolls = 0;
          const original = Element.prototype.scrollIntoView;
          Element.prototype.scrollIntoView = function (...args) {
            if (this.matches('.program-group > summary')) window.programScrolls++;
            return original.apply(this, args);
          };
        });
        const settle = () => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const state = async (index) => assert.deepEqual(await groups.evaluateAll((items) => items.map((item) => item.open)), [0, 1, 2].map((i) => i === index));
        const scrollCount = () => page.evaluate(() => window.programScrolls);
        const click = async (index) => {
          if (viewport.mobile) await summaries.nth(index).tap();
          else await summaries.nth(index).click();
          await settle();
        };
        const checkStart = async (index, label) => {
          const rect = await summaries.nth(index).evaluate((summary) => {
            const { top, bottom } = summary.getBoundingClientRect();
            return { top, bottom, viewportHeight: innerHeight };
          });
          assert.ok(rect.top >= -1 && rect.top <= 2 && rect.bottom <= rect.viewportHeight, `${label}: ${JSON.stringify(rect)}`);
          console.log(`  ${label}: top=${rect.top.toFixed(1)}, bottom=${rect.bottom.toFixed(1)}`);
        };

        await state(-1);
        await click(0);
        await state(0);
        assert.equal(await scrollCount(), 0, 'first open must not force a scroll');
        const firstSummary = await summaries.nth(0).evaluate((summary) => {
          const { top, bottom } = summary.getBoundingClientRect();
          return { top, bottom, viewportHeight: innerHeight };
        });
        assert.ok(firstSummary.top >= -1 && firstSummary.bottom <= firstSummary.viewportHeight + 1, `first open: ${JSON.stringify(firstSummary)}`);
        const firstHeight = await groups.nth(0).evaluate((group) => group.getBoundingClientRect().height);
        assert.ok(firstHeight > viewport.height, `first section must be longer than the viewport: ${firstHeight}`);
        // Playwright may scroll before the click to reach the next summary, like a user.
        // No test scrolling takes place after activation: the resulting position is the fix.
        await click(1);
        await state(1);
        await checkStart(1, 'first → second');
        assert.equal(await scrollCount(), 1);
        await click(0);
        await state(0);
        assert.equal(await scrollCount(), 2);
        await checkStart(0, 'second → first');
        await click(0);
        await state(-1);
        assert.equal(await scrollCount(), 2, 'closing must not force a scroll');

        await summaries.nth(0).focus();
        await page.keyboard.press('Enter');
        await settle();
        await state(0);
        assert.equal(await scrollCount(), 2, 'keyboard first open must not force a scroll');
        await summaries.nth(1).focus();
        await page.keyboard.press('Space');
        await settle();
        await state(1);
        assert.equal(await scrollCount(), 3);
        await checkStart(1, 'keyboard first → second');
        await page.keyboard.press('Enter');
        await settle();
        await state(-1);
        assert.equal(await scrollCount(), 3, 'keyboard close must not force a scroll');
        console.log(`PASS ${viewport.name} ${viewport.width}x${viewport.height}`);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
