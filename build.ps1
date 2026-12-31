param(
    [string]$Lesson = "lesson00",
    [string]$Source = "main.cpp",
    [switch]$Run
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $root "$Lesson\$Source"
$buildRoot = "C:\cppbuild"
$buildDir = Join-Path $buildRoot $Lesson
$buildSrc = Join-Path $buildDir $Source
$exe = Join-Path $buildDir "main.exe"

if (-not (Test-Path -LiteralPath $src)) {
    throw "找不到源文件: $src"
}

New-Item -ItemType Directory -Force -Path $buildDir | Out-Null
Copy-Item -LiteralPath $src -Destination $buildSrc -Force

# MinGW 的 g++ 不在系统 PATH 里，这里临时补上；
# 同时把源码复制到纯英文路径，避免 g++ 处理中文路径时链接失败。
$env:Path = "C:\msys64\mingw64\bin;" + $env:Path

Push-Location $buildDir
try {
    & g++ -std=c++17 -Wall -Wextra -Wpedantic -g $Source -o main.exe
    if ($LASTEXITCODE -ne 0) {
        throw "编译失败，退出码 $LASTEXITCODE"
    }

    Write-Host "编译成功: $exe"
    if ($Run) {
        & $exe
    }
}
finally {
    Pop-Location
}
