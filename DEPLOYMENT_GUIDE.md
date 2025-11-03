# 🚀 完整部署指南

## 📋 目录
1. [准备工作](#准备工作)
2. [方法一：使用快速部署脚本](#方法一使用快速部署脚本)
3. [方法二：手动部署](#方法二手动部署)
4. [方法三：使用GitHub Desktop](#方法三使用github-desktop)
5. [启用GitHub Pages](#启用github-pages)
6. [持续更新](#持续更新)
7. [常见问题](#常见问题)

---

## 准备工作

### 1. 安装Git
- Windows: 下载 [Git for Windows](https://git-scm.com/download/win)
- Mac: `brew install git` 或从官网下载
- Linux: `sudo apt-get install git` (Ubuntu/Debian)

### 2. 创建GitHub账号
访问 [github.com](https://github.com) 注册账号

### 3. 配置Git
```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

---

## 方法一：使用快速部署脚本

### Windows用户

1. **双击运行** `quick-deploy.bat`

2. **首次部署**时会提示：
   - 先在GitHub创建新仓库（不要初始化README）
   - 复制仓库URL（例如：`https://github.com/username/tower-defense-game.git`）
   - 粘贴到脚本提示中

3. **后续更新**只需：
   - 双击 `quick-deploy.bat`
   - 输入更新说明
   - 自动推送

### Mac/Linux用户

1. **添加执行权限**：
```bash
chmod +x quick-deploy.sh
```

2. **运行脚本**：
```bash
./quick-deploy.sh
```

3. 按提示操作（同Windows）

---

## 方法二：手动部署

### 步骤1：创建GitHub仓库

1. 登录GitHub
2. 点击右上角 `+` → `New repository`
3. 填写信息：
   - Repository name: `tower-defense-game`
   - Description: `一个精美的HTML5塔防游戏`
   - Public（公开）
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 `Create repository`

### 步骤2：初始化本地仓库

在项目文件夹中打开终端/命令提示符：

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "🎮 初始版本：星际塔防游戏"

# 设置主分支名称
git branch -M main

# 添加远程仓库（替换为你的URL）
git remote add origin https://github.com/你的用户名/tower-defense-game.git

# 推送到GitHub
git push -u origin main
```

### 步骤3：启用GitHub Pages

1. 进入你的GitHub仓库页面
2. 点击 `Settings`（设置）
3. 在左侧菜单找到 `Pages`
4. 在 `Source` 下拉菜单选择 `main` 分支
5. 点击 `Save`
6. 等待1-2分钟，刷新页面
7. 你会看到：`Your site is published at https://你的用户名.github.io/tower-defense-game/`

---

## 方法三：使用GitHub Desktop

### 1. 安装GitHub Desktop
下载：[desktop.github.com](https://desktop.github.com)

### 2. 发布仓库
1. 打开GitHub Desktop
2. File → Add Local Repository
3. 选择项目文件夹
4. 点击 "Publish repository"
5. 填写名称和描述
6. 点击 "Publish repository"

### 3. 启用GitHub Pages
按照上面"启用GitHub Pages"的步骤操作

---

## 启用GitHub Pages

### 详细步骤（带截图说明）

1. **进入仓库设置**
   - 打开你的GitHub仓库
   - 点击顶部的 `Settings` 标签

2. **找到Pages设置**
   - 在左侧菜单向下滚动
   - 点击 `Pages`

3. **配置部署源**
   - Branch: 选择 `main`
   - Folder: 选择 `/ (root)`
   - 点击 `Save`

4. **等待部署**
   - 页面会显示 "Your site is ready to be published"
   - 等待1-5分钟
   - 刷新页面，会显示 "Your site is live at..."

5. **访问你的游戏**
   - 点击显示的URL
   - 或访问：`https://你的用户名.github.io/仓库名/`

---

## 持续更新

### 更新游戏内容

#### 使用脚本（推荐）
```bash
# Windows
quick-deploy.bat

# Mac/Linux
./quick-deploy.sh
```

#### 手动更新
```bash
# 1. 修改代码后，添加更改
git add .

# 2. 提交更改
git commit -m "✨ 添加新功能"

# 3. 推送到GitHub
git push

# GitHub Pages会自动更新（1-2分钟）
```

#### 使用GitHub Desktop
1. 修改代码
2. 在GitHub Desktop中查看更改
3. 填写提交信息
4. 点击 "Commit to main"
5. 点击 "Push origin"

### 版本管理

创建版本标签：
```bash
# 创建标签
git tag -a v1.1.0 -m "✨ 添加新塔类型"

# 推送标签
git push origin v1.1.0

# 查看所有版本
git tag
```

---

## 常见问题

### Q1: 推送时要求输入用户名密码？

**A:** GitHub已不支持密码认证，需要使用Personal Access Token：

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. 勾选 `repo` 权限
4. 复制生成的token
5. 推送时用token代替密码

或使用SSH：
```bash
# 生成SSH密钥
ssh-keygen -t ed25519 -C "your_email@example.com"

# 添加到GitHub
# 复制 ~/.ssh/id_ed25519.pub 内容
# GitHub → Settings → SSH and GPG keys → New SSH key

# 更改远程URL
git remote set-url origin git@github.com:username/tower-defense-game.git
```

### Q2: GitHub Pages显示404？

**A:** 检查：
1. 是否正确启用了GitHub Pages
2. 分支是否选择正确（main）
3. 等待5-10分钟让部署完成
4. 清除浏览器缓存

### Q3: 游戏更新后网站没变化？

**A:** 
1. 确认代码已推送：`git push`
2. 等待1-2分钟
3. 强制刷新浏览器：`Ctrl+F5` (Windows) 或 `Cmd+Shift+R` (Mac)
4. 清除浏览器缓存

### Q4: 如何使用自定义域名？

**A:**
1. 购买域名
2. 在项目根目录创建 `CNAME` 文件
3. 文件内容写入域名：`yourdomain.com`
4. 在域名提供商添加DNS记录：
   ```
   Type: A
   Host: @
   Value: 185.199.108.153
   ```
5. 等待DNS生效（最多24小时）

### Q5: 如何回滚到之前的版本？

**A:**
```bash
# 查看提交历史
git log --oneline

# 回滚到指定提交
git reset --hard <commit-id>

# 强制推送
git push -f origin main
```

### Q6: 如何删除仓库？

**A:**
1. GitHub仓库页面
2. Settings → 滚动到底部
3. Danger Zone → Delete this repository
4. 输入仓库名确认

---

## 📊 监控和分析

### 添加Google Analytics

在 `index.html` 的 `<head>` 中添加：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 查看访问统计

GitHub仓库 → Insights → Traffic

---

## 🎯 最佳实践

### 提交信息规范
```bash
✨ feat: 添加新功能
🐛 fix: 修复bug
🎨 style: 样式更新
⚡ perf: 性能优化
📝 docs: 文档更新
♻️ refactor: 代码重构
```

### 分支管理
```bash
# 创建开发分支
git checkout -b dev

# 开发完成后合并
git checkout main
git merge dev
git push
```

### 备份重要版本
```bash
# 创建发布版本
git tag -a v1.0.0 -m "🎮 首次发布"
git push origin v1.0.0
```

---

## 🆘 获取帮助

- 📖 [Git官方文档](https://git-scm.com/doc)
- 📖 [GitHub文档](https://docs.github.com)
- 💬 [GitHub社区](https://github.community)
- 🐛 [提交Issue](https://github.com/你的用户名/tower-defense-game/issues)

---

祝部署顺利！🎮✨

如有问题，欢迎在Issues中提问。
