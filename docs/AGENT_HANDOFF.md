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
3. `tests/test-ai-errors.cjs`：Base URL 归一化、Failed to fetch 中文提示、模型列表 404 与不合法协议。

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
- 默认代码已适配 JSCPP；`!(cin >> x)`、`if (cin >> x)`、`while (cin >> x)`、`!cin` 流状态判断已由 JSCPP 补丁支持。

## 2026-12-31 JSCPP 流状态补丁

- `vendor/jscpp.bundle.js` 中 istream 新增 `operator!`（读取 failbit/eofbit），修复 `!(cin >> year)` 报 `method o(!) is not defined in istream`。
- 新增 `tests/test-jscpp-stream.cjs` 覆盖有效输入、非数字、缺失输入、越界输入及 `if/while/!cin` 写法；已加入 `npm test`。

## 2026-12-31 一次性测验

- 测验改为作答阶段只记录选择（可修改、不显示对错），全部答完后点「交卷检查」一次性判分。
- `p.quiz.submitted` 标记是否已交卷；交卷后选项锁定，旧存档没有该字段时按“已有答案即已交卷”迁移。
- 交卷后弹出「测验结果」弹窗（百分比环、通过状态、薄弱点、错题列表），并可打开「纠错解析」弹窗（逐题对错、你的答案/正确答案、解析、只看错题筛选）。
- 「再测一次」清空答案并重置 `submitted`，保留最好成绩与通过记录；新增 `tests/test-quiz-flow.cjs` 覆盖完整流程，已加入 `npm test`。

## 2026-12-31 标签完成状态图标

- 主栏讲义、实验、测验三个标签右侧显示完成状态（笔记不显示）：0% 空心圆、100% 绿色打钩、1–99% 百分比进度环（`tabProgressFor` / `tabStatusHtml` / `renderTabStatuses`）。
- 进度口径：讲义=`read`；实验=成功运行 50% + 通过练习 50%；测验=`best/题数`。状态随 `updateStatsUI` 实时刷新。

## 2026-12-31 AI 总结与笔记改写

- 笔记页新增「AI 总结到笔记」（追加）与「AI 整理笔记」（改写）按钮；助教快捷区新增「总结」一键写入笔记。
- 在线模型开启时调用 `callOnlineAI(..., { noHistory: true })` 生成 Markdown 笔记，失败自动回退到 `localLessonSummary`；离线模式直接用本地课程要点/速查卡生成。
- 助教聊天回复中的 ```` ```note ```` 代码块会替换当前课笔记，```` ```note-append ```` 会追加；`applyNoteDirectives` 解析并同步主栏/右侧笔记输入框与 localStorage，聊天气泡中不显示原始指令块。
- 新增 `tests/test-ai-notes.cjs` 覆盖离线总结/整理、聊天指令与在线按钮，已加入 `npm test`。

## 2026-12-31 在线助手修复

- `src/app.js` 的 Base URL 统一经 `normalizeAiBaseUrl`：缺协议自动补 `https://`，去掉尾部 `/chat/completions` 或 `/models`；`callOnlineAI` 与获取模型列表共用。
- fetch 的 `Failed to fetch` 转为中文说明（网络/代理/CORS/Base URL），模型列表请求加 15 秒超时；404 时提示手动填写模型名。
- 新增 `tests/test-ai-errors.cjs` 并加入 `npm test`；README 增加在线助手与 CORS 说明。
