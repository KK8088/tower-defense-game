@echo off
chcp 65001 >nul
echo ========================================
echo 🚀 星际塔防游戏 - 快速部署脚本
echo ========================================
echo.

REM 检查是否已初始化Git
if not exist .git (
    echo 📦 初始化Git仓库...
    git init
    git branch -M main
    echo ✅ Git仓库初始化完成
    echo.
)

REM 添加所有文件
echo 📝 添加文件到Git...
git add .

REM 提示输入提交信息
set /p commit_msg="💬 请输入提交信息 (直接回车使用默认): "
if "%commit_msg%"=="" set commit_msg=🎮 更新游戏

REM 提交
echo 📤 提交更改...
git commit -m "%commit_msg%"

REM 检查是否已添加远程仓库
git remote -v | findstr origin >nul
if errorlevel 1 (
    echo.
    echo ⚠️  未检测到远程仓库
    echo 请先在GitHub创建仓库，然后输入仓库URL
    set /p repo_url="🔗 GitHub仓库URL (例如: https://github.com/username/tower-defense-game.git): "
    git remote add origin !repo_url!
    echo ✅ 远程仓库已添加
)

REM 推送到GitHub
echo 🚀 推送到GitHub...
git push -u origin main

echo.
echo ========================================
echo ✅ 部署完成！
echo 📍 请访问GitHub仓库设置启用GitHub Pages
echo 🌐 你的游戏将在几分钟后上线
echo ========================================
pause
