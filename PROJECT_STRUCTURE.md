# 📁 项目结构说明

```
tower-defense-game/
│
├── 📄 index.html              # 游戏主页面
├── 🎨 style.css               # 样式文件
├── 🎮 game.js                 # 游戏核心逻辑
│
├── 📚 文档
│   ├── README.md              # 项目说明
│   ├── DEPLOYMENT_GUIDE.md    # 详细部署指南
│   ├── CONTRIBUTING.md        # 贡献指南
│   ├── deploy.md              # 快速部署说明
│   └── PROJECT_STRUCTURE.md   # 本文件
│
├── 🔧 配置文件
│   ├── .gitignore             # Git忽略文件
│   ├── LICENSE                # MIT许可证
│   └── version.json           # 版本信息
│
├── 🚀 部署脚本
│   ├── quick-deploy.bat       # Windows快速部署
│   └── quick-deploy.sh        # Mac/Linux快速部署
│
└── 🤖 GitHub Actions
    └── .github/
        └── workflows/
            └── deploy.yml     # 自动部署配置
```

## 📄 核心文件说明

### index.html
- 游戏的HTML结构
- 包含游戏界面、统计面板、塔菜单
- 响应式布局

### style.css
- 所有样式定义
- 渐变色、动画效果
- 响应式设计
- 成就弹窗样式

### game.js
游戏核心逻辑，包含：

#### 类定义
- `Tower` - 防御塔类
- `Enemy` - 敌人类
- `Projectile` - 子弹类

#### 游戏系统
- 游戏状态管理
- 路径系统
- 波次生成
- 连击系统
- 成就系统

#### 视觉效果
- 粒子系统
- 爆炸效果
- 浮动文字
- 屏幕震动

#### 事件处理
- 鼠标点击
- 鼠标移动
- 塔选择和放置
- 升级和出售

## 🎮 游戏架构

### 数据流
```
用户输入 → 事件处理 → 游戏状态更新 → 渲染循环 → Canvas绘制
```

### 游戏循环
```javascript
gameLoop(currentTime) {
  1. 清除画布
  2. 绘制路径
  3. 更新敌人
  4. 更新塔
  5. 更新子弹
  6. 更新粒子
  7. 绘制UI元素
  8. 请求下一帧
}
```

### 碰撞检测
- 子弹与敌人：距离检测
- 塔的射程：圆形范围检测
- 路径检测：点到线段距离

## 🔧 配置说明

### 塔类型配置 (towerTypes)
```javascript
{
  cost: 建造成本,
  damage: 伤害值,
  range: 射程,
  fireRate: 射速(毫秒),
  color: 颜色,
  projectileColor: 子弹颜色,
  // 特殊属性
  splash: 范围伤害半径,
  slow: 减速比例,
  slowDuration: 减速持续时间
}
```

### 敌人类型配置 (enemyTypes)
```javascript
{
  health: 生命值,
  speed: 移动速度,
  reward: 击杀奖励,
  color: 颜色,
  size: 大小,
  emoji: 表情符号
}
```

### 成就配置 (achievements)
```javascript
{
  id: 唯一标识,
  name: 成就名称,
  desc: 描述,
  icon: 图标,
  unlocked: 是否解锁
}
```

## 🎨 样式系统

### CSS变量（可自定义）
```css
/* 主题色 */
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--success-color: #2ecc71;
--danger-color: #e74c3c;
--warning-color: #f39c12;

/* 动画时长 */
--transition-fast: 0.3s;
--transition-normal: 0.5s;
```

### 响应式断点
- 桌面: > 768px
- 移动: ≤ 768px

## 🔄 更新流程

### 添加新塔类型
1. 在 `towerTypes` 添加配置
2. 在 `Tower` 类添加 `draw[Type]Tower()` 方法
3. 在 `index.html` 添加塔卡片
4. 更新 `README.md` 功能列表

### 添加新敌人类型
1. 在 `enemyTypes` 添加配置
2. 在 `spawnWave()` 添加生成逻辑
3. 可选：添加特殊行为到 `Enemy` 类

### 添加新成就
1. 在 `achievements` 数组添加配置
2. 在 `checkAchievements()` 添加解锁条件

## 📊 性能优化

### 已实现
- Canvas硬件加速
- 对象池（粒子系统）
- 事件委托
- 请求动画帧

### 可优化
- 离屏Canvas渲染
- Web Workers处理计算
- 精灵图合并
- 资源懒加载

## 🐛 调试技巧

### 开启调试模式
在 `game.js` 顶部添加：
```javascript
const DEBUG = true;

// 在游戏循环中
if (DEBUG) {
  // 绘制调试信息
  ctx.fillStyle = 'white';
  ctx.font = '12px Arial';
  ctx.fillText(`FPS: ${fps}`, 10, 20);
  ctx.fillText(`Enemies: ${enemies.length}`, 10, 40);
  ctx.fillText(`Towers: ${towers.length}`, 10, 60);
}
```

### 常用调试命令
```javascript
// 控制台输入
game.money = 9999;        // 修改金币
game.lives = 999;         // 修改生命
game.wave = 10;           // 跳到指定波次
towers[0].level = 5;      // 升级塔
```

## 📦 扩展建议

### 短期（1-2周）
- [ ] 添加音效
- [ ] 更多塔类型
- [ ] 关卡选择
- [ ] 暂停功能

### 中期（1个月）
- [ ] 天赋系统
- [ ] 排行榜
- [ ] 多语言支持
- [ ] 移动端优化

### 长期（3个月+）
- [ ] 多人对战
- [ ] 关卡编辑器
- [ ] 皮肤系统
- [ ] 剧情模式

## 🤝 贡献代码

参考 `CONTRIBUTING.md` 了解如何贡献代码。

## 📞 联系方式

- 提交Issue: [GitHub Issues](https://github.com/你的用户名/tower-defense-game/issues)
- 讨论: [GitHub Discussions](https://github.com/你的用户名/tower-defense-game/discussions)

---

最后更新: 2024-10-31
