const { chromium } = require("playwright-core");
const assert = require("assert");
const path = require("path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const url = `file://${path.resolve(__dirname, "..", "index.html").replace(/\\/g, "/")}`;
    await page.goto(url);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const quiz = await page.evaluate(() => LESSONS[0].quiz.map((q) => ({ answer: q.answer, options: q.options.length })));
    assert(quiz.length >= 3);

    await page.click('[data-tab="quiz"]');
    assert((await page.locator("#content").innerText()).includes("一次性测验"));
    assert.equal(await page.locator(".tab-btn .tab-status").count(), 3);
    assert.equal(await page.locator('.tab-btn[data-tab="notes"] .tab-status').count(), 0);
    assert.equal(await page.locator('.tab-btn[data-tab="quiz"] .tab-status.todo').count(), 1);
    assert.equal(await page.locator('[data-action="submit-quiz"]').isDisabled(), true);

    const pick = async (q, opt) => page.click(`[data-action="answer"][data-q="${q}"][data-opt="${opt}"]`);
    const state = async () => page.evaluate(() => JSON.parse(localStorage.getItem("cpp-academy-progress-v1")).lessons.l0.quiz);

    await pick(0, (quiz[0].answer + 1) % quiz[0].options);
    assert.equal(await page.locator(".option.correct").count(), 0);
    assert.equal(await page.locator(".option.wrong").count(), 0);
    assert.equal(await page.locator(".explain.show").count(), 0);
    const changed = (quiz[0].answer + 2) % quiz[0].options;
    await pick(0, changed);
    assert.equal(await page.locator(`[data-q="0"].option.selected`).count(), 1);
    assert.equal((await state()).submitted, false);
    assert.equal(await page.locator('[data-action="submit-quiz"]').isDisabled(), true);

    await pick(0, (quiz[0].answer + 1) % quiz[0].options);
    for (let i = 1; i < quiz.length; i++) {
      const opt = i <= 2 ? (quiz[i].answer + 1) % quiz[i].options : quiz[i].answer;
      await pick(i, opt);
    }
    assert.equal(await page.locator('[data-action="submit-quiz"]').isDisabled(), false);
    assert.equal(await page.locator(".explain.show").count(), 0);

    await page.click('[data-action="submit-quiz"]');
    await page.waitForSelector(".modal-backdrop.open .modal");
    assert((await page.locator(".modal-head h2").innerText()).includes("测验结果"));
    assert.equal(await page.locator(".quiz-result-hero.fail").count(), 1);
    assert((await page.locator(".quiz-result-wrong").innerText()).includes("错题 3 道"));

    await page.click('.modal [data-action="quiz-review"]');
    await page.waitForFunction(() => document.querySelector(".modal-head h2").innerText.includes("纠错解析"));
    assert.equal(await page.locator(".review-item").count(), quiz.length);
    assert.equal(await page.locator(".review-item.wrong").count(), 3);
    assert.equal(await page.locator(".review-explain").count(), quiz.length);
    assert((await page.locator(".review-answers").first().innerText()).includes("正确答案"));
    await page.check("#quizReviewOnlyWrong");
    await page.waitForFunction(() => document.querySelectorAll(".review-item").length === 3);
    assert.equal(await page.locator(".review-item.ok").count(), 0);

    await page.click('.modal [data-action="close-modal"]');
    await page.waitForFunction(() => !document.querySelector(".modal-backdrop").classList.contains("open"));
    assert.equal(await page.locator(".option.correct").count(), quiz.length);
    assert.equal(await page.locator(".option.wrong").count(), 3);
    assert.equal(await page.locator(".explain.show").count(), quiz.length);
    assert.equal(await page.locator(".option:not([disabled])").count(), 0);
    assert.equal(await page.locator('.tab-btn[data-tab="quiz"] .tab-status.ring').count(), 1);
    assert((await page.locator('.tab-btn[data-tab="quiz"] .tab-status').innerText()).includes("40%"));
    let saved = await state();
    assert.equal(saved.submitted, true);
    assert.equal(saved.passed, false);
    assert.equal(saved.attempts, 1);
    assert.equal(saved.best, quiz.length - 3);

    await page.reload();
    await page.click('[data-tab="quiz"]');
    assert.equal(await page.locator(".explain.show").count(), quiz.length);
    assert.equal(await page.locator('[data-action="quiz-result"]').count(), 1);
    await page.click('[data-action="reset-quiz"]');
    assert.equal(await page.locator(".option:not([disabled])").count(), quiz.length * quiz[0].options);
    assert.equal(await page.locator(".option.selected").count(), 0);
    saved = await state();
    assert.equal(saved.submitted, false);
    assert.equal(saved.answers && Object.keys(saved.answers).length, 0);
    assert.equal(saved.best, quiz.length - 3);

    for (let i = 0; i < quiz.length; i++) await pick(i, quiz[i].answer);
    await page.click('[data-action="submit-quiz"]');
    await page.waitForSelector(".modal-backdrop.open .modal");
    assert.equal(await page.locator(".quiz-result-hero.pass").count(), 1);
    assert.equal(await page.locator(".quiz-result-wrong").count(), 0);
    saved = await state();
    assert.equal(saved.passed, true);
    assert.equal(saved.best, quiz.length);
    assert.equal(saved.attempts, 2);
    assert.equal(saved.submitted, true);
    assert.equal(await page.locator('.tab-btn[data-tab="quiz"] .tab-status.done').count(), 1);

    await page.click('.modal [data-action="close-modal"]');
    await page.click('[data-tab="lecture"]');
    await page.click('[data-action="mark-read"]');
    assert.equal(await page.locator('.tab-btn[data-tab="lecture"] .tab-status.done').count(), 1);
    await page.click('[data-tab="lab"]');
    await page.click('[data-action="run-offline"]');
    await page.waitForFunction(() => document.querySelector("#outStatus") && /运行成功|运行失败/.test(document.querySelector("#outStatus").textContent));
    assert.equal(await page.locator('.tab-btn[data-tab="lab"] .tab-status.ring').count(), 1);
    assert((await page.locator('.tab-btn[data-tab="lab"] .tab-status').innerText()).includes("50%"));
    await page.click('[data-tab="notes"]');
    await page.fill("#noteInput", "我的第一条笔记");
    await page.click('[data-tab="lecture"]');
    assert.equal(await page.locator('.tab-btn[data-tab="notes"] .tab-status').count(), 0);
    assert.deepEqual(errors, []);
    console.log("PASS: one-shot quiz flow with result/correction modals, plus tab status icons (todo/ring/done) for lecture, lab and quiz (notes excluded); no page errors");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
