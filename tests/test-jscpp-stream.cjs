const { chromium } = require("playwright-core");
const assert = require("assert");
const path = require("path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`file://${path.resolve(__dirname, "..", "index.html").replace(/\\/g, "/")}`);
    const results = await page.evaluate(() => {
      const run = (code, input) => {
        let output = "";
        try {
          const rc = JSCPP.run(code, input, { stdio: { write(s) { output += s; } }, maxTimeout: 3500 });
          return { rc, output };
        } catch (e) {
          return { error: e.message, output };
        }
      };
      const userCode = `#include <iostream>
using namespace std;
int main() {
  int age = 0;
  int year = 0;
  cout << "this year is:";
  if (!(cin >> year) || year < 1000) {
    cout << "error isnput" << endl;
    return 1;
  }
  cout << "your age:";
  if (!(cin >> age) || age < 0 || age > 150 || (year - age) < 0) {
    cout << "error isnput" << endl;
    return 1;
  }
  cout << "you birth in " << year - age << endl;
  return 0;
}`;
      const loopCode = `#include <iostream>
using namespace std;
int main() { int x, sum = 0; while (cin >> x) sum += x; cout << sum; return 0; }`;
      const ifCode = `#include <iostream>
using namespace std;
int main() { int x = 0; if (cin >> x) cout << "ok" << x; else cout << "fail"; return 0; }`;
      const bangCode = `#include <iostream>
using namespace std;
int main() { int x = 0; cin >> x; if (!cin) cout << "bad"; else cout << "good" << x; return 0; }`;
      const shortCode = `#include <iostream>
using namespace std;
int main() { int year, age; cin >> year >> age; cout << "出生年份: " << year - age << endl; return 0; }`;
      return {
        valid: run(userCode, "2026\n15\n"),
        nonNumeric: run(userCode, "abc\n15\n"),
        empty: run(userCode, ""),
        missingAge: run(userCode, "2026\n"),
        yearTooSmall: run(userCode, "999\n15\n"),
        ageTooBig: run(userCode, "2026\n200\n"),
        whileSum: run(loopCode, "1 2 3\n"),
        ifOk: run(ifCode, "7\n"),
        ifEmpty: run(ifCode, ""),
        bangCin: run(bangCode, "abc"),
        shortInput: run(shortCode, "17"),
        uninitZero: run(`#include <iostream>
using namespace std;
int main() { int a, b; cout << a << "|" << b; return 0; }`, ""),
      };
    });
    for (const [name, r] of Object.entries(results)) assert.equal(r.error, undefined, `${name}: ${r.error}`);
    assert.equal(results.valid.rc, 0);
    assert(results.valid.output.includes("you birth in 2011"), results.valid.output);
    for (const name of ["nonNumeric", "empty", "missingAge", "yearTooSmall", "ageTooBig"]) {
      assert.equal(results[name].rc, 1, `${name} rc`);
      assert(results[name].output.includes("error isnput"), `${name} output: ${results[name].output}`);
    }
    assert.equal(results.whileSum.output.trim(), "6");
    assert.equal(results.ifOk.output, "ok7");
    assert.equal(results.ifEmpty.output, "fail");
    assert.equal(results.bangCin.output, "bad");
    assert.equal(results.shortInput.rc, 0);
    assert.equal(results.shortInput.output.trim(), "出生年份: 17");
    assert.equal(results.uninitZero.output, "0|0");
    assert.deepEqual(errors, []);
    console.log("PASS: JSCPP istream operator!, failbit on bad/missing input, and uninitialized primitives default to 0 (no NaN overflow)");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
