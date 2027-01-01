/* C++ 随处学 — 原创课程数据；来源见 docs/curriculum-sources.md。 */
window.LESSONS = [
  {
    "id": "l0",
    "num": "00",
    "title": "从 Python 到 C++：第一次编译",
    "subtitle": "先弄懂 C++ 程序怎样从一行文字变成可执行文件，再写出你的第一个程序。",
    "duration": "45 分钟",
    "level": "入门",
    "tags": [
      "编译模型",
      "输入输出",
      "Python 对照"
    ],
    "accent": "#4f7cff",
    "imagePrompt": "A friendly illustration of a student learning C++ programming at a desk, laptop showing code, warm blue and orange palette, clean modern educational poster, no text",
    "heroSvg": "<svg viewBox=\"0 0 640 360\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Python 解释执行与 C++ 编译执行对比图\">\n  <defs>\n    <linearGradient id=\"l0bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eef4ff\"/><stop offset=\"1\" stop-color=\"#fff4e8\"/></linearGradient>\n    <linearGradient id=\"l0blue\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4f7cff\"/><stop offset=\"1\" stop-color=\"#2f5fe0\"/></linearGradient>\n    <linearGradient id=\"l0orange\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff9a4d\"/><stop offset=\"1\" stop-color=\"#ff6b35\"/></linearGradient>\n    <filter id=\"l0shadow\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"130%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"7\" flood-color=\"#28406e\" flood-opacity=\".13\"/></filter>\n  </defs>\n  <rect width=\"640\" height=\"360\" rx=\"24\" fill=\"url(#l0bg)\"/>\n  <text x=\"34\" y=\"46\" font-size=\"20\" font-weight=\"700\" fill=\"#17325e\">两种语言，两条运行路线</text>\n  <text x=\"34\" y=\"70\" font-size=\"13\" fill=\"#5c7197\">CPython 执行字节码；本课 C++ 工具链先编译、链接，再运行。</text>\n  <g filter=\"url(#l0shadow)\">\n    <rect x=\"28\" y=\"98\" width=\"268\" height=\"222\" rx=\"18\" fill=\"#fff\"/>\n    <rect x=\"344\" y=\"98\" width=\"268\" height=\"222\" rx=\"18\" fill=\"#fff\"/>\n  </g>\n  <rect x=\"48\" y=\"118\" width=\"92\" height=\"30\" rx=\"15\" fill=\"#e8efff\"/>\n  <text x=\"94\" y=\"138\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2f5fe0\">Python</text>\n  <rect x=\"364\" y=\"118\" width=\"86\" height=\"30\" rx=\"15\" fill=\"#fff0e6\"/>\n  <text x=\"407\" y=\"138\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#d95b18\">C++</text>\n  <g font-size=\"12\" fill=\"#17325e\" font-weight=\"600\">\n    <rect x=\"48\" y=\"170\" width=\"92\" height=\"44\" rx=\"10\" fill=\"#f4f7ff\" stroke=\"#c9d9ff\"/>\n    <text x=\"94\" y=\"197\" text-anchor=\"middle\">源码 main.py</text>\n    <path d=\"M142 192 H172\" stroke=\"#8aa4d6\" stroke-width=\"2\" marker-end=\"url(#l0arrow)\"/>\n    <rect x=\"176\" y=\"170\" width=\"100\" height=\"44\" rx=\"10\" fill=\"url(#l0blue)\"/>\n    <text x=\"226\" y=\"191\" text-anchor=\"middle\" fill=\"#fff\">解释器</text>\n    <text x=\"226\" y=\"205\" text-anchor=\"middle\" fill=\"#dbe7ff\" font-size=\"10\">执行字节码</text>\n    <path d=\"M226 216 V244\" stroke=\"#8aa4d6\" stroke-width=\"2\"/>\n    <rect x=\"176\" y=\"246\" width=\"100\" height=\"38\" rx=\"10\" fill=\"#eef4ff\" stroke=\"#c9d9ff\"/>\n    <text x=\"226\" y=\"270\" text-anchor=\"middle\">直接输出结果</text>\n    <rect x=\"364\" y=\"166\" width=\"100\" height=\"38\" rx=\"10\" fill=\"#fff7f1\" stroke=\"#ffd3b8\"/>\n    <text x=\"414\" y=\"190\" text-anchor=\"middle\">源码 main.cpp</text>\n    <path d=\"M466 185 H488\" stroke=\"#d6a07f\" stroke-width=\"2\"/>\n    <rect x=\"490\" y=\"164\" width=\"102\" height=\"42\" rx=\"10\" fill=\"url(#l0orange)\"/>\n    <text x=\"541\" y=\"184\" text-anchor=\"middle\" fill=\"#fff\">编译器 g++</text>\n    <text x=\"541\" y=\"198\" text-anchor=\"middle\" fill=\"#ffe6d4\" font-size=\"10\">编译 + 链接</text>\n    <path d=\"M541 208 V226\" stroke=\"#d6a07f\" stroke-width=\"2\"/>\n    <rect x=\"482\" y=\"228\" width=\"118\" height=\"34\" rx=\"10\" fill=\"#fff7f1\" stroke=\"#ffd3b8\"/>\n    <text x=\"541\" y=\"250\" text-anchor=\"middle\">可执行文件 main.exe</text>\n    <path d=\"M541 264 V280\" stroke=\"#d6a07f\" stroke-width=\"2\"/>\n    <rect x=\"482\" y=\"282\" width=\"118\" height=\"26\" rx=\"9\" fill=\"#fff0e6\"/>\n    <text x=\"541\" y=\"300\" text-anchor=\"middle\" font-size=\"11\">操作系统直接执行</text>\n    <text x=\"176\" y=\"304\" font-size=\"11\" fill=\"#5c7197\">改一行 → 重新运行解释器</text>\n  </g>\n  <path d=\"M622 192 l-7 6 l7 6\" fill=\"none\" stroke=\"#8aa4d6\" stroke-width=\"2\"/>\n</svg>",
    "objectives": [
      "说清楚 C++ 的「源码 → 编译 → 链接 → 可执行文件」流程",
      "认识 main、#include 与 std::cout / std::cin，区分标准写法和课堂简写",
      "理解 C++ 是静态类型语言：变量必须先声明类型",
      "独立运行第一段 C++ 程序，并看懂最基础的报错"
    ],
    "pythonCompare": [
      {
        "concept": "输出",
        "python": "print(\"Hello, C++!\")",
        "cpp": "cout << \"Hello, C++!\" << endl;",
        "note": "C++ 用 << 把内容送进输出流，endl 换行。"
      },
      {
        "concept": "输入",
        "python": "age = int(input('年龄: '))",
        "cpp": "int age; cin >> age;",
        "note": "C++ 先声明变量，再用 >> 读入。"
      },
      {
        "concept": "变量",
        "python": "age = 17  # 动态类型",
        "cpp": "int age = 17; // 静态类型",
        "note": "C++ 变量像贴了类型标签的盒子，不能随便装别的类型。"
      },
      {
        "concept": "运行",
        "python": "python main.py（由 Python 解释器运行）",
        "cpp": "g++ main.cpp -o main && ./main（先编译再运行）",
        "note": "C++ 编译成功后得到独立可执行文件。"
      }
    ],
    "sections": [
      {
        "title": "1. C++ 是怎样跑起来的？",
        "blocks": [
          {
            "type": "p",
            "html": "常用的 CPython 会先把 Python 源码编译为字节码，再由解释器执行。本课程使用常规 C++ 工具链：源码经过编译和链接，生成可执行文件，再运行。"
          },
          {
            "type": "code",
            "lang": "bash",
            "code": "g++ -std=c++17 -Wall main.cpp -o main\n./main"
          },
          {
            "type": "list",
            "items": [
              "<strong>预处理</strong>：处理 #include、#define 等以 # 开头的指令。",
              "<strong>编译</strong>：检查语法和类型，把 C++ 翻译成目标文件。",
              "<strong>链接</strong>：把目标文件和标准库连接起来，生成可执行文件。",
              "<strong>运行</strong>：操作系统加载可执行文件并执行。"
            ]
          },
          {
            "type": "tip",
            "html": "你在本机用 <code>build.ps1</code> 时，脚本会先把源码复制到纯英文路径 <code>C:\\cppbuild\\lesson00</code>，因为 MinGW 的 g++ 对中文路径不友好。网页里的「离线运行」用的是 JSCPP 子集解释器，零安装、离线可用；「在线编译运行」则会调用真正的 GCC 12.2。"
          }
        ]
      },
      {
        "title": "2. 第一段 C++ 程序",
        "blocks": [
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 17;\n    cout << \"Hello, C++!\" << endl;\n    cout << \"明年你 \" << age + 1 << \" 岁。\" << endl;\n    return 0;\n}"
          },
          {
            "type": "list",
            "items": [
              "<code>#include &lt;iostream&gt;</code>：引入输入输出流库。",
              "<code>using namespace std;</code>：让我们可以直接写 <code>cout</code>，而不用每次写 <code>std::cout</code>。",
              "<code>int main()</code>：程序的入口，操作系统从这里开始执行。",
              "<code>return 0;</code>：告诉操作系统「程序正常结束」。"
            ]
          },
          {
            "type": "p",
            "html": "和 Python 不同，C++ 的语句末尾要有<strong>分号</strong>，代码块用<strong>花括号</strong>而不是缩进。缩进只是给人看的，不会改变程序逻辑。"
          }
        ]
      },
      {
        "title": "3. Python 对照：同样的输入输出",
        "blocks": [
          {
            "type": "code",
            "lang": "python",
            "code": "name = \"小明\"\nage = 17\nprint(\"Hello, C++!\")\nprint(\"明年你\", age + 1, \"岁。\")"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 17;\n    cout << \"Hello, C++!\" << endl;\n    cout << \"明年你 \" << age + 1 << \" 岁。\" << endl;\n    return 0;\n}"
          },
          {
            "type": "p",
            "html": "C++ 的 <code>cout</code> 可以连续使用 <code>&lt;&lt;</code> 拼接多段内容；数字、字符串、字符都能自动输出。想换行可以写 <code>endl</code> 或 <code>'\\n'</code>。"
          }
        ]
      },
      {
        "title": "4. 静态类型：变量有「身份证」",
        "blocks": [
          {
            "type": "p",
            "html": "Python 变量可以随时换类型；C++ 变量在声明时就要指定类型，之后不能把字符串塞进 <code>int</code> 变量。编译器会在运行前帮你抓出很多类型错误，这也是 C++ 适合做大型项目的原因之一。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int age = 17;        // 整数\n double price = 12.5; // 小数\n char grade = 'A';    // 单个字符\n bool pass = true;    // 布尔值"
          },
          {
            "type": "tip",
            "html": "常见报错：<code>error: 'cout' was not declared in this scope</code> 通常是因为忘了 <code>#include &lt;iostream&gt;</code> 或 <code>using namespace std;</code>；<code>expected ';' before ...</code> 则是上一行漏了分号。"
          }
        ]
      },
      {
        "title": "5. 本课通关：预测 → 运行 → 修改 → 解释",
        "blocks": [
          {
            "type": "list",
            "items": [
              "先不运行：预测输入 17 后每一行输出，特别注意提示语没有自动换行。",
              "运行默认样例，随后把年龄改成 0、1、100；每次运行前写下预期值。",
              "有意删去一个分号，读取第一条编译诊断，再恢复；不要从最后一条报错开始猜。",
              "通关证据：保存能编译的源码，用一句话解释源码、可执行文件和标准输入的区别。"
            ]
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\n\nint main() {\n    int age = 0;\n    if (!(std::cin >> age) || age < 0 || age > 150) {\n        std::cout << \"输入错误\\n\";\n        return 1;\n    }\n    std::cout << age + 1 << '\\n';\n}"
          },
          {
            "type": "tip",
            "html": "标准 C++17 拓展：上例明确写 <code>std::</code>，初始化变量，并检查读取是否成功。先理解默认实验，再在本机或真实编译器运行这个健壮版本；离线子集不等同于完整 C++。<code>\\n</code> 只换行，<code>std::endl</code> 还会刷新缓冲区。"
          }
        ]
      },
      {
        "title": "完整 C++17：检查输入失败",
        "blocks": [
          {
            "type": "p",
            "html": "以下版本使用输入流状态检查，能拒绝非数字和缺失输入。内置 JSCPP 已支持 `!(cin >> x)` 流状态判断，可直接离线运行；也可点「在线编译运行」用真实 C++17 编译器验证。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 0;\n    cout << \"你的年龄: \";\n    if (!(cin >> age) || age < 0 || age > 150) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    cout << \"Hello, C++!\" << endl;\n    cout << \"明年你 \" << age + 1 << \" 岁。\" << endl;\n    return 0;\n}"
          }
        ]
      }
    ],
    "lab": {
      "title": "实验 00：年龄计算器",
      "desc": "读入你的年龄，输出明年你几岁。先点「离线运行」看看效果，再试着修改代码。 离线版也支持 `!(cin >> x)` 输入检查，可直接运行；完整 C++17 示例仍可在线编译运行。",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 0;\n    cout << \"你的年龄: \";\n    cin >> age;\n    if (age < 0 || age > 150) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    cout << \"Hello, C++!\" << endl;\n    cout << \"明年你 \" << age + 1 << \" 岁。\" << endl;\n    return 0;\n}",
      "stdin": "17\n",
      "expected": "你的年龄: Hello, C++!\n明年你 18 岁。",
      "hints": [
        "检查 #include <iostream> 和 using namespace std; 是否齐全。",
        "cin >> age; 会把输入的第一个整数放进 age。",
        "age + 1 不要加引号；加上双引号会原样输出 age + 1 这几个字符，不会计算年龄。"
      ],
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 0;\n    cout << \"你的年龄: \";\n    cin >> age;\n    if (age < 0 || age > 150) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    cout << \"Hello, C++!\" << endl;\n    cout << \"明年你 \" << age + 1 << \" 岁。\" << endl;\n    if (age > 0) cout << \"去年你 \" << age - 1 << \" 岁。\" << endl;\n    return 0;\n}"
    },
    "exercise": {
      "title": "练习：把程序改成「出生年份计算器」",
      "prompt": "读入当前年份和周岁年龄，假设今年生日已过，用年份减去年龄计算出生年份。在代码中写一行 Python 对照注释，不需要把注释输出。",
      "steps": [
        "声明两个 int 变量：year 和 age。",
        "用 cin >> year >> age; 一次读入两个整数，并用 if (!(cin >> year >> age)) 处理输入不足或非数字。",
        "输出 year - age 的结果。",
        "用 // 写一行注释，说明 Python 里你会怎么写。",
        "自测 2026 0 → 2026、2026 18 → 2008；前提是今年生日已过，不把年龄近似当成精确生日。"
      ],
      "hint": "C++ 的注释是 // 单行注释或 /* ... */ 多行注释，Python 的 # 在 C++ 里是预处理指令开头，不是注释。",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int year = 0, age = 0;\n    if (!(cin >> year >> age)) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    // Python: print(year - age)\n    cout << \"出生年份: \" << year - age << endl;\n    return 0;\n}"
    },
    "quiz": [
      {
        "q": "C++ 源码要经过哪些主要步骤才能运行？",
        "options": [
          "浏览器直接执行",
          "编译 → 链接 → 生成可执行文件 → 运行",
          "逐行解释执行，不需要编译",
          "先上传到数据库再执行"
        ],
        "answer": 1,
        "explain": "C++ 是编译型语言：编译器把源码翻译成目标文件，链接器再生成可执行文件，最后由操作系统运行。",
        "topic": "编译模型"
      },
      {
        "q": "下面哪一行是合法的 C++ 变量声明？",
        "options": [
          "score = 90;",
          "int score = 90;",
          "var score = 90;",
          "score: int = 90"
        ],
        "answer": 1,
        "explain": "C++ 是静态类型语言，声明变量时必须写类型，例如 int score = 90;。",
        "topic": "静态类型"
      },
      {
        "q": "C++ 中每条普通语句通常以什么结尾？",
        "options": [
          "换行",
          "冒号 :",
          "分号 ;",
          "花括号 }"
        ],
        "answer": 2,
        "explain": "C++ 用分号 ; 结束一条语句；代码块用花括号 { } 包围。",
        "topic": "基本语法"
      },
      {
        "q": "下面哪条语句会在屏幕上输出 Hello 并换行？",
        "options": [
          "cout << \"Hello\" << endl;",
          "cin >> \"Hello\";",
          "print(\"Hello\")",
          "cout >> \"Hello\";"
        ],
        "answer": 0,
        "explain": "cout 配合 << 输出；endl 换行并刷新缓冲区。cin >> 是输入，>> 方向不能写反。",
        "topic": "输入输出"
      },
      {
        "q": "关于 main 函数，下列说法正确的是？",
        "options": [
          "每个 C++ 程序可以有多个 main 函数",
          "程序从 main 函数开始执行",
          "main 函数必须写在文件最前面",
          "main 函数不能有返回值"
        ],
        "answer": 1,
        "explain": "main 是程序入口，整个程序只能有一个；它可以写在任意位置，通常返回 int，return 0 表示正常结束。",
        "topic": "程序入口"
      }
    ],
    "takeaway": "C++ 先把源码编译链接成可执行文件再运行；程序从 main 开始，语句以分号结尾，变量必须先声明类型。",
    "prereq": "无",
    "day": "第 1 天",
    "selfCheck": [
      { "q": "C++ 程序从源码到运行要经过哪几步？", "a": "预处理 → 编译 → 链接，生成可执行文件，再由操作系统加载运行。" },
      { "q": "main 函数的作用是什么？", "a": "程序入口，操作系统从 main 开始执行；return 0 表示程序正常结束。" },
      { "q": "endl 和 '\\n' 有什么区别？", "a": "两者都会换行；endl 还会刷新输出缓冲区，'\\n' 更快。" }
    ],
    "cheatsheet": [
      {
        "title": "编译并运行（终端）",
        "code": "g++ -std=c++17 -Wall -Wextra main.cpp -o main\n./main"
      },
      {
        "title": "最小程序骨架",
        "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 17;\n    cout << \"Hello, C++!\" << endl;\n    cout << \"明年你 \" << age + 1 << \" 岁。\" << endl;\n    return 0;\n}"
      },
      {
        "title": "输入与输出",
        "code": "int age;\ncin >> age;              // 从标准输入读一个整数\ncout << age << '\\n';    // 输出并换行，'\\n' 比 endl 更快"
      },
      {
        "title": "四种基本类型",
        "code": "int count = 3;        // 整数\ndouble price = 12.5;  // 小数\nchar grade = 'A';     // 单个字符（单引号）\nbool pass = true;     // true / false"
      }
    ],
    "next": "l1"
  },
  {
    "id": "l1",
    "num": "01",
    "title": "变量、类型与表达式",
    "subtitle": "整数除法、取模、类型转换和 const——C++ 里最容易踩坑的基础。",
    "duration": "50 分钟",
    "level": "基础",
    "tags": [
      "基本类型",
      "整数除法",
      "内存大小"
    ],
    "accent": "#0ea5a4",
    "imagePrompt": "Clean educational illustration of colorful labeled memory boxes for int, double, char and bool, floating on a light blue background, minimal modern infographic, no text",
    "heroSvg": "<svg viewBox=\"0 0 640 360\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"C++ 基本类型内存盒子示意图\">\n  <defs><linearGradient id=\"l1bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eafaf7\"/><stop offset=\"1\" stop-color=\"#eef4ff\"/></linearGradient></defs>\n  <rect width=\"640\" height=\"360\" rx=\"24\" fill=\"url(#l1bg)\"/>\n  <text x=\"34\" y=\"46\" font-size=\"20\" font-weight=\"700\" fill=\"#123b46\">变量 = 带类型标签的内存盒子</text>\n  <text x=\"34\" y=\"70\" font-size=\"13\" fill=\"#4f6f78\">类型决定盒子有多大、能装什么、怎么解释里面的二进制。</text>\n  <g font-family=\"ui-monospace,Consolas,monospace\">\n    <g transform=\"translate(34,104)\">\n      <rect width=\"132\" height=\"150\" rx=\"16\" fill=\"#fff\" stroke=\"#b9e6df\" stroke-width=\"2\"/>\n      <rect width=\"132\" height=\"36\" rx=\"16\" fill=\"#0ea5a4\"/><rect y=\"20\" width=\"132\" height=\"16\" fill=\"#0ea5a4\"/>\n      <text x=\"66\" y=\"24\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">int</text>\n      <text x=\"66\" y=\"76\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#123b46\">17</text>\n      <text x=\"66\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5c7a82\">4 字节 · 整数</text>\n      <text x=\"66\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" fill=\"#8aa4aa\">-21 亿 ~ 21 亿</text>\n    </g>\n    <g transform=\"translate(182,104)\">\n      <rect width=\"132\" height=\"150\" rx=\"16\" fill=\"#fff\" stroke=\"#c9d9ff\" stroke-width=\"2\"/>\n      <rect width=\"132\" height=\"36\" rx=\"16\" fill=\"#4f7cff\"/><rect y=\"20\" width=\"132\" height=\"16\" fill=\"#4f7cff\"/>\n      <text x=\"66\" y=\"24\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">double</text>\n      <text x=\"66\" y=\"76\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#17325e\">12.5</text>\n      <text x=\"66\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5c7197\">8 字节 · 小数</text>\n      <text x=\"66\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" fill=\"#8aa4d6\">约 15 位有效数字</text>\n    </g>\n    <g transform=\"translate(330,104)\">\n      <rect width=\"132\" height=\"150\" rx=\"16\" fill=\"#fff\" stroke=\"#ffd3b8\" stroke-width=\"2\"/>\n      <rect width=\"132\" height=\"36\" rx=\"16\" fill=\"#ff8a4c\"/><rect y=\"20\" width=\"132\" height=\"16\" fill=\"#ff8a4c\"/>\n      <text x=\"66\" y=\"24\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">char</text>\n      <text x=\"66\" y=\"76\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#7a3410\">'A'</text>\n      <text x=\"66\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#8a5a42\">1 字节 · 字符</text>\n      <text x=\"66\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" fill=\"#b78a73\">ASCII 65</text>\n    </g>\n    <g transform=\"translate(478,104)\">\n      <rect width=\"128\" height=\"150\" rx=\"16\" fill=\"#fff\" stroke=\"#e4c8ff\" stroke-width=\"2\"/>\n      <rect width=\"128\" height=\"36\" rx=\"16\" fill=\"#9b6bff\"/><rect y=\"20\" width=\"128\" height=\"16\" fill=\"#9b6bff\"/>\n      <text x=\"64\" y=\"24\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">bool</text>\n      <text x=\"64\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#3d246e\">true</text>\n      <text x=\"64\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#6b5a86\">1 字节 · 真假</text>\n      <text x=\"64\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" fill=\"#9b8ab5\">0 或 1</text>\n    </g>\n  </g>\n  <rect x=\"34\" y=\"286\" width=\"572\" height=\"42\" rx=\"12\" fill=\"#fff\" stroke=\"#d7ebe8\"/>\n  <text x=\"52\" y=\"312\" font-size=\"13\" fill=\"#123b46\" font-weight=\"600\">Python 的变量像便利贴，C++ 的变量像已经焊好类型的盒子。</text>\n</svg>",
    "objectives": [
      "掌握 int、double、char、bool 四种最常用类型",
      "分清 /（整数除法）与 %（取模）的结果",
      "会用强制类型转换避免「悄悄丢小数」",
      "用 const 声明不可修改的常量"
    ],
    "pythonCompare": [
      {
        "concept": "整数除法",
        "python": "7 / 2 → 3.5",
        "cpp": "7 / 2 → 3",
        "note": "C++ 两个 int 相除，结果还是 int，小数部分直接截断。"
      },
      {
        "concept": "取模",
        "python": "7 % 2 → 1",
        "cpp": "7 % 2 → 1",
        "note": "取余数；常用它判断奇偶、循环下标。"
      },
      {
        "concept": "转小数",
        "python": "7 / 2 或 float(7) / 2",
        "cpp": "static_cast<double>(7) / 2",
        "note": "让其中一个操作数变成 double，才会做小数除法。"
      },
      {
        "concept": "常量",
        "python": "PI = 3.14159  # 约定不改",
        "cpp": "const double PI = 3.14159;",
        "note": "const 由编译器保证不可修改，改了就报错。"
      }
    ],
    "sections": [
      {
        "title": "1. 四种基本类型",
        "blocks": [
          {
            "type": "p",
            "html": "C++ 的基本类型直接对应内存里的一块空间。最常见的四个是 <code>int</code>（整数）、<code>double</code>（双精度小数）、<code>char</code>（单个字符）和 <code>bool</code>（真假）。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int age = 17;\ndouble price = 12.5;\nchar grade = 'A';\nbool pass = true;\n\ncout << age << \" \" << price << \" \" << grade << \" \" << pass << endl;\n// 输出：17 12.5 A 1"
          },
          {
            "type": "p",
            "html": "在 C++ 里，<code>bool</code> 用 <code>cout</code> 输出时默认显示 <code>1</code> / <code>0</code>；如果加上 <code>boolalpha</code>，就会显示 <code>true</code> / <code>false</code>。"
          }
        ]
      },
      {
        "title": "2. 整数除法与取模：两个高频坑",
        "blocks": [
          {
            "type": "p",
            "html": "当 <code>/</code> 两边都是整数时，C++ 做的是<strong>整数除法</strong>：结果向零截断。比如 <code>7 / 2</code> 得到 <code>3</code>，而不是 <code>3.5</code>。<code>%</code> 则得到余数。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int a = 7, b = 2;\ncout << a / b << endl;                      // 3\ncout << a % b << endl;                      // 1\ncout << static_cast<double>(a) / b << endl; // 3.5\ncout << -7 / 2 << \" \" << -7 % 2 << endl;    // -3 -1"
          },
          {
            "type": "tip",
            "html": "想让结果带小数，只要让 <code>/</code> 的任意一边变成 <code>double</code>：<code>a * 1.0 / b</code> 或 <code>(double)a / b</code>。写 <code>double x = a / b;</code> 是先算整数除法再存进 double，结果仍然是 3.0。"
          }
        ]
      },
      {
        "title": "3. 类型转换与溢出：靠近底层的一面",
        "blocks": [
          {
            "type": "p",
            "html": "<code>int</code> 的大小由实现决定，常见桌面环境为 32 位；图中大小只是常见实现，不是标准对所有平台的保证。<code>sizeof(char)</code> 恒为 1，但一个字节不一定是 8 位。有符号整数溢出属于未定义行为，不能依赖“绕回负数”。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <limits>\n// 放在 main 内观察当前实现的范围；不要执行最大值 + 1。\ncout << sizeof(int) << endl;\ncout << numeric_limits<int>::max() << endl;\nlong long a = 100000;\ncout << a * a << endl; // 先让操作数足够宽，不是溢出后再转换"
          },
          {
            "type": "p",
            "html": "本课优先使用 <code>static_cast&lt;double&gt;(a)</code> 表明转换意图；转换并不会自动检查范围。<code>double</code> 也不是精确十进制，金额通常使用整数分。普通 ASCII 环境中 <code>'A'</code> 编码为 65，不应把它当作所有执行字符集的保证。"
          }
        ]
      },
      {
        "title": "4. const：给常量上锁",
        "blocks": [
          {
            "type": "p",
            "html": "如果某个值在程序运行中不应该被修改（比如圆周率、最大人数），用 <code>const</code> 声明。这样编译器会帮你检查，避免不小心改掉。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "const double PI = 3.14159;\nconst int MAX_STUDENTS = 100;\n// PI = 3.14;  // 编译错误：assignment of read-only variable"
          },
          {
            "type": "tip",
            "html": "命名习惯：普通变量用小驼峰 <code>studentCount</code>，常量常用全大写 <code>MAX_STUDENTS</code>，一眼就能区分。"
          }
        ]
      },
      {
        "title": "5. 算术契约与边界测试",
        "blocks": [
          {
            "type": "p",
            "html": "零钱分摊器的输入契约：<code>0 ≤ total ≤ 1000000</code>，<code>1 ≤ people ≤ 10000</code>，输入均为整数。先检查，再计算。第 02 课会正式讲解 <code>if</code>，现在先把检查读作“条件不满足就提前退出”。"
          },
          {
            "type": "list",
            "items": [
              "100 3 → 每人 33、余 1；0 3 → 每人 0、余 0。",
              "7 1 → 每人 7、余 0；2 5 → 每人 0、余 2。",
              "100 0、100 -3、abc 3 → 明确拒绝，不能继续计算。",
              "秒数换算限定 0..86400000；测试 0、59、60、3599、3600、3661，负数作为非法输入。"
            ]
          },
          {
            "type": "tip",
            "html": "Python 的 <code>//</code> 向负无穷取整，C++ 整数 <code>/</code> 向零截断：<code>-7 / 2 == -3</code>，<code>-7 % 2 == -1</code>。比较语言时必须包含负数，不只比较正数样例。"
          }
        ]
      },
      {
        "title": "完整 C++17：检查输入失败",
        "blocks": [
          {
            "type": "p",
            "html": "以下版本使用输入流状态检查，能拒绝非数字和缺失输入。内置 JSCPP 已支持 `!(cin >> x)` 流状态判断，可直接离线运行；也可点「在线编译运行」用真实 C++17 编译器验证。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int total, people;\n    cout << \"总价和人数: \";\n    if (!(cin >> total >> people) || total < 0 || total > 1000000 || people <= 0 || people > 10000) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    int each = total / people;\n    int left = total % people;\n    cout << \"每人 \" << each << \" 元，还剩 \" << left << \" 元\" << endl;\n    cout << \"精确值: \" << fixed << setprecision(4) << total * 1.0 / people << endl;\n    return 0;\n}"
          }
        ]
      }
    ],
    "lab": {
      "title": "实验 01：零钱分摊器",
      "desc": "输入总价和人数，输出每人应付多少元、还剩多少元，以及精确到小数的平均值。观察整数除法和浮点除法的区别。 离线版也支持 `!(cin >> x)` 输入检查，可直接运行；完整 C++17 示例仍可在线编译运行。",
      "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int total, people;\n    cout << \"总价和人数: \";\n    cin >> total >> people;\n    if (total < 0 || total > 1000000 || people <= 0 || people > 10000) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    int each = total / people;\n    int left = total % people;\n    cout << \"每人 \" << each << \" 元，还剩 \" << left << \" 元\" << endl;\n    cout << \"精确值: \" << fixed << setprecision(4) << total * 1.0 / people << endl;\n    return 0;\n}",
      "stdin": "100 3\n",
      "expected": "总价和人数: 每人 33 元，还剩 1 元\n精确值: 33.3333",
      "hints": [
        "total / people 是整数除法；total % people 是余数。",
        "把 total 乘 1.0 会先变成 double，再做除法。",
        "先检查 people > 0 再执行 / 和 %；不要用除以 0 来试探输出，整数除零是未定义行为。"
      ],
      "solution": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int total, people;\n    cin >> total >> people;\n    if (total < 0 || total > 1000000 || people <= 0 || people > 10000) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    cout << \"每人 \" << total / people << \" 元，还剩 \" << total % people << \" 元\" << endl;\n    cout << \"精确值: \" << fixed << setprecision(4) << total * 1.0 / people << endl;\n    return 0;\n}"
    },
    "exercise": {
      "title": "练习：秒数换算",
      "prompt": "读入 0..86400000 范围内的整数 totalSeconds，把它换算成「小时 分钟 秒」并输出。例如输入 3661，输出 1 小时 1 分 1 秒。非法输入输出「输入错误」。",
      "steps": [
        "hours = totalSeconds / 3600",
        "剩下的秒数 = totalSeconds % 3600",
        "minutes = 剩下的秒数 / 60，seconds = 剩下的秒数 % 60",
        "按格式输出三个数",
        "先验证读取成功且秒数在约定范围；自测 0、59、60、3599、3600、3661，以及 -1 和 abc。",
        "自测 0、59、60、3599、3600、3661；拒绝 -1 和 abc，核对分钟与秒始终在 0..59。"
      ],
      "hint": "先用 / 和 % 拆出小时，再用 / 和 % 拆出分钟和秒。整个过程只需要整数运算。",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int totalSeconds;\n    cin >> totalSeconds;\n    if (totalSeconds < 0 || totalSeconds > 1000000000) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    int hours = totalSeconds / 3600;\n    int rest = totalSeconds % 3600;\n    int minutes = rest / 60;\n    int seconds = rest % 60;\n    cout << hours << \" 小时 \" << minutes << \" 分 \" << seconds << \" 秒\" << endl;\n    return 0;\n}"
    },
    "quiz": [
      {
        "q": "C++ 中 7 / 2 的结果是什么？",
        "options": [
          "3.5",
          "3",
          "4",
          "1"
        ],
        "answer": 1,
        "explain": "两个 int 相除做整数除法，小数部分被截断，结果是 3。",
        "topic": "整数除法"
      },
      {
        "q": "表达式 7 % 2 的值是？",
        "options": [
          "0",
          "1",
          "3",
          "3.5"
        ],
        "answer": 1,
        "explain": "7 除以 2 商 3 余 1，所以 7 % 2 = 1。",
        "topic": "取模"
      },
      {
        "q": "double x = 5 / 2; 执行后 x 的值是？",
        "options": [
          "2.5",
          "2.0",
          "3.0",
          "编译错误"
        ],
        "answer": 1,
        "explain": "先算右边的 5 / 2，得到 int 2，再转换成 double 2.0 存进 x。想要 2.5 应写 5 * 1.0 / 2 或 (double)5 / 2。",
        "topic": "类型转换"
      },
      {
        "q": "下面哪一行会让 x 得到 2.5？",
        "options": [
          "double x = 5 / 2;",
          "double x = 5.0 / 2;",
          "int x = 5.0 / 2;",
          "double x = (int)5 / 2;"
        ],
        "answer": 1,
        "explain": "5 / 2 先做整数除法得 2；写成 5.0 / 2 或 static_cast<double>(5) / 2 才会得到 2.5。",
        "topic": "类型转换"
      },
      {
        "q": "下面哪一行会编译报错？",
        "options": [
          "const int N = 10; N = 20;",
          "int a = 1; a = 2;",
          "double d = 3;",
          "const double PI = 3.14;"
        ],
        "answer": 0,
        "explain": "const 变量初始化后不能再赋值，N = 20 会报只读错误；其余三行都合法。",
        "topic": "const"
      }
    ],
    "takeaway": "整数相除结果仍是整数，取模只看余数；混用类型前先想清楚转换规则，const 让不该改的值改不了。",
    "prereq": "第 00 课",
    "day": "第 1 天",
    "selfCheck": [
      { "q": "7 / 2 和 7 % 2 分别等于多少？", "a": "3 和 1：整数除法截断小数，取模得到余数。" },
      { "q": "为什么 double x = 5 / 2; 得到 2.0？", "a": "先做整数除法 5 / 2 = 2，再转成 double；要写 5.0 / 2 或 static_cast<double>(5) / 2。" },
      { "q": "const 变量和普通变量有什么区别？", "a": "const 必须初始化，之后不能修改，编译器会直接报错。" }
    ],
    "cheatsheet": [
      {
        "title": "整数除法与取模",
        "code": "int a = 7 / 2;    // 3，小数部分被截断\nint b = 7 % 2;    // 1，余数\nint c = -7 / 2;   // -2，向零截断\nint d = -7 % 2;   // -1，余数符号跟被除数"
      },
      {
        "title": "想要小数结果",
        "code": "double x = 5 / 2;                      // 2.0，先做了整数除法\ndouble y = 5.0 / 2;                    // 2.5\ndouble z = static_cast<double>(5) / 2; // 2.5，显式转换"
      },
      {
        "title": "const 常量",
        "code": "const double PI = 3.14159;\nconst int MAX_SCORE = 100;\n// PI = 3;  // 编译错误：const 变量不能重新赋值"
      },
      {
        "title": "读取输入并检查",
        "code": "int n;\nif (!(cin >> n)) {   // 读取失败（非数字或输入结束）\n    cout << \"输入错误\" << endl;\n    return 1;\n}"
      },
      {
        "title": "溢出与范围",
        "code": "// int 通常 32 位，约 ±21 亿；有符号溢出是未定义行为\n// 转换不会自动检查范围：static_cast<int>(3.9) == 3\n// 做除法、取模前先排除除数为 0"
      }
    ],
    "next": "l2"
  },
  {
    "id": "l2",
    "num": "02",
    "title": "控制流：让程序会决策",
    "subtitle": "if / else、switch、for / while，以及 break 和 continue 的正确用法。",
    "duration": "55 分钟",
    "level": "基础",
    "tags": [
      "分支",
      "循环",
      "流程图"
    ],
    "accent": "#8b5cf6",
    "imagePrompt": "A clean flat illustration of a flowchart with a diamond decision node and loop arrows, purple and teal colors, modern educational diagram style, no text",
    "heroSvg": "<svg viewBox=\"0 0 640 360\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"成绩等级判断流程图\">\n  <defs><linearGradient id=\"l2bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3efff\"/><stop offset=\"1\" stop-color=\"#eef8ff\"/></linearGradient>\n  <marker id=\"l2arrow\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" fill=\"#8b7bb8\"/></marker>\n  </defs>\n  <rect width=\"640\" height=\"360\" rx=\"24\" fill=\"url(#l2bg)\"/>\n  <text x=\"34\" y=\"46\" font-size=\"20\" font-weight=\"700\" fill=\"#2d1b69\">if / else if / else：一步一步做判断</text>\n  <text x=\"34\" y=\"70\" font-size=\"13\" fill=\"#66588f\">程序只会走其中一条分支；条件从严格到宽松排列，避免逻辑漏洞。</text>\n  <g font-size=\"12\" fill=\"#2d1b69\" font-weight=\"600\">\n    <rect x=\"262\" y=\"92\" width=\"116\" height=\"34\" rx=\"17\" fill=\"#8b5cf6\"/>\n    <text x=\"320\" y=\"114\" text-anchor=\"middle\" fill=\"#fff\">输入 score</text>\n    <path d=\"M320 126 V150\" stroke=\"#8b7bb8\" stroke-width=\"2\" marker-end=\"url(#l2arrow)\"/>\n    <path d=\"M320 150 L404 186 L320 222 L236 186 Z\" fill=\"#fff\" stroke=\"#8b5cf6\" stroke-width=\"2\"/>\n    <text x=\"320\" y=\"183\" text-anchor=\"middle\">score ≥ 90?</text>\n    <text x=\"320\" y=\"199\" text-anchor=\"middle\" font-size=\"10\" fill=\"#66588f\">第一层判断</text>\n    <path d=\"M404 186 H468\" stroke=\"#8b7bb8\" stroke-width=\"2\" marker-end=\"url(#l2arrow)\"/>\n    <text x=\"426\" y=\"178\" font-size=\"11\" fill=\"#0e9f8f\">是</text>\n    <rect x=\"472\" y=\"168\" width=\"112\" height=\"36\" rx=\"10\" fill=\"#0ea5a4\"/>\n    <text x=\"528\" y=\"191\" text-anchor=\"middle\" fill=\"#fff\">等级 A</text>\n    <path d=\"M320 222 V250\" stroke=\"#8b7bb8\" stroke-width=\"2\" marker-end=\"url(#l2arrow)\"/>\n    <text x=\"330\" y=\"242\" font-size=\"11\" fill=\"#b45309\">否</text>\n    <path d=\"M320 250 L392 282 L320 314 L248 282 Z\" fill=\"#fff\" stroke=\"#ff9a4d\" stroke-width=\"2\"/>\n    <text x=\"320\" y=\"279\" text-anchor=\"middle\">score ≥ 80?</text>\n    <text x=\"320\" y=\"295\" text-anchor=\"middle\" font-size=\"10\" fill=\"#8a5a42\">继续判断</text>\n    <path d=\"M392 282 H468\" stroke=\"#8b7bb8\" stroke-width=\"2\" marker-end=\"url(#l2arrow)\"/>\n    <text x=\"418\" y=\"274\" font-size=\"11\" fill=\"#0e9f8f\">是</text>\n    <rect x=\"472\" y=\"264\" width=\"112\" height=\"36\" rx=\"10\" fill=\"#ff8a4c\"/>\n    <text x=\"528\" y=\"287\" text-anchor=\"middle\" fill=\"#fff\">等级 B</text>\n    <path d=\"M248 282 H192 V186 H232\" fill=\"none\" stroke=\"#8b7bb8\" stroke-width=\"2\" stroke-dasharray=\"5 5\" marker-end=\"url(#l2arrow)\"/>\n    <text x=\"118\" y=\"278\" font-size=\"11\" fill=\"#66588f\">否则继续判断 ≥ 60 / 否则 D</text>\n  </g>\n</svg>",
    "objectives": [
      "用 if / else if / else 表达多分支逻辑",
      "知道 switch 适合「等值判断」，并记得写 break",
      "掌握 for、while 的循环结构，能画出执行流程",
      "区分 break（结束循环）与 continue（跳过本次）"
    ],
    "pythonCompare": [
      {
        "concept": "条件分支",
        "python": "if score >= 90:\n    print('A')\nelif score >= 80:\n    print('B')",
        "cpp": "if (score >= 90) {\n    cout << \"A\";\n} else if (score >= 80) {\n    cout << \"B\";\n}",
        "note": "C++ 条件要加括号，代码块用花括号。"
      },
      {
        "concept": "for 循环",
        "python": "for i in range(1, 6):\n    print(i)",
        "cpp": "for (int i = 1; i <= 5; i++) {\n    cout << i;\n}",
        "note": "C++ 的 for 把初始化、条件、更新写在一起。"
      },
      {
        "concept": "while",
        "python": "while n > 0:\n    n -= 1",
        "cpp": "while (n > 0) {\n    n--;\n}",
        "note": "逻辑几乎一样，注意括号和分号。"
      },
      {
        "concept": "等值判断",
        "python": "if day == 1: ...",
        "cpp": "switch (day) { case 1: ... break; }",
        "note": "switch 只能判断整数/字符等离散值，不能判断范围。"
      }
    ],
    "sections": [
      {
        "title": "1. if / else if / else",
        "blocks": [
          {
            "type": "p",
            "html": "条件表达式的结果是 <code>bool</code>。C++ 里 <code>0</code> 表示假，非 0 表示真，但写条件时最好直接写比较表达式，可读性更好。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int score;\ncin >> score;\n\nif (score >= 90) {\n    cout << \"A\" << endl;\n} else if (score >= 80) {\n    cout << \"B\" << endl;\n} else if (score >= 60) {\n    cout << \"C\" << endl;\n} else {\n    cout << \"D\" << endl;\n}"
          },
          {
            "type": "tip",
            "html": "条件顺序很重要：如果先写 <code>if (score >= 60)</code>，那么 95 分也会被归到 C。把最严格、最难满足的条件放在前面。"
          }
        ]
      },
      {
        "title": "2. switch：等值分支的简洁写法",
        "blocks": [
          {
            "type": "p",
            "html": "当你要根据一个整数或字符做多个等值判断时，<code>switch</code> 会比一长串 <code>else if</code> 更清晰。每个 <code>case</code> 末尾要写 <code>break;</code>，否则会继续执行下一个 case（穿透）。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int day = 2;\nswitch (day) {\n    case 1: cout << \"Monday\" << endl; break;\n    case 2: cout << \"Tuesday\" << endl; break;\n    case 3: cout << \"Wednesday\" << endl; break;\n    default: cout << \"Other\" << endl; break;\n}"
          }
        ]
      },
      {
        "title": "3. for 与 while：重复做一件事",
        "blocks": [
          {
            "type": "p",
            "html": "<code>for</code> 适合「知道循环次数」的场景，<code>while</code> 适合「条件满足就一直做」的场景。两者可以互相改写。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "// 求 1 + 2 + ... + 100\nint sum = 0;\nfor (int i = 1; i <= 100; i++) {\n    sum += i;\n}\ncout << sum << endl;  // 5050\n\n// while 版本\nint n = 1, total = 0;\nwhile (n <= 100) {\n    total += n;\n    n++;\n}"
          },
          {
            "type": "p",
            "html": "<code>break</code> 立刻结束整个循环；<code>continue</code> 跳过本次循环剩下的语句，直接进入下一次迭代。"
          }
        ]
      },
      {
        "title": "4. 常见坑：= 和 ==",
        "blocks": [
          {
            "type": "p",
            "html": "在条件里写 <code>if (x = 0)</code> 是赋值，不是比较。赋值表达式的值是 0，所以条件永远为假。现代编译器通常会给出警告，但最好的办法是养成写 <code>==</code> 的习惯。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int x = 5;\nif (x == 0) {        // 比较\n    cout << \"zero\";\n}\n// if (x = 0) { ... } // 危险：把 0 赋给 x，条件为假"
          }
        ]
      },
      {
        "title": "5. 条件覆盖与循环不变量",
        "blocks": [
          {
            "type": "p",
            "html": "不要只试 85 分。边界两侧最容易暴露判断错误：先核实输入成功，再检查 <code>0..100</code>，最后分级。循环则要回答：开始前哪些值正确？每轮结束后保持什么？什么时候终止？"
          },
          {
            "type": "list",
            "items": [
              "成绩测试：-1/101 → 拒绝；0/59 → D；60/79 → C；80/89 → B；90/100 → A。",
              "累计求和：处理完 i 后，sum 应等于 1..i 的和；循环变量必须向结束条件推进。",
              "FizzBuzz 输出恰好 30 行；逐项核对 1、3、5、15、30，15 和 30 必须为 FizzBuzz。",
              "在 while 中使用 continue 时，确认下一轮前仍有机会更新循环变量；在 for 中 continue 会转向更新表达式。"
            ]
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int score = 0;\nif (!(cin >> score) || score < 0 || score > 100) {\n    cout << \"输入错误\" << endl;\n    return 1;\n}\n// 验证通过后，接上原来的等级判断。"
          },
          {
            "type": "tip",
            "html": "<code>&amp;&amp;</code> 与 <code>||</code> 从左到右短路求值，可用 <code>b != 0 &amp;&amp; a % b == 0</code> 先保护除数。不要写 Python 风格的 <code>0 &lt;= score &lt;= 100</code>。"
          }
        ]
      },
      {
        "title": "完整 C++17：检查输入失败",
        "blocks": [
          {
            "type": "p",
            "html": "以下版本使用输入流状态检查，能拒绝非数字和缺失输入。内置 JSCPP 已支持 `!(cin >> x)` 流状态判断，可直接离线运行；也可点「在线编译运行」用真实 C++17 编译器验证。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int score = 0;\n    cout << \"请输入分数: \";\n    if (!(cin >> score) || score < 0 || score > 100) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    if (score >= 90) {\n        cout << \"A\" << endl;\n    } else if (score >= 80) {\n        cout << \"B\" << endl;\n    } else if (score >= 60) {\n        cout << \"C\" << endl;\n    } else {\n        cout << \"D\" << endl;\n    }\n    return 0;\n}"
          }
        ]
      }
    ],
    "lab": {
      "title": "实验 02：成绩等级判断器",
      "desc": "输入 0~100 的分数，输出 A/B/C/D 等级。试着输入 90、89、60、59 这些边界值检查你的条件。 离线版也支持 `!(cin >> x)` 输入检查，可直接运行；完整 C++17 示例仍可在线编译运行。",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int score = 0;\n    cout << \"请输入分数: \";\n    cin >> score;\n    if (score < 0 || score > 100) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    if (score >= 90) {\n        cout << \"A\" << endl;\n    } else if (score >= 80) {\n        cout << \"B\" << endl;\n    } else if (score >= 60) {\n        cout << \"C\" << endl;\n    } else {\n        cout << \"D\" << endl;\n    }\n    return 0;\n}",
      "stdin": "85\n",
      "expected": "请输入分数: B",
      "hints": [
        "条件顺序从高到低：90、80、60。",
        "检查每个 else if 后面有没有括号和花括号。",
        "输入 85 应该输出 B；输入 60 应该输出 C。"
      ],
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int score = 0;\n    cin >> score;\n    if (score < 0 || score > 100) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    if (score < 0 || score > 100) {\n        cout << \"分数必须在 0~100 之间\" << endl;\n    } else if (score >= 90) {\n        cout << \"A\" << endl;\n    } else if (score >= 80) {\n        cout << \"B\" << endl;\n    } else if (score >= 60) {\n        cout << \"C\" << endl;\n    } else {\n        cout << \"D\" << endl;\n    }\n    return 0;\n}"
    },
    "exercise": {
      "title": "练习：FizzBuzz（C++ 版）",
      "prompt": "输出 1 到 30 的数字：能被 3 整除的输出 Fizz，能被 5 整除的输出 Buzz，同时能被 3 和 5 整除的输出 FizzBuzz，其余输出数字本身。",
      "steps": [
        "用 for 循环遍历 1..30。",
        "先判断 15 的倍数（同时被 3 和 5 整除）。",
        "再判断 3 的倍数、5 的倍数。",
        "否则输出数字。",
        "确认恰好 30 行，并核对第 15、30 行均为 FizzBuzz；解释为什么最具体的条件必须先判断。"
      ],
      "hint": "判断顺序很关键：如果先判断 3 的倍数，15 会只输出 Fizz，不会到 FizzBuzz。",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 30; i++) {\n        if (i % 15 == 0) cout << \"FizzBuzz\" << endl;\n        else if (i % 3 == 0) cout << \"Fizz\" << endl;\n        else if (i % 5 == 0) cout << \"Buzz\" << endl;\n        else cout << i << endl;\n    }\n    return 0;\n}"
    },
    "quiz": [
      {
        "q": "下面代码输出什么？\nfor (int i = 1; i <= 4; i++) {\n    if (i % 2 == 0) continue;\n    cout << i << \" \";\n}",
        "options": [
          "1 2 3 4",
          "1 3",
          "2 4",
          "1 3 4"
        ],
        "answer": 1,
        "explain": "continue 会跳过偶数，只输出奇数 1 和 3。",
        "topic": "循环控制"
      },
      {
        "q": "switch 语句中，某个 case 末尾忘记写 break 会发生什么？",
        "options": [
          "编译错误",
          "只执行这个 case",
          "继续执行后面的 case（穿透）",
          "自动退出程序"
        ],
        "answer": 2,
        "explain": "没有 break 会继续往下执行后续 case 的代码，直到遇到 break 或 switch 结束，这叫 case 穿透。",
        "topic": "switch"
      },
      {
        "q": "要判断「score 在 0 到 100 之间」，正确的 C++ 条件是？",
        "options": [
          "0 <= score <= 100",
          "score >= 0 && score <= 100",
          "score >= 0 || score <= 100",
          "score between 0 and 100"
        ],
        "answer": 1,
        "explain": "C++ 不能链式比较，要用逻辑与 && 连接两个条件。",
        "topic": "条件表达式"
      },
      {
        "q": "下面哪个循环会输出 1 2 3 4 5？",
        "options": [
          "for (int i = 0; i < 5; ++i) cout << i << ' ';",
          "for (int i = 1; i <= 5; ++i) cout << i << ' ';",
          "for (int i = 1; i < 5; ++i) cout << i << ' ';",
          "while (int i = 1; i <= 5; ++i) cout << i << ' ';"
        ],
        "answer": 1,
        "explain": "从 1 开始、条件 i <= 5 才能包含 5；写成 i < 5 只到 4，从 0 开始则从 0 输出。",
        "topic": "循环控制"
      },
      {
        "q": "if (x = 5) 和 if (x == 5) 有什么区别？",
        "options": [
          "完全一样",
          "= 是赋值，x = 5 的结果恒为真，容易误用",
          "== 是赋值，= 是比较",
          "= 不能出现在 if 的条件里"
        ],
        "answer": 1,
        "explain": "单个 = 是赋值，表达式的值是 5（非 0 即真）；判断相等必须用 ==。",
        "topic": "常见坑"
      }
    ],
    "takeaway": "if/else 负责分支，for/while 负责重复；条件写全边界，循环想清不变量，break/continue 别滥用。",
    "prereq": "第 01 课",
    "day": "第 2 天",
    "selfCheck": [
      { "q": "为什么 0 <= score <= 100 不能表示范围判断？", "a": "C++ 会先算 0 <= score 得到 bool，再和 100 比较，结果恒为真；要写 score >= 0 && score <= 100。" },
      { "q": "switch 的 case 末尾忘写 break 会怎样？", "a": "会继续执行后面的 case（fall-through），直到遇到 break 或 switch 结束。" },
      { "q": "for 循环的三段分别什么时候执行？", "a": "初始化只执行一次；条件每轮判断；步进每轮结束后执行。" }
    ],
    "cheatsheet": [
      {
        "title": "if / else if / else",
        "code": "if (score >= 90) {\n    cout << \"A\";\n} else if (score >= 80) {\n    cout << \"B\";\n} else {\n    cout << \"C\";\n}"
      },
      {
        "title": "范围判断要写两个条件",
        "code": "// 错误：0 <= score <= 100 会先算 0 <= score 得到 0/1\nif (score >= 0 && score <= 100) { /* 合法 */ }"
      },
      {
        "title": "switch 与 break",
        "code": "switch (choice) {\n    case 1: cout << \"开始\"; break;\n    case 2: cout << \"设置\"; break;\n    default: cout << \"未知\"; break;   // 忘了 break 会继续执行下一个 case\n}"
      },
      {
        "title": "for / while",
        "code": "for (int i = 1; i <= 5; ++i) { cout << i << ' '; }\n\nint n = 5;\nwhile (n > 0) { cout << n--; }"
      },
      {
        "title": "break 与 continue",
        "code": "for (int i = 1; i <= 10; ++i) {\n    if (i % 2 == 0) continue;  // 跳过本轮\n    if (i > 7) break;          // 结束整个循环\n    cout << i << ' ';          // 输出 1 3 5 7\n}"
      }
    ],
    "next": "l3"
  },
  {
    "id": "l3",
    "num": "03",
    "title": "函数：把逻辑拆成小积木",
    "subtitle": "定义、调用、参数、返回值、作用域和递归，写出可复用、可测试的代码。",
    "duration": "55 分钟",
    "level": "基础",
    "tags": [
      "函数",
      "作用域",
      "递归"
    ],
    "accent": "#f59e0b",
    "imagePrompt": "Colorful modular toy bricks assembling into a program flow, one brick labeled function receiving inputs and returning a value, warm orange and blue palette, clean 3D educational illustration, no text",
    "heroSvg": "<svg viewBox=\"0 0 640 360\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"函数调用与返回示意图\">\n  <defs><linearGradient id=\"l3bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff8eb\"/><stop offset=\"1\" stop-color=\"#eef6ff\"/></linearGradient>\n  <marker id=\"l3arrow\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" fill=\"#c98a2e\"/></marker>\n  </defs>\n  <rect width=\"640\" height=\"360\" rx=\"24\" fill=\"url(#l3bg)\"/>\n  <text x=\"34\" y=\"46\" font-size=\"20\" font-weight=\"700\" fill=\"#5a3410\">函数 = 输入 → 处理 → 输出</text>\n  <text x=\"34\" y=\"70\" font-size=\"13\" fill=\"#8a6a45\">把一段逻辑封装起来，起个名字，以后调用这个名字就能复用。</text>\n  <g font-size=\"13\" fill=\"#5a3410\" font-weight=\"600\">\n    <rect x=\"34\" y=\"112\" width=\"122\" height=\"54\" rx=\"14\" fill=\"#fff\" stroke=\"#ffd8a8\" stroke-width=\"2\"/>\n    <text x=\"95\" y=\"135\" text-anchor=\"middle\">调用 add(3, 5)</text>\n    <text x=\"95\" y=\"154\" text-anchor=\"middle\" font-size=\"11\" fill=\"#9a7b54\">实参：3 和 5</text>\n    <path d=\"M158 139 H206\" stroke=\"#c98a2e\" stroke-width=\"2\" marker-end=\"url(#l3arrow)\"/>\n    <rect x=\"212\" y=\"92\" width=\"230\" height=\"120\" rx=\"20\" fill=\"#ff8a4c\"/>\n    <text x=\"327\" y=\"122\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"15\">int add(int a, int b)</text>\n    <rect x=\"234\" y=\"138\" width=\"186\" height=\"34\" rx=\"10\" fill=\"#fff4e8\"/>\n    <text x=\"327\" y=\"160\" text-anchor=\"middle\" fill=\"#7a3410\">return a + b;</text>\n    <text x=\"327\" y=\"194\" text-anchor=\"middle\" fill=\"#ffe6d4\" font-size=\"11\">形参：a 接收 3，b 接收 5</text>\n    <path d=\"M444 139 H492\" stroke=\"#c98a2e\" stroke-width=\"2\" marker-end=\"url(#l3arrow)\"/>\n    <rect x=\"498\" y=\"112\" width=\"108\" height=\"54\" rx=\"14\" fill=\"#fff\" stroke=\"#ffd8a8\" stroke-width=\"2\"/>\n    <text x=\"552\" y=\"135\" text-anchor=\"middle\">返回 8</text>\n    <text x=\"552\" y=\"154\" text-anchor=\"middle\" font-size=\"11\" fill=\"#9a7b54\">返回值</text>\n    <rect x=\"212\" y=\"238\" width=\"230\" height=\"82\" rx=\"16\" fill=\"#fff\" stroke=\"#d6e4ff\" stroke-width=\"2\"/>\n    <text x=\"327\" y=\"262\" text-anchor=\"middle\" font-size=\"13\" fill=\"#17325e\">调用栈（Call Stack）</text>\n    <rect x=\"234\" y=\"274\" width=\"186\" height=\"16\" rx=\"6\" fill=\"#e8efff\"/>\n    <text x=\"327\" y=\"286\" text-anchor=\"middle\" font-size=\"10\" fill=\"#2f5fe0\">main 的栈帧</text>\n    <rect x=\"234\" y=\"294\" width=\"186\" height=\"16\" rx=\"6\" fill=\"#ffead8\"/>\n    <text x=\"327\" y=\"306\" text-anchor=\"middle\" font-size=\"10\" fill=\"#a44b12\">add 的栈帧（a=3, b=5）</text>\n    <text x=\"327\" y=\"342\" text-anchor=\"middle\" font-size=\"11\" fill=\"#8a6a45\">函数返回后，add 的栈帧被销毁，局部变量随之消失。</text>\n  </g>\n</svg>",
    "objectives": [
      "会定义函数、传参、接收返回值",
      "理解「值传递」：函数里改形参不会影响调用处的实参",
      "知道局部变量的作用域只在函数 / 代码块内部",
      "为函数写输入契约和测试；用小范围阶乘理解递归与终止条件"
    ],
    "pythonCompare": [
      {
        "concept": "定义函数",
        "python": "def add(a, b):\n    return a + b",
        "cpp": "int add(int a, int b) {\n    return a + b;\n}",
        "note": "C++ 要写返回类型和参数类型。"
      },
      {
        "concept": "调用",
        "python": "print(add(3, 5))",
        "cpp": "cout << add(3, 5) << endl;",
        "note": "调用形式几乎一样。"
      },
      {
        "concept": "作用域",
        "python": "局部变量在函数内有效",
        "cpp": "局部变量在 { } 块内有效",
        "note": "C++ 的 for 循环变量 i 离开循环就失效。"
      },
      {
        "concept": "递归",
        "python": "def fact(n):\n    return 1 if n <= 1 else n * fact(n-1)",
        "cpp": "int fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n-1);\n}",
        "note": "递归一定要有终止条件，否则会栈溢出。"
      }
    ],
    "sections": [
      {
        "title": "1. 为什么需要函数？",
        "blocks": [
          {
            "type": "p",
            "html": "当一段逻辑要重复使用，或者 main 变得越来越长，就应该把它拆成函数。函数有三个好处：<strong>复用</strong>（写一次，处处调用）、<strong>可读</strong>（名字说明意图）、<strong>可测试</strong>（单独验证输入输出）。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int square(int x) {\n    return x * x;\n}\n\nint main() {\n    cout << square(3) << \" \" << square(5) << endl;  // 9 25\n    return 0;\n}"
          }
        ]
      },
      {
        "title": "2. 参数、返回值与作用域",
        "blocks": [
          {
            "type": "p",
            "html": "函数定义里的参数叫<strong>形参</strong>，调用时提供的值叫<strong>实参</strong>。本课的 int 形参按值传递：形参得到实参的副本，修改形参不会修改原变量。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "void change(int x) {\n    x = 100;  // 只改了副本\n}\n\nint main() {\n    int a = 5;\n    change(a);\n    cout << a << endl;  // 仍然是 5\n    return 0;\n}"
          },
          {
            "type": "tip",
            "html": "如果函数不需要返回值，返回类型写 <code>void</code>。本课示例中的普通局部变量只在所在的 <code>{ }</code> 块内可见，离开该块时生命周期结束。不同函数的同名局部变量互不影响。"
          }
        ]
      },
      {
        "title": "3. 递归：函数调用自己",
        "blocks": [
          {
            "type": "p",
            "html": "递归是把问题拆成更小的同类问题。写递归只要抓住两点：<strong>终止条件</strong>（什么时候直接返回）和<strong>递推关系</strong>（大问题怎么变成小问题）。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int fact(int n) {\n    if (n <= 1) return 1;      // 终止条件\n    return n * fact(n - 1);    // 递推\n}\n\nint main() {\n    cout << fact(5) << endl;   // 120\n    return 0;\n}"
          },
          {
            "type": "p",
            "html": "递归调用会在调用栈上层层压栈，层数太深会导致<strong>栈溢出</strong>。工程中能用循环解决且逻辑不复杂时，循环往往更省内存。"
          }
        ]
      },
      {
        "title": "4. 值传递 vs 指针 / 引用（预告）",
        "blocks": [
          {
            "type": "p",
            "html": "对 int 等小类型，值传递很常用；大型对象的只读输入通常会使用 const 引用，后续再学。若要让函数修改调用者的变量，可以传入指针或非 const 引用。下一课先用指针实现。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "// 值传递：a、b 是副本\nint add(int a, int b) { return a + b; }\n\n// 指针传递：可以修改调用者的变量（下一课详细讲）\n// void swap(int* a, int* b) { ... }"
          }
        ]
      },
      {
        "title": "5. 先写契约，再写单元测试",
        "blocks": [
          {
            "type": "p",
            "html": "函数测试尽量不依赖键盘和提示语：计算函数接收参数、返回结果，main 负责输入输出。阶乘示例的 int 版在至少 32 位的 int 实现上仅练习 <code>0..12</code>，负数不在定义域；更大输入需要另选表示和算法，不能靠递归自动解决溢出。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "// 文件顶部加入 #include <cassert>\n// 以下断言放在 main 内，并先提供 gcd、square、isPrime 的定义。\nassert(gcd(48, 18) == 6);\nassert(gcd(0, 7) == 7);\nassert(gcd(0, 0) == 0); // 本课约定\nassert(square(0) == 0);\nassert(square(1000) == 1000000);\nassert(!isPrime(-1));\nassert(!isPrime(1));\nassert(isPrime(2));\nassert(!isPrime(49));"
          },
          {
            "type": "list",
            "items": [
              "在真实 C++17 编译器运行 assert 测试；断言失败会停止，测试时不要定义 NDEBUG。",
              "声明必须在调用处可见：把函数定义放在 main 前，或先提供函数声明。",
              "手工画出 fact(3) 的调用和返回，说明它为什么终止；再写循环版比较。",
              "通关证据：至少一项正常值、一项边界值、一项非法输入处理，记录预期与实际。"
            ]
          }
        ]
      },
      {
        "title": "完整 C++17：检查输入失败",
        "blocks": [
          {
            "type": "p",
            "html": "以下版本使用输入流状态检查，能拒绝非数字和缺失输入。内置 JSCPP 已支持 `!(cin >> x)` 流状态判断，可直接离线运行；也可点「在线编译运行」用真实 C++17 编译器验证。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint gcd(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint square(int x) {\n    return x * x;\n}\n\nint main() {\n    int a, b;\n    if (!(cin >> a >> b) || a < 0 || a > 1000 || b < 0 || b > 1000) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    cout << \"gcd=\" << gcd(a, b) << endl;\n    cout << \"square=\" << square(a) << endl;\n    return 0;\n}"
          }
        ]
      }
    ],
    "lab": {
      "title": "实验 03：最大公约数与平方",
      "desc": "输入两个 0..1000 的整数，用函数计算最大公约数和第一个数的平方。本课程约定 gcd(0,0)=0；超出范围的情况先拒绝，避免平方溢出。 离线版也支持 `!(cin >> x)` 输入检查，可直接运行；完整 C++17 示例仍可在线编译运行。",
      "starter": "#include <iostream>\nusing namespace std;\n\nint gcd(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint square(int x) {\n    return x * x;\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    if (a < 0 || a > 1000 || b < 0 || b > 1000) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    cout << \"gcd=\" << gcd(a, b) << endl;\n    cout << \"square=\" << square(a) << endl;\n    return 0;\n}",
      "stdin": "48 18\n",
      "expected": "gcd=6\nsquare=2304",
      "hints": [
        "gcd 函数用 while 循环反复取余，直到 b 变成 0。",
        "return 后面的表达式会作为函数结果返回给调用处。",
        "试试把 square 改成 int cube(int x) { return x*x*x; } 并调用它。"
      ],
      "solution": "#include <iostream>\nusing namespace std;\n\nint gcd(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint square(int x) { return x * x; }\nint cube(int x) { return x * x * x; }\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    if (a < 0 || a > 1000 || b < 0 || b > 1000) {\n        cout << \"输入错误\" << endl;\n        return 1;\n    }\n    cout << \"gcd=\" << gcd(a, b) << endl;\n    cout << \"square=\" << square(a) << endl;\n    cout << \"cube=\" << cube(a) << endl;\n    return 0;\n}"
    },
    "exercise": {
      "title": "练习：写一个素数判断函数",
      "prompt": "实现 bool isPrime(int n)，判断 n 是否为素数，并在 main 中输出 1~30 之间的所有素数。",
      "steps": [
        "如果 n < 2，返回 false。",
        "用 for 循环从 i = 2 开始，在 i <= n / i 时检查整除（先排除了 n < 2，故除数始终为正）。",
        "发现能整除就返回 false。",
        "循环结束还没找到因子，返回 true。"
      ],
      "hint": "检查到平方根即可；写 i <= n / i 与 i*i <= n 在正数域等价，且不会先让 i*i 发生 int 溢出。",
      "solution": "#include <iostream>\nusing namespace std;\n\nbool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i <= n / i; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    for (int n = 1; n <= 30; n++) {\n        if (isPrime(n)) cout << n << \" \";\n    }\n    cout << endl;\n    return 0;\n}"
    },
    "quiz": [
      {
        "q": "值传递的函数 void f(int x) { x = 10; }，在 main 中 int a = 3; f(a); 后 a 的值是？",
        "options": [
          "10",
          "3",
          "0",
          "编译错误"
        ],
        "answer": 1,
        "explain": "值传递只把 a 的副本交给 x，函数里修改 x 不会影响 main 里的 a，所以 a 仍是 3。",
        "topic": "值传递"
      },
      {
        "q": "递归函数最重要的两个要素是？",
        "options": [
          "循环和数组",
          "终止条件和递推关系",
          "指针和引用",
          "输入和输出"
        ],
        "answer": 1,
        "explain": "递归必须有终止条件避免无限调用，还要有把大问题化成小问题的递推关系。",
        "topic": "递归"
      },
      {
        "q": "下面代码输出什么？\nint f(int n) { return n <= 1 ? 1 : n * f(n - 1); }\ncout << f(4);",
        "options": [
          "4",
          "10",
          "24",
          "120"
        ],
        "answer": 2,
        "explain": "f(4) = 4 × 3 × 2 × 1 = 24。",
        "topic": "递归"
      },
      {
        "q": "下面哪一行是合法的函数声明（原型）？",
        "options": [
          "int add(int a, int b);",
          "add(int a, int b);",
          "int add(a, b);",
          "function add(int a, int b)"
        ],
        "answer": 0,
        "explain": "函数原型要写全返回类型、函数名和参数类型，以分号结尾；参数名可以省略但类型不能省。",
        "topic": "函数声明"
      },
      {
        "q": "局部变量 int x = 1; 定义在函数内部，它的作用域是？",
        "options": [
          "整个程序",
          "从定义处到所在代码块结束",
          "只有 main 函数可用",
          "整个文件"
        ],
        "answer": 1,
        "explain": "局部变量只在自己所在的代码块内可见，离开花括号就失效。",
        "topic": "作用域"
      }
    ],
    "takeaway": "函数把一段逻辑包成可复用的积木：先写清参数和返回值契约，再用小测试验证；递归必须有基准情形。",
    "prereq": "第 02 课",
    "day": "第 3 天",
    "selfCheck": [
      { "q": "值传递和引用传递有什么区别？", "a": "值传递复制一份，函数内修改不影响调用者；引用传递是别名，可以修改调用者变量。" },
      { "q": "递归函数必须具备哪两个要素？", "a": "基准情形（终止条件）和向基准推进的递归步骤，否则会无限递归导致栈溢出。" },
      { "q": "函数声明（原型）的作用是什么？", "a": "告诉编译器函数名、参数和返回类型，让调用写在定义之前也能通过编译。" }
    ],
    "cheatsheet": [
      {
        "title": "定义与调用",
        "code": "int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    cout << add(2, 3);   // 5\n    return 0;\n}"
      },
      {
        "title": "先声明后使用",
        "code": "int add(int a, int b);   // 函数声明（原型）\n\nint main() {\n    cout << add(2, 3);\n    return 0;\n}\n\nint add(int a, int b) { return a + b; }"
      },
      {
        "title": "值传递",
        "code": "void change(int x) { x = 100; }   // 改的是副本\nint a = 3;\nchange(a);                       // a 仍然是 3"
      },
      {
        "title": "递归两要素",
        "code": "int fact(int n) {\n    if (n <= 1) return 1;   // 基准情形\n    return n * fact(n - 1); // 向基准推进\n}"
      },
      {
        "title": "用 assert 写小测试",
        "code": "#include <cassert>\nassert(isPrime(2));\nassert(!isPrime(1));\nassert(isPrime(29));\n// 编译时不要加 -DNDEBUG，否则 assert 会被移除"
      }
    ],
    "next": "l4"
  },
  {
    "id": "l4",
    "num": "04",
    "title": "容器、数组与指针",
    "subtitle": "先用 vector 与 string 表达数据，再用数组、引用和指针理解边界及生命周期。",
    "duration": "65 分钟",
    "level": "进阶",
    "tags": [
      "数组",
      "指针",
      "内存",
      "系统基础"
    ],
    "accent": "#ef4444",
    "imagePrompt": "An educational illustration of contiguous memory cells with address labels and a pointer arrow pointing to one cell, red and navy blue palette, clean technical diagram, no text",
    "heroSvg": "<svg viewBox=\"0 0 640 360\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"数组连续内存与指针示意图\">\n  <defs><linearGradient id=\"l4bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff1f1\"/><stop offset=\"1\" stop-color=\"#eef4ff\"/></linearGradient>\n  <marker id=\"l4arrow\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" fill=\"#ef4444\"/></marker>\n  </defs>\n  <rect width=\"640\" height=\"360\" rx=\"24\" fill=\"url(#l4bg)\"/>\n  <text x=\"34\" y=\"46\" font-size=\"20\" font-weight=\"700\" fill=\"#5b1616\">数组：一排连续的内存格子</text>\n  <text x=\"34\" y=\"70\" font-size=\"13\" fill=\"#7a4b4b\">下标从 0 开始；数组名通常代表首元素地址。</text>\n  <g font-family=\"ui-monospace,Consolas,monospace\">\n    <g transform=\"translate(72,120)\">\n      <rect x=\"0\" y=\"0\" width=\"100\" height=\"72\" rx=\"10\" fill=\"#fff\" stroke=\"#ffb4b4\" stroke-width=\"2\"/>\n      <text x=\"50\" y=\"34\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#5b1616\">5</text>\n      <text x=\"50\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" fill=\"#9a6a6a\">0x1000</text>\n      <rect x=\"106\" y=\"0\" width=\"100\" height=\"72\" rx=\"10\" fill=\"#fff\" stroke=\"#ffb4b4\" stroke-width=\"2\"/>\n      <text x=\"156\" y=\"34\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#5b1616\">2</text>\n      <text x=\"156\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" fill=\"#9a6a6a\">0x1004</text>\n      <rect x=\"212\" y=\"0\" width=\"100\" height=\"72\" rx=\"10\" fill=\"#ffe7e7\" stroke=\"#ef4444\" stroke-width=\"3\"/>\n      <text x=\"262\" y=\"34\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#b91c1c\">9</text>\n      <text x=\"262\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" fill=\"#9a6a6a\">0x1008</text>\n      <rect x=\"318\" y=\"0\" width=\"100\" height=\"72\" rx=\"10\" fill=\"#fff\" stroke=\"#ffb4b4\" stroke-width=\"2\"/>\n      <text x=\"368\" y=\"34\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#5b1616\">1</text>\n      <text x=\"368\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" fill=\"#9a6a6a\">0x100c</text>\n      <rect x=\"424\" y=\"0\" width=\"100\" height=\"72\" rx=\"10\" fill=\"#fff\" stroke=\"#ffb4b4\" stroke-width=\"2\"/>\n      <text x=\"474\" y=\"34\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#5b1616\">3</text>\n      <text x=\"474\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" fill=\"#9a6a6a\">0x1010</text>\n      <text x=\"50\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#9a6a6a\">arr[0]</text>\n      <text x=\"156\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#9a6a6a\">arr[1]</text>\n      <text x=\"262\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">arr[2]</text>\n      <text x=\"368\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#9a6a6a\">arr[3]</text>\n      <text x=\"474\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#9a6a6a\">arr[4]</text>\n    </g>\n    <g transform=\"translate(72,250)\">\n      <rect x=\"0\" y=\"0\" width=\"130\" height=\"46\" rx=\"12\" fill=\"#4f7cff\"/>\n      <text x=\"65\" y=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"12\" font-weight=\"700\">int* p = &amp;arr[2]</text>\n      <text x=\"65\" y=\"36\" text-anchor=\"middle\" fill=\"#dbe7ff\" font-size=\"10\">保存的是地址</text>\n      <path d=\"M132 24 C180 24 196 16 234 16\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" marker-end=\"url(#l4arrow)\"/>\n      <text x=\"180\" y=\"54\" font-size=\"11\" fill=\"#7a4b4b\">p 指向 arr[2]，*p == 9</text>\n    </g>\n    <g transform=\"translate(384,250)\">\n      <rect x=\"0\" y=\"0\" width=\"210\" height=\"46\" rx=\"12\" fill=\"#fff\" stroke=\"#ffb4b4\"/>\n      <text x=\"105\" y=\"20\" text-anchor=\"middle\" fill=\"#5b1616\" font-size=\"12\" font-weight=\"700\">越界访问 arr[5] / arr[-1]</text>\n      <text x=\"105\" y=\"36\" text-anchor=\"middle\" fill=\"#9a6a6a\" font-size=\"10\">未定义行为：可能崩溃或改坏别的数据</text>\n    </g>\n  </g>\n</svg>",
    "objectives": [
      "理解数组是一段连续内存，下标从 0 开始",
      "优先认识 std::vector / std::string，并理解 C 风格字符串的容量与结束符",
      "理解指针保存地址，会用 & 取地址、* 解引用",
      "会用指针交换调用者的两个变量，并知道数组越界的危险"
    ],
    "pythonCompare": [
      {
        "concept": "数组 / 列表",
        "python": "a = [5, 2, 9, 1, 3]",
        "cpp": "int a[5] = {5, 2, 9, 1, 3};",
        "note": "C++ 原生数组长度固定，不会自动扩容；std::vector 才是动态数组。"
      },
      {
        "concept": "长度",
        "python": "len(a)",
        "cpp": "sizeof(a) / sizeof(a[0])（仅限数组本身）",
        "note": "传进函数后数组会退化成指针，长度要额外传参。"
      },
      {
        "concept": "字符串",
        "python": "s = 'hello'; len(s)",
        "cpp": "char s[20] = \"hello\"; strlen(s);",
        "note": "C 风格字符串以 '\\0' 结尾；现代 C++ 用 std::string。"
      },
      {
        "concept": "引用 / 指针",
        "python": "对象引用自动管理",
        "cpp": "int* p = &x; *p = 10;",
        "note": "指针让你直接操作内存地址，强大但需要小心。"
      }
    ],
    "sections": [
      {
        "title": "0. 现代 C++ 主线：先用容器表达意图",
        "blocks": [
          {
            "type": "p",
            "html": "本课两条线不混淆：标准 C++17 项目优先用 <code>std::vector</code> 与 <code>std::string</code> 管理数据；原生数组和字符数组用于解释布局、边界及离线子集。工具的限制不代表现代 C++ 的推荐写法。以下完整示例在真实编译器运行。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<int> values{5, 2, 9, 1, 3};\n    int sum = 0;\n    for (int value : values) sum += value;\n    std::string title = \"hello C++\";\n    std::cout << sum << \" \" << title.size() << '\\n';\n    std::cout << values.at(0) << '\\n';\n}"
          },
          {
            "type": "tip",
            "html": "范围 for 避免手写下标；<code>at()</code> 越界会抛出异常，<code>operator[]</code> 不做边界检查。string 的 size 是字符单元数量，UTF-8 中文通常占多个字节，不能直接当作人眼字符数。"
          }
        ]
      },
      {
        "title": "1. 数组：一排连续的内存格子",
        "blocks": [
          {
            "type": "p",
            "html": "数组把多个同类型元素紧挨着放在内存里。声明 <code>int arr[5] = {5, 2, 9, 1, 3};</code> 后，<code>arr[0]</code> 是第一格，<code>arr[4]</code> 是最后一格。C++ 不会替你检查下标，访问 <code>arr[5]</code> 就是<strong>越界</strong>，属于未定义行为。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int arr[5] = {5, 2, 9, 1, 3};\nint sum = 0;\nfor (int i = 0; i < 5; i++) {\n    sum += arr[i];\n}\ncout << \"sum=\" << sum << endl;  // 20"
          },
          {
            "type": "tip",
            "html": "循环边界写 <code>i &lt; n</code> 而不是 <code>i &lt;= n</code>，是最常见的防越界习惯。"
          }
        ]
      },
      {
        "title": "2. 字符数组：C 风格字符串",
        "blocks": [
          {
            "type": "p",
            "html": "在 C++ 里，C 风格字符串就是字符数组，并以一个隐藏的结束符 <code>'\\0'</code> 结尾。<code>strlen</code> 计算的是结束符之前的字符数，不包含 <code>'\\0'</code>。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <cstring>\n\nchar s[20] = \"hello\";\ncout << strlen(s) << endl;       // 5\ncout << sizeof(s) << endl;       // 20（整个数组的字节数）\n\nchar t[20];\nstrcpy(t, s);                    // 复制\ncout << strcmp(s, t) << endl;    // 0 表示相等"
          },
          {
            "type": "p",
            "html": "标准 C++ 项目更推荐 <code>std::string</code>，它会自动管理长度和内存；JSCPP 离线运行器暂不支持它，所以本课实验使用字符数组，可以点击「在线编译运行」试试 <code>std::string</code>。"
          }
        ]
      },
      {
        "title": "3. 指针：保存地址的变量",
        "blocks": [
          {
            "type": "p",
            "html": "每个变量在内存里都有地址。用 <code>&amp;x</code> 取出 x 的地址，用 <code>int* p</code> 声明一个「指向 int 的指针」，用 <code>*p</code> 访问 p 指向的那块内存。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "int x = 10;\nint* p = &x;      // p 保存 x 的地址\ncout << *p << endl; // 10（解引用）\n*p = 20;            // 通过指针修改 x\ncout << x << endl;  // 20"
          },
          {
            "type": "p",
            "html": "指针本身也是一个变量，它有自己的地址，里面装的是另一个变量的地址。可以画成「箭头」：<code>p → x</code>。"
          }
        ]
      },
      {
        "title": "4. 用指针交换调用者的两个变量",
        "blocks": [
          {
            "type": "p",
            "html": "普通 int 值参数得到的是副本，函数里交换它们不会改变原变量。本例传入变量地址，再通过指针修改原变量；引用参数或 std::swap 也能实现交换。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "void swapInt(int* a, int* b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\nint main() {\n    int x = 10, y = 20;\n    swapInt(&x, &y);\n    cout << x << \" \" << y << endl;  // 20 10\n    return 0;\n}"
          },
          {
            "type": "tip",
            "html": "系统基础：局部变量通常放在栈上，函数返回时栈帧销毁；指针可以指向栈、堆或全局区的数据。永远不要解引用未初始化或已经释放的指针。"
          }
        ]
      },
      {
        "title": "5. 引用、生命周期与容量契约",
        "blocks": [
          {
            "type": "code",
            "lang": "cpp",
            "code": "void swapRef(int& a, int& b) {\n    int temporary = a;\n    a = b;\n    b = temporary;\n}\n// int x = 10, y = 20; swapRef(x, y);\n// const std::string& 表示只读借用，不复制整个字符串。"
          },
          {
            "type": "list",
            "items": [
              "指针示例只借用仍然存活的对象；nullptr 不指向对象，绝不能解引用。离开局部变量作用域后，不再保留或使用其地址。",
              "数组不是指针：数组在多数表达式中转换成首元素指针；sizeof(数组) 与 sizeof(指针) 含义不同。",
              "strcpy 不检查目标容量。复制前须证明目标至少有 strlen(源)+1 个元素；不要把未经验证的输入复制进去。",
              "reverseArr 的契约：n >= 0，且 n > 0 时 a 指向至少 n 个有效元素；n=0 时函数不得访问 a。"
            ]
          },
          {
            "type": "tip",
            "html": "反转练习测试长度 0、1、2、5 和重复值数组；再反转一次必须恢复原序列。这是“性质测试”，比只记住一个答案更有用。后续资源管理采用 RAII 与智能指针，而不是默认手写 new/delete。"
          }
        ]
      }
    ],
    "lab": {
      "title": "实验 04：数组求和 + 指针交换",
      "desc": "遍历数组求总和与平均值，用 strlen 测字符串长度，再用指针函数交换两个整数。",
      "starter": "#include <iostream>\n#include <cstring>\nusing namespace std;\n\nvoid swapInt(int* a, int* b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\nint main() {\n    int arr[5] = {5, 2, 9, 1, 3};\n    int n = 5;\n    int sum = 0;\n    for (int i = 0; i < n; i++) {\n        sum += arr[i];\n    }\n    cout << \"sum=\" << sum << \" avg=\" << sum * 1.0 / n << endl;\n\n    char s[20] = \"hello\";\n    cout << \"len=\" << strlen(s) << endl;\n\n    int x = 10, y = 20;\n    swapInt(&x, &y);\n    cout << \"x=\" << x << \" y=\" << y << endl;\n    return 0;\n}",
      "stdin": "",
      "expected": "sum=20 avg=4\nlen=5\nx=20 y=10",
      "hints": [
        "数组下标从 0 到 n-1。",
        "sum * 1.0 / n 才会得到小数平均值。",
        "swapInt 的参数是 int*，调用时要传 &x 和 &y。"
      ],
      "solution": "#include <iostream>\n#include <cstring>\nusing namespace std;\n\nvoid swapInt(int* a, int* b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\nint main() {\n    int arr[5] = {5, 2, 9, 1, 3};\n    int n = 5;\n    int sum = 0;\n    for (int i = 0; i < n; i++) sum += arr[i];\n    cout << \"sum=\" << sum << \" avg=\" << sum * 1.0 / n << endl;\n\n    char s[20] = \"hello\";\n    cout << \"len=\" << strlen(s) << endl;\n\n    int x = 10, y = 20;\n    swapInt(&x, &y);\n    cout << \"x=\" << x << \" y=\" << y << endl;\n    return 0;\n}"
    },
    "exercise": {
      "title": "练习：原地反转数组",
      "prompt": "实现 void reverseArr(int* a, int n)，把数组原地反转。例如 {1, 2, 3, 4, 5} 变成 {5, 4, 3, 2, 1}，不要创建新数组。",
      "steps": [
        "用两个下标 i = 0，j = n - 1。",
        "当 i < j 时，交换 a[i] 和 a[j]。",
        "i++，j--，继续。",
        "在 main 中遍历输出反转后的数组。",
        "测试空逻辑区间、单元素、偶数/奇数长度和重复值；连续反转两次应恢复原数组，不使用非标准的零长度原生数组。"
      ],
      "hint": "交换可以用临时变量 int t = a[i]; a[i] = a[j]; a[j] = t;，也可以用你写的 swapInt(&a[i], &a[j])。",
      "solution": "#include <iostream>\nusing namespace std;\n\nvoid reverseArr(int* a, int n) {\n    int i = 0, j = n - 1;\n    while (i < j) {\n        int t = a[i];\n        a[i] = a[j];\n        a[j] = t;\n        i++;\n        j--;\n    }\n}\n\nint main() {\n    int arr[5] = {1, 2, 3, 4, 5};\n    reverseArr(arr, 5);\n    for (int i = 0; i < 5; i++) cout << arr[i] << \" \";\n    cout << endl;\n    return 0;\n}"
    },
    "quiz": [
      {
        "q": "int arr[5] = {1,2,3,4,5}; 访问 arr[5] 会发生什么？",
        "options": [
          "输出 5",
          "输出 0",
          "越界，属于未定义行为",
          "自动变成 arr[4]"
        ],
        "answer": 2,
        "explain": "合法下标是 0~4。arr[5] 已经越过数组边界，C++ 不会自动检查，结果是未定义行为。",
        "topic": "数组与越界"
      },
      {
        "q": "int x = 10; int* p = &x; 那么 *p 的值是？",
        "options": [
          "x 的地址",
          "10",
          "&x",
          "编译错误"
        ],
        "answer": 1,
        "explain": "p 保存 x 的地址，*p 解引用得到 x 的值 10。",
        "topic": "指针"
      },
      {
        "q": "为什么 swapInt 要用 int* 参数而不是 int 参数？",
        "options": [
          "指针运行更快",
          "值传递只能改副本，指针可以修改调用者的变量",
          "int 不能交换",
          "因为数组必须用指针"
        ],
        "answer": 1,
        "explain": "普通 int 参数是副本；传入地址后，函数通过 *a / *b 直接修改原变量。",
        "topic": "值传递与指针"
      },
      {
        "q": "int a[5] = {1, 2, 3}; 那么 a[3] 的值是多少？",
        "options": [
          "0",
          "未定义",
          "3",
          "编译错误"
        ],
        "answer": 0,
        "explain": "部分初始化时，剩余元素会被自动初始化为 0，所以 a[3] 和 a[4] 都是 0。",
        "topic": "数组初始化"
      },
      {
        "q": "int& r = x; 中 r 是什么？",
        "options": [
          "x 的副本",
          "x 的别名，修改 r 就是修改 x",
          "指向 x 的指针",
          "一个不能修改的常量"
        ],
        "answer": 1,
        "explain": "引用是已有变量的别名，必须初始化，之后修改 r 就等于修改 x。",
        "topic": "引用"
      }
    ],
    "takeaway": "日常先用 vector/string 表达数据；数组、引用、指针帮你理解内存布局、边界和生命周期。",
    "prereq": "第 03 课",
    "day": "第 4 天",
    "selfCheck": [
      { "q": "int a[5] 的合法下标范围是多少？", "a": "0 到 4；访问 a[5] 越界，行为未定义。" },
      { "q": "int* p = &x; *p = 20; 之后 x 是多少？", "a": "20；*p 解引用直接修改了 x。" },
      { "q": "为什么日常优先用 vector 而不是裸数组？", "a": "vector 自动管理容量，可动态扩容，size() 给出长度，配合 at() 还能检查越界。" }
    ],
    "cheatsheet": [
      {
        "title": "vector 与 string（标准 C++）",
        "code": "#include <vector>\n#include <string>\n\nvector<int> v = {1, 2, 3};\nv.push_back(4);        // 末尾追加\ncout << v.size();      // 4\nstring s = \"hello\";\ncout << s.size();      // 5"
      },
      {
        "title": "数组与合法下标",
        "code": "int a[5] = {1, 2, 3, 4, 5};\n// 合法下标 0..4；a[5] 越界，行为未定义\nfor (int i = 0; i < 5; ++i) cout << a[i] << ' ';"
      },
      {
        "title": "指针：保存地址",
        "code": "int x = 10;\nint* p = &x;   // p 指向 x\n*p = 20;       // 通过指针修改 x，x 现在是 20\ncout << x;     // 20"
      },
      {
        "title": "引用：别名",
        "code": "int x = 10;\nint& r = x;    // r 是 x 的别名，必须初始化\nr = 30;        // x 也变成 30\n// 引用一旦绑定不能改指向别的变量"
      },
      {
        "title": "用指针交换两个变量",
        "code": "void swapInt(int* a, int* b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n// 调用：swapInt(&x, &y);"
      },
      {
        "title": "数组反转模板",
        "code": "void reverseArr(int* a, int n) {\n    for (int i = 0, j = n - 1; i < j; ++i, --j) {\n        int t = a[i]; a[i] = a[j]; a[j] = t;\n    }\n}"
      }
    ],
    "next": "l5"
  },
  {
    "id": "l5",
    "num": "05",
    "title": "项目实战：成绩统计器",
    "subtitle": "把变量、循环、函数、数组组合成一个完整小项目，并认识冒泡排序与复杂度。",
    "duration": "75 分钟",
    "level": "项目",
    "tags": [
      "项目练习",
      "算法练习",
      "综合实战"
    ],
    "accent": "#10b981",
    "imagePrompt": "A modern illustration of a student grade dashboard with sorted bar charts, checkmarks and a laptop, green and navy palette, clean project poster style, no text",
    "heroSvg": "<svg viewBox=\"0 0 640 360\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"成绩统计器与冒泡排序示意图\">\n  <defs><linearGradient id=\"l5bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ecfdf5\"/><stop offset=\"1\" stop-color=\"#eef4ff\"/></linearGradient></defs>\n  <rect width=\"640\" height=\"360\" rx=\"24\" fill=\"url(#l5bg)\"/>\n  <text x=\"34\" y=\"46\" font-size=\"20\" font-weight=\"700\" fill=\"#064e3b\">项目拆解：读入 → 处理 → 排序 → 输出</text>\n  <text x=\"34\" y=\"70\" font-size=\"13\" fill=\"#4b7a68\">先让程序跑起来，再逐步加功能；每个小功能都拆成函数。</text>\n  <g font-size=\"12\" fill=\"#064e3b\" font-weight=\"600\">\n    <rect x=\"34\" y=\"98\" width=\"128\" height=\"54\" rx=\"14\" fill=\"#10b981\"/>\n    <text x=\"98\" y=\"121\" text-anchor=\"middle\" fill=\"#fff\">1. 读入 n 个成绩</text>\n    <text x=\"98\" y=\"139\" text-anchor=\"middle\" fill=\"#d1fae5\" font-size=\"10\">cin + for 循环</text>\n    <path d=\"M164 125 H186\" stroke=\"#6ee7b7\" stroke-width=\"3\"/>\n    <rect x=\"190\" y=\"98\" width=\"128\" height=\"54\" rx=\"14\" fill=\"#0ea5a4\"/>\n    <text x=\"254\" y=\"121\" text-anchor=\"middle\" fill=\"#fff\">2. 统计总分 / 平均</text>\n    <text x=\"254\" y=\"139\" text-anchor=\"middle\" fill=\"#cffafe\" font-size=\"10\">累加 + 浮点除法</text>\n    <path d=\"M320 125 H342\" stroke=\"#6ee7b7\" stroke-width=\"3\"/>\n    <rect x=\"346\" y=\"98\" width=\"128\" height=\"54\" rx=\"14\" fill=\"#4f7cff\"/>\n    <text x=\"410\" y=\"121\" text-anchor=\"middle\" fill=\"#fff\">3. 从高到低排序</text>\n    <text x=\"410\" y=\"139\" text-anchor=\"middle\" fill=\"#dbe7ff\" font-size=\"10\">冒泡排序函数</text>\n    <path d=\"M476 125 H498\" stroke=\"#6ee7b7\" stroke-width=\"3\"/>\n    <rect x=\"502\" y=\"98\" width=\"104\" height=\"54\" rx=\"14\" fill=\"#8b5cf6\"/>\n    <text x=\"554\" y=\"121\" text-anchor=\"middle\" fill=\"#fff\">4. 输出报告</text>\n    <text x=\"554\" y=\"139\" text-anchor=\"middle\" fill=\"#ede9fe\" font-size=\"10\">最高 / 最低 / 平均</text>\n  </g>\n  <g transform=\"translate(44,190)\">\n    <rect width=\"256\" height=\"140\" rx=\"16\" fill=\"#fff\" stroke=\"#bbf7d0\"/>\n    <text x=\"18\" y=\"28\" font-size=\"13\" font-weight=\"700\" fill=\"#064e3b\">排序前</text>\n    <g>\n      <rect x=\"24\" y=\"112\" width=\"32\" height=\"60\" rx=\"6\" fill=\"#6ee7b7\"/>\n      <rect x=\"68\" y=\"88\" width=\"32\" height=\"84\" rx=\"6\" fill=\"#34d399\"/>\n      <rect x=\"112\" y=\"70\" width=\"32\" height=\"102\" rx=\"6\" fill=\"#10b981\"/>\n      <rect x=\"156\" y=\"100\" width=\"32\" height=\"72\" rx=\"6\" fill=\"#0ea5a4\"/>\n      <rect x=\"200\" y=\"58\" width=\"32\" height=\"114\" rx=\"6\" fill=\"#4f7cff\"/>\n    </g>\n    <text x=\"40\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">88</text>\n    <text x=\"84\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">92</text>\n    <text x=\"128\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">75</text>\n    <text x=\"172\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">100</text>\n    <text x=\"216\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">60</text>\n  </g>\n  <g transform=\"translate(340,190)\">\n    <rect width=\"256\" height=\"140\" rx=\"16\" fill=\"#fff\" stroke=\"#c9d9ff\"/>\n    <text x=\"18\" y=\"28\" font-size=\"13\" font-weight=\"700\" fill=\"#17325e\">排序后（从高到低）</text>\n    <g>\n      <rect x=\"24\" y=\"58\" width=\"32\" height=\"114\" rx=\"6\" fill=\"#4f7cff\"/>\n      <rect x=\"68\" y=\"70\" width=\"32\" height=\"102\" rx=\"6\" fill=\"#6366f1\"/>\n      <rect x=\"112\" y=\"88\" width=\"32\" height=\"84\" rx=\"6\" fill=\"#8b5cf6\"/>\n      <rect x=\"156\" y=\"100\" width=\"32\" height=\"72\" rx=\"6\" fill=\"#0ea5a4\"/>\n      <rect x=\"200\" y=\"112\" width=\"32\" height=\"60\" rx=\"6\" fill=\"#6ee7b7\"/>\n    </g>\n    <text x=\"40\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#17325e\">100</text>\n    <text x=\"84\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#17325e\">92</text>\n    <text x=\"128\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#17325e\">88</text>\n    <text x=\"172\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#17325e\">75</text>\n    <text x=\"216\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#17325e\">60</text>\n  </g>\n</svg>",
    "objectives": [
      "把一个小项目拆成「读入、统计、排序、输出」四个子任务",
      "掌握冒泡排序的两层循环与交换逻辑",
      "理解 O(n²) 与 O(n log n) 的差距，知道 n 变大时性能差异",
      "了解标准 C++ 中的 std::vector / std::sort，并用「在线编译运行」试验"
    ],
    "pythonCompare": [
      {
        "concept": "列表排序",
        "python": "scores.sort(reverse=True)",
        "cpp": "手写冒泡排序；标准 C++ 用 std::sort(v.begin(), v.end(), greater<int>())",
        "note": "STL 的 sort 通常是 O(n log n)，比冒泡快得多。"
      },
      {
        "concept": "动态数组",
        "python": "scores = []\nscores.append(x)",
        "cpp": "std::vector<int> scores;\nscores.push_back(x);",
        "note": "JSCPP 离线不支持 vector，实验里用固定长度数组代替。"
      },
      {
        "concept": "求和",
        "python": "sum(scores) / len(scores)",
        "cpp": "循环累加 sum += scores[i]; 再 sum * 1.0 / n",
        "note": "C++ 标准库有 accumulate，但这里先手写理解过程。"
      },
      {
        "concept": "结构体",
        "python": "students = [{'name': '小明', 'score': 88}]",
        "cpp": "struct Student { string name; int score; };",
        "note": "把多个字段打包成一个类型；后面的 STL 示例会演示。"
      }
    ],
    "sections": [
      {
        "title": "1. 项目需求：成绩统计器",
        "blocks": [
          {
            "type": "p",
            "html": "老师录入 n 个学生的成绩，程序需要输出：从高到低排序后的成绩、平均分、最高分、最低分。这个项目不大，但覆盖了前面所有核心语法：<strong>变量、输入输出、循环、条件、函数、数组</strong>。"
          },
          {
            "type": "list",
            "items": [
              "<strong>输入</strong>：先读入人数 n，再读入 n 个整数成绩。",
              "<strong>处理</strong>：求和、求平均、排序。",
              "<strong>输出</strong>：排序结果、平均分、最高分、最低分。",
              "<strong>扩展</strong>：统计及格人数、找出中位数、按分数段统计人数。"
            ]
          }
        ]
      },
      {
        "title": "2. 拆解问题：先写函数，再写 main",
        "blocks": [
          {
            "type": "p",
            "html": "不要把所有代码都塞进 main。先想清楚有哪些独立的小任务，每个任务写成一个函数，main 只负责「串流程」。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "void sortDesc(int* a, int n);      // 排序\nint  sumOf(int* a, int n);         // 求和\nvoid printReport(int* a, int n);   // 输出报告\n\nint main() {\n    int scores[100];\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> scores[i];\n    sortDesc(scores, n);\n    printReport(scores, n);\n    return 0;\n}"
          }
        ]
      },
      {
        "title": "3. 冒泡排序：相邻比较，逐步冒泡",
        "blocks": [
          {
            "type": "p",
            "html": "这里按从大到小排序：相邻两个元素前小后大时交换。每轮结束后，未排序部分的最小值移到右端；下一轮不再比较已排好的末尾元素。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "void sortDesc(int* a, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] < a[j + 1]) {\n                int t = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = t;\n            }\n        }\n    }\n}"
          },
          {
            "type": "p",
            "html": "外层循环控制轮数（n-1 轮），内层循环控制每轮比较的次数。把 <code>&lt;</code> 改成 <code>&gt;</code> 就变成升序排序。"
          }
        ]
      },
      {
        "title": "4. 复杂度：为什么 O(n²) 会慢？",
        "blocks": [
          {
            "type": "p",
            "html": "冒泡排序大约要做 n²/2 次比较。n = 10 时几乎瞬间完成；n = 10000 时大约 5000 万次比较，可能明显变慢。这就是 <strong>O(n²)</strong> 的含义：数据量翻倍，工作量约变成 4 倍。"
          },
          {
            "type": "code",
            "lang": "text",
            "code": "n = 100        -> 约 5,000 次比较\nn = 1,000      -> 约 500,000 次比较\nn = 10,000     -> 约 50,000,000 次比较\nn = 100,000    -> 约 5,000,000,000 次比较（开始难以接受）"
          },
          {
            "type": "p",
            "html": "实际项目中，C++ 的 <code>std::sort</code> 使用更高效的算法，复杂度约 <strong>O(n log n)</strong>。理解冒泡排序是为了掌握「比较 + 交换」的思想，而不是在项目里手写它。"
          }
        ]
      },
      {
        "title": "5. 标准 C++：vector、struct 与 sort",
        "blocks": [
          {
            "type": "p",
            "html": "JSCPP 离线运行器只支持 C++ 子集，不支持 <code>vector</code>、<code>string</code>、<code>struct</code>。点击实验区的「在线编译运行」按钮，可以运行下面这段完整 C++17 代码。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <string>\nusing namespace std;\n\nstruct Student {\n    string name;\n    int score;\n};\n\nint main() {\n    vector<Student> cls = {{\"小明\", 88}, {\"小红\", 92}, {\"小刚\", 75}};\n    sort(cls.begin(), cls.end(), [](const Student& a, const Student& b) {\n        return a.score > b.score;\n    });\n    for (auto& s : cls) cout << s.name << \": \" << s.score << endl;\n    return 0;\n}"
          },
          {
            "type": "tip",
            "html": "项目练习：先用离线运行理解数组版，再点「加载完整版」载入 STL 示例，最后点「在线编译运行」。两个运行按钮都执行当前编辑器中的代码。"
          }
        ]
      },
      {
        "title": "6. 项目里程碑、验收与后续路线",
        "blocks": [
          {
            "type": "list",
            "items": [
              "M1 输入契约：人数 1..100，成绩 0..100；每次读取均检查流状态，非法或缺失输入立即退出，不读取未初始化元素。",
              "M2 统计：先在合法输入上算总分与平均分，再独立验证排序；不要把显示格式问题混进计算函数。",
              "M3 测试：1 人 0 分；1 人 100 分；全相同；已升序；已降序；含 59/60/79/80/89/90；100 人；人数 0/101；缺失成绩与 abc。",
              "M4 验收性质：输出非递增；排序前后总和与人数不变；最高/最低一致；所有分数段人数之和等于 n；及格人数等于前四段之和。",
              "M5 迁移：把数组替换成 vector，把冒泡替换成 std::sort，复用同一组测试对照结果。明确区分“功能相同”和“执行速度完全相同”。"
            ]
          },
          {
            "type": "p",
            "html": "六课是基础桥梁而不是完整 C++ 教程。建议后续顺序：容器与迭代器 → const 引用与值语义 → struct/class 和不变量 → RAII / unique_ptr → 标准算法与 lambda → 多文件、CMake 与自动化测试 → C++20/23 新特性。不要在掌握生命周期前跳进手写内存管理。"
          },
          {
            "type": "tip",
            "html": "建议节奏：第 1 天 00/01，第 2 天 02，第 3 天 03，第 4 天 04，第 5 天 05；每次按“10 分钟预测与复习 → 20 分钟例子 → 20 分钟独立题 → 10 分钟边界测试”推进。完成标准是可解释、可复测，不只是点过运行。"
          }
        ]
      },
      {
        "title": "完整 C++17：检查输入失败",
        "blocks": [
          {
            "type": "p",
            "html": "以下版本使用输入流状态检查，能拒绝非数字和缺失输入。内置 JSCPP 已支持 `!(cin >> x)` 流状态判断，可直接离线运行；也可点「在线编译运行」用真实 C++17 编译器验证。"
          },
          {
            "type": "code",
            "lang": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nvoid sortDesc(int* a, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] < a[j + 1]) {\n                int t = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = t;\n            }\n        }\n    }\n}\n\nint main() {\n    int n;\n    cout << \"学生人数: \";\n    if (!(cin >> n) || n < 1 || n > 100) {\n        cout << \"人数错误\" << endl;\n        return 1;\n    }\n    int scores[100];\n    int sum = 0;\n    for (int i = 0; i < n; i++) {\n        if (!(cin >> scores[i]) || scores[i] < 0 || scores[i] > 100) {\n            cout << \"成绩错误\" << endl;\n            return 1;\n        }\n        sum += scores[i];\n    }\n    sortDesc(scores, n);\n    cout << \"从高到低: \";\n    for (int i = 0; i < n; i++) cout << scores[i] << \" \";\n    cout << endl;\n    cout << \"平均分: \" << sum * 1.0 / n << endl;\n    cout << \"最高分: \" << scores[0] << \" 最低分: \" << scores[n - 1] << endl;\n    return 0;\n}"
          }
        ]
      }
    ],
    "lab": {
      "title": "实验 05：成绩统计器（项目）",
      "desc": "输入学生人数和成绩，输出从高到低的排序、平均分、最高分和最低分。先运行，再尝试增加「及格人数」统计。 离线版也支持 `!(cin >> x)` 输入检查，可直接运行；完整 C++17 示例仍可在线编译运行。",
      "starter": "#include <iostream>\nusing namespace std;\n\nvoid sortDesc(int* a, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] < a[j + 1]) {\n                int t = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = t;\n            }\n        }\n    }\n}\n\nint main() {\n    int n;\n    cout << \"学生人数: \";\n    cin >> n;\n    if (n < 1 || n > 100) {\n        cout << \"人数错误\" << endl;\n        return 1;\n    }\n    int scores[100];\n    int sum = 0;\n    for (int i = 0; i < n; i++) {\n        cin >> scores[i];\n    if (scores[i] < 0 || scores[i] > 100) {\n            cout << \"成绩错误\" << endl;\n            return 1;\n        }\n        sum += scores[i];\n    }\n    sortDesc(scores, n);\n    cout << \"从高到低: \";\n    for (int i = 0; i < n; i++) cout << scores[i] << \" \";\n    cout << endl;\n    cout << \"平均分: \" << sum * 1.0 / n << endl;\n    cout << \"最高分: \" << scores[0] << \" 最低分: \" << scores[n - 1] << endl;\n    return 0;\n}",
      "stdin": "5\n88 92 75 100 60\n",
      "expected": "学生人数: 从高到低: 100 92 88 75 60 \n平均分: 83\n最高分: 100 最低分: 60",
      "hints": [
        "外层循环 i 从 0 到 n-2；内层 j 从 0 到 n-2-i。",
        "if (a[j] < a[j+1]) 时交换，才能得到从高到低。",
        "平均分要用 sum * 1.0 / n，避免整数除法。",
        "统计及格人数：在输出循环里加 if (scores[i] >= 60) pass++;。"
      ],
      "solution": "#include <iostream>\nusing namespace std;\n\nvoid sortDesc(int* a, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] < a[j + 1]) {\n                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n            }\n        }\n    }\n}\n\nint main() {\n    int n;\n    cin >> n;\n    if (n < 1 || n > 100) {\n        cout << \"人数错误\" << endl;\n        return 1;\n    }\n    int scores[100];\n    int sum = 0;\n    for (int i = 0; i < n; i++) { cin >> scores[i];\n    if (scores[i] < 0 || scores[i] > 100) {\n            cout << \"成绩错误\" << endl;\n            return 1;\n        } sum += scores[i]; }\n    sortDesc(scores, n);\n    int pass = 0;\n    for (int i = 0; i < n; i++) if (scores[i] >= 60) pass++;\n    cout << \"从高到低: \";\n    for (int i = 0; i < n; i++) cout << scores[i] << \" \";\n    cout << endl;\n    cout << \"平均分: \" << sum * 1.0 / n << endl;\n    cout << \"最高分: \" << scores[0] << \" 最低分: \" << scores[n - 1] << endl;\n    cout << \"及格人数: \" << pass << endl;\n    return 0;\n}",
      "onlineCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <string>\nusing namespace std;\n\nstruct Student {\n    string name;\n    int score;\n};\n\nint main() {\n    vector<Student> cls = {{\"小明\", 88}, {\"小红\", 92}, {\"小刚\", 75}, {\"小美\", 100}};\n    sort(cls.begin(), cls.end(), [](const Student& a, const Student& b) {\n        return a.score > b.score;\n    });\n    for (auto& s : cls) cout << s.name << \": \" << s.score << endl;\n    return 0;\n}"
    },
    "exercise": {
      "title": "项目扩展：及格人数与分数段",
      "prompt": "在实验 05 的基础上增加：输出及格人数（>=60）和各分数段人数（90+、80-89、70-79、60-69、60 以下）。",
      "steps": [
        "声明 pass、a、b、c、d、e 六个计数器并初始化为 0。",
        "遍历排序后的 scores 数组。",
        "用 if / else if 把每个分数归入对应区间。",
        "输出六个统计结果。",
        "验证 1..100 人、0..100 分且输入完整；检查五段人数之和为 n，及格人数等于前四段之和。"
      ],
      "hint": "可以先判断 score >= 90，再 else if (score >= 80)，依次往下；最后 else 就是 60 以下。",
      "solution": "#include <iostream>\nusing namespace std;\n\nvoid sortDesc(int* a, int n) {\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - 1 - i; j++)\n            if (a[j] < a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n}\n\nint main() {\n    int n;\n    cin >> n;\n    if (n < 1 || n > 100) { cout << \"人数错误\" << endl; return 1; }\n    int s[100];\n    for (int i = 0; i < n; i++) {\n        cin >> s[i];\n    if (s[i] < 0 || s[i] > 100) { cout << \"成绩错误\" << endl; return 1; }\n    }\n    sortDesc(s, n);\n    int pass = 0, a = 0, b = 0, c = 0, d = 0, e = 0;\n    for (int i = 0; i < n; i++) {\n        if (s[i] >= 60) pass++;\n        if (s[i] >= 90) a++;\n        else if (s[i] >= 80) b++;\n        else if (s[i] >= 70) c++;\n        else if (s[i] >= 60) d++;\n        else e++;\n    }\n    cout << \"及格人数: \" << pass << endl;\n    cout << \"90+: \" << a << \" 80-89: \" << b << \" 70-79: \" << c << \" 60-69: \" << d << \" <60: \" << e << endl;\n    return 0;\n}"
    },
    "quiz": [
      {
        "q": "冒泡排序（从大到小）外层循环 i 从 0 到 n-2，内层循环 j 的合适范围是？",
        "options": [
          "0 到 n-1",
          "0 到 n-2-i",
          "0 到 i",
          "1 到 n"
        ],
        "answer": 1,
        "explain": "降序排序中，每轮把未排序部分的最小值移到末尾，所以内层只需比较到 n-2-i。",
        "topic": "冒泡排序"
      },
      {
        "q": "冒泡排序的时间复杂度通常记为？",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(n²)"
        ],
        "answer": 3,
        "explain": "两层嵌套循环，比较次数约 n²/2，时间复杂度是 O(n²)。",
        "topic": "复杂度"
      },
      {
        "q": "在标准 C++ 中，对 vector<int> v 从大到小排序，最常用的写法是？",
        "options": [
          "sort(v.begin(), v.end(), greater<int>())",
          "v.sort(reverse=True)",
          "sort(v, v + n)",
          "vector.sort(v)"
        ],
        "answer": 0,
        "explain": "std::sort 接受迭代器区间和可选比较器；greater<int>() 让元素按从大到小排列。",
        "topic": "STL 与算法"
      },
      {
        "q": "下面关于冒泡排序的说法，哪一个是正确的？",
        "options": [
          "最好情况也一定是 O(n²)，无法提前结束",
          "加入 swapped 标记后，已有序的数组可提前结束，最好情况 O(n)",
          "冒泡排序的时间复杂度是 O(n log n)",
          "冒泡排序需要 O(n) 额外空间"
        ],
        "answer": 1,
        "explain": "每轮记录是否发生交换，某一轮没有交换说明已经有序，可以提前结束；冒泡是原地排序，额外空间 O(1)。",
        "topic": "冒泡排序"
      },
      {
        "q": "统计分数段时，为什么 if / else if 的顺序要从高分段往低分段写？",
        "options": [
          "让代码更长",
          "条件从上到下依次匹配，从高到低才能正确归段",
          "顺序不影响结果",
          "因为编译器要求"
        ],
        "answer": 1,
        "explain": "else if 只会进入第一个成立的分支；如果先判断 >= 60，90 分的成绩就会被错分到及格段。",
        "topic": "条件覆盖"
      }
    ],
    "takeaway": "项目题先拆函数、定输入契约，再实现和验收；冒泡排序 O(n²) 适合入门，标准库排序才是日常首选。",
    "prereq": "第 04 课",
    "day": "第 5 天",
    "selfCheck": [
      { "q": "从大到小冒泡排序，内层循环 j 的范围是什么？", "a": "j < n - 1 - i；每轮把最小值换到末尾，后面已排好的元素不用再比较。" },
      { "q": "冒泡排序的时间复杂度是多少？", "a": "O(n²)；如果加 swapped 标记，数据已有序时可提前结束，最好情况 O(n)。" },
      { "q": "标准库对 vector 降序排序怎么写？", "a": "sort(v.begin(), v.end(), greater<int>()); 需要 <algorithm> 和 <functional>。" }
    ],
    "cheatsheet": [
      {
        "title": "从大到小冒泡排序",
        "code": "for (int i = 0; i < n - 1; ++i) {\n    for (int j = 0; j < n - 1 - i; ++j) {\n        if (a[j] < a[j + 1]) {\n            int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n        }\n    }\n}"
      },
      {
        "title": "复杂度速记",
        "code": "// O(1) 常数   O(log n) 二分   O(n) 一次遍历\n// O(n log n) 归并/快排平均   O(n^2) 冒泡/选择/插入"
      },
      {
        "title": "标准库排序（需 <algorithm>）",
        "code": "#include <algorithm>\n#include <functional>\nsort(v.begin(), v.end());                 // 升序\nsort(v.begin(), v.end(), greater<int>()); // 降序"
      },
      {
        "title": "分数段统计模板",
        "code": "int pass = 0, a = 0, b = 0, c = 0, d = 0, e = 0;\nfor (int i = 0; i < n; ++i) {\n    if (scores[i] >= 90) a++;\n    else if (scores[i] >= 80) b++;\n    else if (scores[i] >= 70) c++;\n    else if (scores[i] >= 60) d++;\n    else e++;\n    if (scores[i] >= 60) pass++;\n}"
      },
      {
        "title": "验收清单",
        "code": "// 输入：1 人 / 100 人；重复、有序、逆序；非法或缺失成绩\n// 性质：五段人数之和 == n；及格人数 == 前四段之和\n// 输出：总和不变，排序后从大到小"
      }
    ],
    "next": null
  }
];
