# C++ Lesson 00：从 Python 到 C++

## 本课目标

1. 知道 C++ 是编译型语言：源码 → 编译 → 链接 → 可执行文件。
2. 能编译并运行第一个 C++ 程序。
3. 理解 `std::string`、`std::cin`、`std::cout`、`const`、`auto` 的基本用法。
4. 知道 C++ 是静态类型语言，和 Python 的动态类型不同。

## 本机环境

- 编译器：`C:\msys64\mingw64\bin\g++.exe`，版本 16.2.0
- 它目前不在系统 `PATH` 中，所以直接运行 `g++` 会提示找不到。
- `gdb` 和 `cmake` 暂未安装，后面用到时再补。
- g++ 对中文路径不友好：源码放在 `C:\教程`，但编译时复制到纯英文目录 `C:\cppbuild\lesson00`。

## 编译运行

在 `C:\教程` 下执行：

```powershell
pwsh -NoProfile -ExecutionPolicy Bypass -File .\build.ps1 -Run
```

只编译不运行：

```powershell
pwsh -NoProfile -ExecutionPolicy Bypass -File .\build.ps1
```

手动编译：

```powershell
$env:Path = "C:\msys64\mingw64\bin;" + $env:Path
Copy-Item C:\教程\lesson00\main.cpp C:\cppbuild\lesson00\main.cpp -Force
Set-Location C:\cppbuild\lesson00
g++ -std=c++17 -Wall -Wextra -Wpedantic -g main.cpp -o main.exe
.\main.exe
```

如果直接双击生成的 `main.exe` 报“找不到 DLL”，把 `C:\msys64\mingw64\bin` 加进系统 `PATH` 即可。

## 代码逐行看

```cpp
#include <iostream>
#include <string>

int main() {
    std::cout << "=== C++ Lesson 00 ===\n";

    std::string name;
    std::cout << "你的名字: ";
    std::getline(std::cin, name);

    int age = 0;
    std::cout << "你的年龄: ";
    std::cin >> age;

    const int nextAge = age + 1;
    std::string greeting = std::string("你好, ") + name + "!";

    std::cout << greeting << '\n';
    std::cout << "明年你 " << nextAge << " 岁。\n";

    return 0;
}
```

- `#include <iostream>`：引入输入输出流。
- `#include <string>`：引入 `std::string`。
- `int main()`：程序入口，返回 `int`。
- `std::cout << ...`：往标准输出写内容，类似 Python 的 `print`。
- `std::getline(std::cin, name)`：读一整行，能包含空格。
- `std::cin >> age`：按类型读一个整数。
- `const int nextAge`：不可修改的整数。
- `std::string greeting = ...`：显式写出类型，初学阶段比 `auto` 更清楚。

## Python 对照

| Python | C++ |
|---|---|
| `print(x)` | `std::cout << x << '\n';` |
| `s = input()` | `std::getline(std::cin, s);` |
| `n = int(input())` | `int n; std::cin >> n;` |
| 变量可以随时换类型 | 变量类型编译期确定 |
| 没有真正的 `const` 局部变量 | `const` 表示只读 |
| 列表 `list` | `std::vector`，后面学 |
| 字典 `dict` | `std::map` / `std::unordered_map`，后面学 |

## 常见坑

1. **忘记 `std::`**：`cout` 不是全局名字，初学阶段统一写 `std::cout`。
2. **把 `=` 当成比较**：赋值是 `=`，比较是 `==`。
3. **`cin >>` 遇到空格就停**：要读整行用 `std::getline`。
4. **`getline` 和 `cin >>` 混用**：如果先用 `cin >>` 读数字，再用 `getline`，要处理残留换行符；本课顺序是先 `getline` 再 `cin >>`，所以没这个问题。
5. **整数除法**：`7 / 2` 结果是 `3`，不是 `3.5`。
6. **中文路径/中文输入乱码**：编译用 `build.ps1`；终端乱码时先执行 `chcp 65001`，早期练习可先用英文名测试。

## 练习

1. 把程序改成：输入姓名、年龄，输出“`姓名`，明年你 `age+1` 岁，十年后你 `age+10` 岁”。
2. 输入两个整数 `a`、`b`，输出它们的和、差、积、商、余数；观察 `7 / 2` 和 `7 % 2`。
3. 输入一个带空格的英文句子（如 `hello cpp world`），分别用 `std::cin >>` 和 `std::getline` 读取，比较结果。
4. 预测输出再编译验证：
   ```cpp
   int a = 7;
   int b = 2;
   std::cout << a / b << ' ' << a % b << '\n';
   ```
5. 把 `const int nextAge` 改成 `int nextAge`，然后尝试写 `nextAge = 0;`，观察编译器报错；再改回 `const`。

## 下一课预告

Lesson 01：控制流、函数、值传递与引用传递，做一个猜数字小游戏。
