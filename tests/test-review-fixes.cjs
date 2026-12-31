const { chromium } = require("playwright-core");
const assert = require("assert");
const path = require("path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const url = `file://${path.resolve(__dirname, "..", "index.html").replace(/\\/g, "/")}`;
    await page.goto(url);
    await page.click('[data-tab="lab"]');
    await page.click('#tabBody [data-action="run-offline"]');
    await page.waitForTimeout(500);
    const output = await page.locator("#outputTerminal").innerText();
    assert(output.includes("18"));
    await page.click('[data-tab="lecture"]');
    await page.click('[data-tab="lab"]');
    assert.equal(await page.locator("#outputTerminal").innerText(), output);
    assert.equal(await page.locator("#dockOutputTerminal").innerText(), output);
    await page.reload();
    assert.equal(await page.locator("#outputTerminal").innerText(), output);

    let release;
    const gate = new Promise(resolve => { release = resolve; });
    let started;
    const began = new Promise(resolve => { started = resolve; });
    await page.route("https://race.test/v1/chat/completions", async route => {
      started();
      await gate;
      await route.fulfill({ json: { choices: [{ message: { content: "连接成功" } }] } });
    });
    await page.click("#settingsBtn");
    await page.fill("#setBaseUrl", "https://race.test/v1");
    await page.click('[data-action="test-ai"]');
    await began;
    await page.click('[data-action="save-settings"]');
    release();
    await page.waitForTimeout(300);
    await page.click("#settingsBtn");
    assert.equal(await page.inputValue("#setBaseUrl"), "https://race.test/v1");
    await page.click('[data-action="close-modal"]');
    await page.click('[data-dock="assistant"]');
    await page.fill("#codeEditor", "#include <iostream>\nint main(){int x=3; x=x*x; return 0;}");
    await page.fill("#aiInput", "解释当前代码");
    await page.click("#aiSend");
    await page.waitForTimeout(100);
    assert(!(await page.locator("#aiMessages .msg").last().innerText()).includes("指针保存的是地址"));
    assert.deepEqual(errors, []);
    console.log("PASS: output persistence, delayed settings race, multiplication classification, no page errors");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
