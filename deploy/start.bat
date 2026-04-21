@echo off
chcp 65001 >nul
REM ============================================================
REM AI代码纪元 - Windows 本地部署启动脚本
REM ============================================================

echo.
echo ╔══════════════════════════════════════╗
echo ║   AI代码纪元 - 本地部署启动工具       ║
echo ╚══════════════════════════════════════╝
echo.

REM 默认端口
set PORT=8080
set DIST_DIR=%~dp0..\dist

REM 解析参数
:parse_args
if "%~1"=="" goto :done_parsing
if "%~1"=="-p" (
    set PORT=%~2
    shift
    shift
    goto :parse_args
)
if "%~1"=="--port" (
    set PORT=%~2
    shift
    shift
    goto :parse_args
)
if "%~1"=="-b" (
    set DO_BUILD=1
    shift
    goto :parse_args
)
if "%~1"=="--build" (
    set DO_BUILD=1
    shift
    goto :parse_args
)
if "%~1"=="-h" goto :show_help
if "%~1"=="--help" goto :show_help
goto :parse_args
:done_parsing

REM 构建（如果需要）
if defined DO_BUILD (
    echo [1/3] 正在构建项目...
    cd "%~dp0.."
    call npm run build
    if errorlevel 1 (
        echo [错误] 构建失败
        exit /b 1
    )
    echo [✓] 构建完成！
    echo.
)

REM 检查 dist 目录
if not exist "%DIST_DIR%\index.html" (
    echo [错误] 未找到 dist/index.html
    echo [提示] 请先运行: npm run build
    echo        或使用 -b 参数自动构建
    exit /b 1
)

REM 检查 Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未找到 Node.js，请先安装: https://nodejs.org
    exit /b 1
)

REM 安装 serve（如果没有）
npx serve --version >nul 2>&1
if errorlevel 1 (
    echo [2/3] 正在安装 serve...
    call npm install -g serve
)

echo [3/3] 启动服务...
echo.
echo ╔══════════════════════════════════════╗
echo ║        网站已启动                    ║
echo ╚══════════════════════════════════════╝
echo.
echo   本地访问: http://localhost:%PORT%
echo   按 Ctrl+C 停止服务
echo.

REM 启动服务
npx serve -s "%DIST_DIR%" -l %PORT%

exit /b

:show_help
echo 用法: start.bat [选项]
echo.
echo 选项:
echo   -p, --port ^<端口^>    指定服务端口 (默认: 8080)
echo   -b, --build          先执行 npm run build 再部署
echo   -h, --help           显示帮助信息
echo.
echo 示例:
echo   start.bat                  启动服务，端口 8080
echo   start.bat -p 3000          启动服务，端口 3000
echo   start.bat -b -p 80         重新构建，端口 80
echo.
exit /b
