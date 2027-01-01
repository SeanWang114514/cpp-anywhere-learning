const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const template = read("src/template.html");
const styles = read("src/styles.css");
const jscpp = read("vendor/jscpp.bundle.js");
const lessons = read("src/lessons.js");
const app = read("src/app.js");
const dockResize = read("src/dock-resize.js");
const heroB64 = fs.readFileSync(path.join(root, "assets", "img-l0.jpg")).toString("base64");
const pictures = Object.fromEntries(Array.from({ length: 6 }, (_, i) => {
  const name = `img-l${i}.jpg`;
  return [`l${i}`, `data:image/jpeg;base64,${fs.readFileSync(path.join(root, "assets", name)).toString("base64")}`];
}));
const iconDir = path.join(root, "assets", "icons");
const icons = Object.fromEntries(fs.readdirSync(iconDir).filter(name => name.endsWith(".png")).sort().map(name => {
  const key = path.basename(name, ".png");
  return [key, `data:image/png;base64,${fs.readFileSync(path.join(iconDir, name)).toString("base64")}`];
}));
const hero = `window.HERO_IMG = "data:image/jpeg;base64,${heroB64}"; window.COURSE_IMAGES = ${JSON.stringify(pictures)}; window.UI_ICONS = ${JSON.stringify(icons)};`;

for (const [name, text] of [["jscpp", jscpp], ["lessons", lessons], ["hero", hero], ["app", app], ["dock-resize", dockResize]]) {
  if (/<\/script/i.test(text)) throw new Error(`${name} contains </script>`);
}

let html = template;
for (const [token, value] of [["/*__STYLES__*/", styles], ["/*__JSCPP__*/", jscpp], ["/*__LESSONS__*/", lessons], ["/*__HERO__*/", hero], ["/*__APP__*/", app], ["/*__DOCK_RESIZE__*/", dockResize]]) {
  if (!html.includes(token)) throw new Error(`missing placeholder ${token}`);
  html = html.split(token).join(value);
}
fs.writeFileSync(path.join(root, "index.html"), html, "utf8");
console.log(`built index.html (${Buffer.byteLength(html)} bytes)`);
