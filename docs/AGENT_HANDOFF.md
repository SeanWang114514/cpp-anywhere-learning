# Agent Handoff

## 当前状态

- 根目录 `index.html` 是已经构建好的单文件交付物，打开即可使用。
- 源码位于 `src/`，构建输入位于 `vendor/` 与 `assets/`。
- 课程数据当前包含 `l0` 到 `l5` 共 6 课，使用 `window.LESSONS` 注入页面。
- 离线运行器是 JSCPP 子集，不等同于完整 C++17；在线按钮使用 Godbolt `g122`，受网络和服务可用性影响。
- 进度、笔记、主题和助教设置保存在浏览器 `localStorage`，不要把浏览器存储内容或 API key 提交到仓库。

## 构建链

`npm run build` 执行 `scripts/build.cjs`。脚本只读取仓库内的文件，输出 `index.html`，并在注入前拒绝包含 `</script>` 的 JavaScript 文本，以免破坏 HTML。构建不会下载依赖，也不会执行课程代码。

## 回归验证

`npm test` 先运行静态构建检查，再运行两个 Playwright 测试：

1. `tests/test-dock.cjs`：停靠栏、编辑器/stdin/笔记同步、离线输出、答案展示、7 个编辑器主题、模型列表和响应式行为。
2. `tests/test-review-fixes.cjs`：输出跨标签和刷新保留、延迟 AI 请求不覆盖已保存设置、普通乘法不误判为指针、无页面错误。

测试默认读取 `CHROME_PATH` 环境变量；Windows 默认回退到 `C:\Program Files\Google\Chrome\Application\chrome.exe`。

## 已知边界

- JSCPP 对 `std::string`、`std::vector`、完整类/模板/引用语义支持有限；课程已在相关位置给出提示。
- 在线 AI 和在线 g++ 需要用户自己的网络环境或 API 设置，不能作为离线验收条件。
- `index.html` 体积较大，因为包含 bundle、课程数据和图片，这是单文件交付的有意取舍。
- 如果新增课程图片，需要同步更新 `scripts/build.cjs` 中的图片列表。

## 后续建议

- 把课程数据和图片继续按 lesson 拆分时，保持 `window.LESSONS`、`window.COURSE_IMAGES` 和 `window.HERO_IMG` 的兼容接口。
- 变更编辑器、运行器、localStorage schema 或 Godbolt 请求体时，先运行完整 `npm test`。
- 发布前检查 `git diff --stat`、构建产物大小，并确认没有把本地 API key、浏览器截图或临时输出加入仓库。

## 2026-12-31 更新

- src/dock-resize.js 为唯一调宽实现，由构建脚本内嵌；不要重复注入。
- src/app.js 中划词功能仅追加草稿，不发送模型请求。
- 新增 tests/test-selection-resize.cjs 和 tests/test-curriculum.cjs，npm test 已包含它们。
- 课程保留 l0—l5，共 37 节；来源与先修/题目/验收安排见 curriculum-sources.md。
- 默认代码已适配 JSCPP；完整流状态检查另列真实 C++17 示例。
