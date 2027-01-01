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

  let requestedUrl = "";
  await page.route("https://models.test/v1/models", (route) => {
    requestedUrl = route.request().url();
    route.fulfill({ json: { data: [{ id: "test-model-a" }, { id: "test-model-b" }] } });
  });

  await page.click("#settingsBtn");
  await page.fill("#setBaseUrl", "models.test/v1/chat/completions");
  await page.click("#fetchModelsBtn");
  await page.waitForFunction(() => document.querySelector("#modelFetchStatus").textContent.includes("已获取 2 个模型"));
  assert.equal(requestedUrl, "https://models.test/v1/models");
  assert.equal(await page.locator("#modelSelect option").count(), 2);

  await page.route("https://bad.test/v1/models", (route) => route.abort());
  await page.fill("#setBaseUrl", "https://bad.test/v1");
  await page.click("#fetchModelsBtn");
  await page.waitForFunction(() => document.querySelector("#modelFetchStatus").textContent.includes("无法连接服务"));
  const networkMessage = await page.locator("#modelFetchStatus").textContent();
  assert(networkMessage.includes("CORS"));

  await page.route("https://nomodels.test/v1/models", (route) => route.fulfill({ status: 404, body: "" }));
  await page.fill("#setBaseUrl", "https://nomodels.test/v1");
  await page.click("#fetchModelsBtn");
  await page.waitForFunction(() => document.querySelector("#modelFetchStatus").textContent.includes("没有 /models 接口"));
  const missingMessage = await page.locator("#modelFetchStatus").textContent();
  assert(missingMessage.includes("手动填写模型名"));

  await page.fill("#setBaseUrl", "ftp://bad.test/v1");
  await page.click("#fetchModelsBtn");
  await page.waitForFunction(() => document.querySelector("#modelFetchStatus").textContent.includes("只支持 http:// 或 https://"));

  assert.deepEqual(errors, []);
  await browser.close();
  console.log("PASS: base URL normalization, friendly Failed to fetch message, 404 fallback, protocol validation; no page errors");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
