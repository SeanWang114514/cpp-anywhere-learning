# C++ 随处学

一个面向高中生的单文件 C++ 学习工作台：从 Python 对照切入，提供 6 课课程内容、内置 JSCPP 运行器、在线 g++17 入口、练习、测验、笔记、进度和自适应助教。

## 直接使用

打开根目录的 `index.html` 即可离线浏览。离线运行器不需要安装编译器；“在线 g++17”按钮会请求 Godbolt API，需要网络。

## 从源码重新构建

要求 Node.js 18+。先安装测试依赖，再构建：

```powershell
npm install
npm run build
```

构建脚本把 `src/template.html`、`src/styles.css`、`src/lessons.js`、`src/app.js`、`vendor/jscpp.bundle.js` 和 `assets/img-l*.jpg` 内嵌到根目录 `index.html`，因此发布后的 HTML 是自包含文件。

## 验证

需要本机安装 Chrome，并在 `tests/*.cjs` 中按本机路径设置 `CHROME_PATH`（默认值是常见的 Windows Chrome 安装路径）：

```powershell
npm test
```

测试覆盖侧栏和助教停靠栏、代码与 stdin 双向同步、离线执行、设置持久化、模型列表请求、响应式遮罩、刷新后输出保留，以及页面错误回归。

## 目录

- `src/`：源码模板、课程数据、样式和应用逻辑
- `vendor/`：JSCPP 浏览器 bundle 和许可证
- `assets/`：课程插图
- `tests/`：Playwright 回归测试
- `docs/AGENT_HANDOFF.md`：交接说明、已知边界和后续工作
- `lesson00/`：原生 g++ 示例和说明

## 许可证

本项目源码按仓库所有者意愿使用；`vendor/JSCPP-LICENSE` 保留 JSCPP 原项目 MIT 许可文本。课程插图由项目构建流程生成并随仓库分发。

## 本轮更新

- 划词后点击「问 AI」，内容追加到助教草稿，不自动发送；支持讲义、代码和笔记。
- 右侧栏可拖动边界调宽，也支持方向键、Shift 加速及 Home/End，桌面与窄屏宽度分别记忆。
- 六课现有 37 个讲义章节，补充现代容器、边界测试、输入契约和后续路线。来源与课程安排见 docs/curriculum-sources.md。
- npm test 包含划词/调宽回归，以及全部六课实验初始代码、参考答案和练习答案的 18 次离线执行。
- 离线仅保证数量齐全的数字输入；非数字/EOF 检查及 STL 拓展示例须用真实 C++17 编译器，本轮未验证外部在线服务。
