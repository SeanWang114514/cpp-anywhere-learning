const { chromium } = require("playwright-core");
const assert = require("assert");
const path = require("path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`file://${path.resolve(__dirname, "..", "index.html").replace(/\\/g, "/")}`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const noteState = async () => page.evaluate(() => JSON.parse(localStorage.getItem("cpp-academy-progress-v1")).lessons.l0.notes || "");

    await page.click('[data-tab="notes"]');
    await page.click('[data-action="ai-note-summary"]');
    await page.waitForFunction(() => document.querySelector("#noteInput").value.includes("本课要点"));
    let note = await page.inputValue("#noteInput");
    assert(note.includes("学习总结") && note.includes("速查卡"));
    assert((await page.locator("#noteAiStatus").innerText()).includes("已写入笔记"));
    assert((await page.locator("#toastWrap").innerText()).includes("AI 总结已写入笔记"));
    assert.equal(await noteState(), note);

    await page.fill("#noteInput", "旧的手写笔记");
    await page.click('[data-action="ai-note-rewrite"]');
    await page.waitForFunction(() => !document.querySelector("#noteInput").value.includes("旧的手写笔记"));
    note = await page.inputValue("#noteInput");
    assert(note.includes("学习总结") && note.includes("本课要点"));
    assert.equal(await noteState(), note);

    await page.click('[data-dock="assistant"]');
    await page.fill("#aiInput", "帮我总结一下并写入笔记");
    await page.click("#aiSend");
    await page.waitForFunction(() => document.querySelector("#aiMessages").innerText.includes("学习总结"));
    assert((await noteState()).includes("本课要点"));
    assert(!(await page.locator("#aiMessages").innerText()).includes("```note"));

    await page.route("https://notes.test/v1/chat/completions", async (route) => {
      const body = route.request().postDataJSON();
      const last = body.messages[body.messages.length - 1].content;
      let content = "好的。\n\n```note\n## AI 改写笔记\n- 重点一\n```";
      if (last.includes("只输出笔记正文") && last.includes("现有笔记")) content = "## 在线整理\n- 整理要点";
      else if (last.includes("只输出总结正文")) content = "## 在线总结\n- 在线要点";
      else if (last.includes("追加")) content = "收到。\n\n```note-append\n## 追加内容\n- 追加要点\n```";
      await route.fulfill({ json: { choices: [{ message: { content } }] } });
    });

    await page.click("#aiSettingsBtn");
    await page.check("#setAiEnabled");
    await page.fill("#setBaseUrl", "https://notes.test/v1");
    await page.fill("#setModel", "note-model");
    await page.click('[data-action="save-settings"]');

    await page.fill("#aiInput", "帮我更新笔记");
    await page.click("#aiSend");
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("cpp-academy-progress-v1")).lessons.l0.notes === "## AI 改写笔记\n- 重点一");
    const chatText = await page.locator("#aiMessages").innerText();
    assert(chatText.includes("好的"));
    assert(!chatText.includes("```note"));
    assert(!chatText.includes("重点一"));
    assert((await page.locator("#toastWrap").innerText()).includes("AI 已更新笔记"));

    await page.fill("#aiInput", "继续追加笔记");
    await page.click("#aiSend");
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("cpp-academy-progress-v1")).lessons.l0.notes.includes("## 追加内容"));
    note = await noteState();
    assert(note.includes("## AI 改写笔记") && note.includes("## 追加内容"));

    await page.click('[data-tab="notes"]');
    await page.click('[data-action="ai-note-summary"]');
    await page.waitForFunction(() => document.querySelector("#noteInput").value.includes("## 在线总结"));
    note = await page.inputValue("#noteInput");
    assert(note.includes("## 追加内容") && note.includes("## 在线总结"));

    await page.click('[data-action="ai-note-rewrite"]');
    await page.waitForFunction(() => document.querySelector("#noteInput").value.includes("## 在线整理"));
    note = await page.inputValue("#noteInput");
    assert(!note.includes("## 在线总结"));
    assert.equal(await noteState(), note);

    assert.deepEqual(errors, []);
    console.log("PASS: offline AI summary/rewrite, chat note/note-append directives, online note buttons, textarea and localStorage sync; no page errors");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
