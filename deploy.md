# 🚀 部署指南

## 方法一：GitHub Pages（推荐）

### 步骤 1: 创建GitHub仓库

```bash
# 在本地项目目录中初始化Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "🎮 初始版本：星际塔防游戏"

# 在GitHub上创建新仓库后，添加远程仓库
git remote add origin https://github.com/你的用户名/tower-defense-game.git

# 推送到GitHub
git branch -M main
git push -u origin main
```

### 步骤 2: 启用GitHub Pages

1. 进入你的GitHub仓库
2. 点击 **Settings** (设置)
3. 在左侧菜单找到 **Pages**
4. 在 **Source** 下选择 `main` 分支
5. 点击 **Save** (保存)
6. 等待几分钟，你的网站将在 `https://你的用户名.github.io/tower-defense-game/` 上线

### 步骤 3: 更新游戏

```bash
# 修改代码后
git add .
git commit -m "✨ 添加新功能"
git push

# GitHub Pages 会自动更新（可能需要几分钟）
```

## 方法二：Vercel（更快的部署）

1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账号登录
3. 点击 "New Project"
4. 导入你的GitHub仓库
5. 点击 "Deploy"
6. 完成！你会得到一个 `.vercel.app` 域名

## 方法三：Netlify

1. 访问 [netlify.com](https://netlify.com)
2. 拖拽项目文件夹到网站
3. 或连接GitHub仓库自动部署
4. 完成！

## 方法四：本地服务器

### 使用Python
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### 使用Node.js
```bash
# 安装http-server
npm install -g http-server

# 运行
http-server -p 8000
```

### 使用PHP
```bash
php -S localhost:8000
```

然后在浏览器打开 `http://localhost:8000`

## 🔄 持续更新流程

### 1. 创建开发分支
```bash
git checkout -b dev
```

### 2. 开发新功能
```bash
# 修改代码...
git add .
git commit -m "✨ 添加新塔类型"
```

### 3. 测试
在本地测试确保功能正常

### 4. 合并到主分支
```bash
git checkout main
git merge dev
git push
```

### 5. 自动部署
GitHub Pages 会自动部署更新

## 📋 版本管理建议

使用语义化版本号：`v主版本.次版本.修订号`

```bash
# 创建版本标签
git tag -a v1.0.0 -m "🎮 首次发布"
git push origin v1.0.0

# 查看所有版本
git tag
```

## 🎯 提交信息规范

使用表情符号让提交历史更清晰：

- ✨ `:sparkles:` 新功能
- 🐛 `:bug:` Bug修复
- 🎨 `:art:` 改进UI/样式
- ⚡ `:zap:` 性能优化
- 📝 `:memo:` 文档更新
- 🔧 `:wrench:` 配置修改
- ♻️ `:recycle:` 代码重构
- 🚀 `:rocket:` 部署相关

示例：
```bash
git commit -m "✨ 添加毒素塔类型"
git commit -m "🐛 修复导弹塔范围伤害计算错误"
git commit -m "🎨 优化敌人动画效果"
```

## 🌐 自定义域名（可选）

### GitHub Pages
1. 购买域名
2. 在仓库根目录创建 `CNAME` 文件
3. 文件内容写入你的域名：`yourdomain.com`
4. 在域名提供商处添加DNS记录：
   - Type: `A`
   - Host: `@`
   - Value: GitHub Pages IP地址
5. 等待DNS生效（可能需要24小时）

## 🔒 HTTPS

GitHub Pages 自动提供 HTTPS，无需额外配置。

## 📊 监控和分析

可以添加 Google Analytics 来追踪访问数据：

在 `index.html` 的 `<head>` 中添加：
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=你的ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '你的ID');
</script>
```

祝部署顺利！🎮
