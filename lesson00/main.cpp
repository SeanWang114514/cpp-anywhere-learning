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
