# 课程路线与 GitHub 来源

调研日期：2026-12-31。课程正文、例题组织和验收清单为本项目原创设计；仅借鉴资料的知识组织，不复制书籍长文或整段示例。

## 来源与证据边界

本轮实际使用搜索引擎检索到以下 GitHub 文件索引，确认了仓库与所列结构。GitHub API/网页直连被当前网络阻断，raw.githubusercontent.com 的 TLS 握手也失败；因此未声称完整阅读当前仓库，不报告未经核验的实时 star 数或提交版本。“著名”指广泛使用的公开学习资源选择，不是本轮热度排行。

| 仓库 | 实际检索到的文件与结构 | 用途与本课程取舍 |
| --- | --- | --- |
| [changkun/modern-cpp-tutorial](https://github.com/changkun/modern-cpp-tutorial) | [中文 README](https://github.com/changkun/modern-cpp-tutorial/blob/master/README-zh-cn.md)、[目录](https://github.com/changkun/modern-cpp-tutorial/blob/master/book/en-us/toc.md)、[易用性](https://github.com/changkun/modern-cpp-tutorial/blob/master/book/en-us/02-usability.md)、[指针与 RAII](https://github.com/changkun/modern-cpp-tutorial/blob/master/book/en-us/05-pointers.md)。索引展示标准库容器、智能指针与 RAII 等主题。 | 借鉴现代语言特性与标准库分层、资源管理单独建立模型的思路。它是现代特性进阶材料，不冒充零基础语法教材。第 04 课先展示 vector/string，再用原生数组解释内存；后续路线明确 RAII/unique_ptr。 |
| [AnthonyCalandra/modern-cpp-features](https://github.com/AnthonyCalandra/modern-cpp-features) | [README](https://github.com/AnthonyCalandra/modern-cpp-features/blob/master/README.md)、[CPP11](https://github.com/AnthonyCalandra/modern-cpp-features/blob/master/CPP11.md)、[CPP14](https://github.com/AnthonyCalandra/modern-cpp-features/blob/master/CPP14.md)。索引按 C++11/14/17/20/23 分版整理语言与库特性。 | 借鉴“短说明 + 小例子 + 标准版本标签”的查阅形式，不将特性清单直接当教学先修顺序。课程固定 C++17 基线；高版本特性放在后续路线。 |
| [TheAlgorithms/C-Plus-Plus](https://github.com/TheAlgorithms/C-Plus-Plus) | [README](https://github.com/TheAlgorithms/C-Plus-Plus/blob/master/README.md)、[贡献指南](https://github.com/TheAlgorithms/C-Plus-Plus/blob/master/CONTRIBUTING.md)。实际索引明确要求代码编译，并使用 CMake 自动化测试。 | 它是算法示例库而非完整语言教程。借鉴“可运行实现必须经测试”的工程习惯，把 gcd、素数、反转、排序转成逐步题与边界/性质验收，不照抄其实现。 |

交叉核对入口：[现代 C++ 教程作者网站](https://changkun.de/modern-cpp/)。本轮搜索索引可见作者与现代版本标题，但未据此推断书中全部正文。

## 原创六课安排（保留 l0—l5 数据 schema）

| 天/课 | 知识与先修 | 独立题 | 验收证据 |
| --- | --- | --- | --- |
| 第 1 天 / 00 | 编译、链接、输入输出；与 CPython 字节码模型对照 | 出生年份计算器 | 预测输出、改错重编译；年龄 0 与普通值；说明生日假设 |
| 第 1 天 / 01 | 类型、初始化、整数除法、取余、const、显式转换 | 秒数换算 | 0/59/60/3599/3600/3661；拒绝负数；分摊器拒绝零人数 |
| 第 2 天 / 02 | 分支、短路、循环、循环不变量 | FizzBuzz | 等级阈值两侧；非法输入；恰好 30 行与 15/30 行 |
| 第 3 天 / 03 | 函数声明、值传递、作用域；递归为有界拓展 | 素数判断 | assert 检验 1/2/49 等；gcd 零输入；平方/立方输入有界 |
| 第 4 天 / 04 | 先 vector/string，再数组、地址、引用、生命周期 | 原地反转 | 长度 0/1/2/奇偶长度；反转两次恢复；禁止越界和悬垂解引用 |
| 第 5 天 / 05 | 输入契约、统计、排序、报告、复杂度 | 及格人数与分数段 | 1/100 人、重复/有序/逆序、非法/缺失成绩；总和不变、分段之和等于人数 |

每次采用“预测 → 运行 → 修改 → 解释 → 边界复测”；建议 10 分钟复习、20 分钟例子、20 分钟独立题、10 分钟验收。课时为参考，不把点击完成等同于掌握。

## 现代 C++ 与运行器的分界

- C++17 是教学基线；真实编译器建议开启 `-std=c++17 -Wall -Wextra -pedantic`。
- 离线 JSCPP 是受限解释器，不把它不支持 vector/string 等库的限制描述成 C++ 本身限制。容器、引用、assert 等拓展示例标注真实编译器运行。
- 原生数组、C 字符串、指针用于理解底层模型，不推荐用不受控的 strcpy 或裸 new/delete 作为日常默认方案。
- 修正类型大小非标准固定保证、有符号溢出未定义、负数除法向零截断、转换不自动检查范围等常见误解。
- `isPrime` 使用 `i <= n / i`，不在大整数上计算可能溢出的 `i*i`；输入检查先于除法与数组访问。
- 六课之后：容器/迭代器 → const 引用与值语义 → class 不变量 → RAII/智能指针 → 算法/lambda → 多文件/CMake/自动测试 → C++20/23。

## 验证范围

本文件记录资料选择和原创设计。`src/lessons.js` 应通过 Node 语法检查与 VM 数据加载检查；课程 ID、既有顶层字段与 block 类型保持兼容。完整 C++ 编译与离线解释器兼容性应以执行结果单独报告，不用 JS 语法检查替代它们。
