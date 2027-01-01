const { chromium } = require("playwright-core");
const assert = require("assert");
const path = require("path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`file://${path.resolve(__dirname, "..", "index.html").replace(/\\/g, "/")}`);

  let calls = 0;
  await page.route("https://slow.test/v1/chat/completions", async (route) => {
    calls += 1;
    if (calls === 1) {
      await new Promise((r) => setTimeout(r, 3000));
      try {
        await route.fulfill({ json: { choices: [{ message: { content: "迟到回复" } }] } });
      } catch (e) {}
      return;
    }
    await route.fulfill({ json: { choices: [{ message: { content: "第二次回复" } }] } });
  });

  await page.click("#aiOpenBtn");
  await page.click('[data-dock="assistant"]');
  assert.equal(await page.locator("#aiSend").evaluate((el) => el.classList.contains("stop")), false);
  assert.equal(await page.locator("#aiSend").getAttribute("title"), "发送");

  await page.click("#aiSettingsBtn");
  await page.check("#setAiEnabled");
  await page.fill("#setBaseUrl", "https://slow.test/v1");
  await page.fill("#setModel", "slow-model");
  await page.click('[data-action="save-settings"]');

  await page.fill("#aiInput", "会被中止的问题");
  await page.click("#aiSend");
  await page.waitForSelector("#aiSend.stop");
  assert.equal(await page.locator("#aiSend").getAttribute("title"), "中止当前回答");
  assert.equal(await page.locator("#aiSend").isDisabled(), false);
  assert((await page.locator("#aiMessages").innerText()).includes("正在处理"));

  await page.click("#aiSend");
  await page.waitForFunction(() => !document.querySelector("#aiSend").classList.contains("stop"));
  const afterAbort = await page.locator("#aiMessages").innerText();
  assert(afterAbort.includes("会被中止的问题"));
  assert(!afterAbort.includes("正在处理"));
  assert(!afterAbort.includes("迟到回复"));
  assert.equal(await page.locator("#aiSend").getAttribute("title"), "发送");
  assert((await page.locator("#toastWrap").innerText()).includes("已中止本次回答"));

  await page.waitForTimeout(3300);
  const afterLate = await page.locator("#aiMessages").innerText();
  assert(!afterLate.includes("迟到回复"));
  assert(!afterLate.includes("正在处理"));

  await page.fill("#aiInput", "第二个问题");
  await page.click("#aiSend");
  await page.waitForFunction(() => document.querySelector("#aiMessages").innerText.includes("第二次回复"));
  assert.equal(await page.locator("#aiSend").evaluate((el) => el.classList.contains("stop")), false);
  assert.equal(calls, 2);

  assert.deepEqual(errors, []);
  await browser.close();
  console.log("PASS: single send/stop button toggles to stop during request, aborts it, drops late reply, keeps question, restores send, allows next request; no page errors");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
