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
