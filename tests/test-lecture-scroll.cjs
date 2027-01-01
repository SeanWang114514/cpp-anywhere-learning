const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);
    await page.waitForTimeout(350);

    const scrollTop = () => page.evaluate(() => Math.round(document.getElementById("main").scrollTop));
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("cpp-academy-progress-v1")).lessons.l0.lectureScroll);
    const btnInfo = () => page.evaluate(() => {
      const btn = document.getElementById("backTopBtn");
      const rect = btn.getBoundingClientRect();
      const panel = document.getElementById("aiPanel").getBoundingClientRect();
      return { hidden: btn.hidden, right: rect.right, panelLeft: panel.left };
    });

    assert(await page.evaluate(() => {
      const main = document.getElementById("main");
      return main.scrollHeight - main.clientHeight > 1000;
    }), "lecture should be long enough to scroll");

    await page.evaluate(() => { document.getElementById("main").scrollTop = 760; });
    await page.waitForFunction(() => !document.getElementById("backTopBtn").hidden, null, { timeout: 3000 });
    assert.equal(await scrollTop(), 760);
    let btn = await btnInfo();
    assert.equal(btn.hidden, false, "back-to-top button should appear after scrolling down");
    assert(btn.right <= btn.panelLeft && btn.right > btn.panelLeft - 60, "button should sit on the right side of the lecture pane");

    await page.click('[data-tab="lab"]');
    await page.waitForFunction(() => document.getElementById("main").scrollTop < 5, null, { timeout: 4000 });
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("cpp-academy-progress-v1")).tab), "lab");
    assert.equal((await btnInfo()).hidden, true, "back-to-top button should hide outside the lecture tab");

    await page.click('[data-tab="lecture"]');
    await page.waitForFunction(() => document.querySelector(".tab-btn.active")?.dataset.tab === "lecture");
    await page.waitForTimeout(80);
    assert.equal(await scrollTop(), 760, "returning to lecture should restore the remembered position");
    assert.equal(await saved(), 760, "lecture scroll position should be persisted per lesson");
    assert.equal((await btnInfo()).hidden, false, "back-to-top button should be shown at the restored position");

    await page.click("#backTopBtn");
    await page.waitForFunction(() => document.getElementById("main").scrollTop < 5, null, { timeout: 5000 });
    await page.waitForTimeout(80);
    assert.equal((await btnInfo()).hidden, true, "back-to-top button should hide at the top");

    await page.evaluate(() => { document.getElementById("main").scrollTop = 620; });
    await page.waitForTimeout(160);
    await page.reload();
    await page.waitForFunction(() => Math.round(document.getElementById("main").scrollTop) === 620, null, { timeout: 4000 });
    assert.equal(await scrollTop(), 620, "lecture scroll position should survive a reload");
    assert.equal((await btnInfo()).hidden, false);
    assert.deepEqual(errors, []);
    console.log("PASS: lecture scroll position is remembered across lab, restored directly, persisted on reload, and the right-side back-to-top button shows/scrolls/hides correctly; no page errors");
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
