const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const marker of ["/*__STYLES__*/", "/*__JSCPP__*/", "/*__LESSONS__*/", "/*__HERO__*/", "/*__APP__*/", "/*__DOCK_RESIZE__*/"]) {
  if (html.includes(marker)) throw new Error(`unexpanded build marker: ${marker}`);
}
for (const needle of ["C++ 随处学", "window.LESSONS", "JSCPP", "AI"])
  if (!html.includes(needle)) throw new Error(`built HTML missing ${needle}`);
console.log(`build check passed (${Buffer.byteLength(html)} bytes)`);
