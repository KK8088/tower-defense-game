// 游戏配置
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

// 游戏状态
const game = {
    money: 500,
    lives: 20,
    wave: 0,
    isWaveActive: false,
    selectedTowerType: null,
    selectedTower: null,
    particles: [],
    score: 0,
    previewX: null,
    previewY: null,
    combo: 0,
    comboTimer: 0,
    floatingTexts: [],
    achievements: [],
    powerups: [],
    shakeAmount: 0
};

// 路径点
const path = [
    { x: 0, y: 100 },
    { x: 200, y: 100 },
    { x: 200, y: 300 },
    { x: 400, y: 300 },
    { x: 400, y: 150 },
    { x: 600, y: 150 },
    { x: 600, y: 450 },
    { x: 800, y: 450 }
];

// 塔类型配置
const towerTypes = {
    basic: {
        cost: 100,
        damage: 20,
        range: 100,
        fireRate: 1000,
        color: '#3498db',
        projectileColor: '#e74c3c',
        icon: '🔫'
    },
    laser: {
        cost: 200,
        damage: 15,
        range: 120,
        fireRate: 500,
        color: '#9b59b6',
        projectileColor: '#f39c12',
        icon: '⚡'
    },
    missile: {
        cost: 300,
        damage: 50,
        range: 150,
        fireRate: 2000,
        color: '#e74c3c',
        projectileColor: '#c0392b',
        splash: 50,
        icon: '🚀'
    },
    freeze: {
        cost: 250,
        damage: 5,
        range: 110,
        fireRate: 1500,
        color: '#3498db',
        projectileColor: '#ecf0f1',
        slow: 0.5,
        slowDuration: 3000,
        icon: '❄️'
    }
};

// 敌人类型
const enemyTypes = {
    basic: { health: 100, speed: 1, reward: 20, color: '#e74c3c', size: 15, emoji: '👾' },
    fast: { health: 60, speed: 2, reward: 30, color: '#f39c12', size: 12, emoji: '⚡' },
    tank: { health: 300, speed: 0.5, reward: 50, color: '#2c3e50', size: 20, emoji: '🛡️' },
    boss: { health: 1000, speed: 0.7, reward: 200, color: '#8e44ad', size: 30, emoji: '👹' }
};

// 成就系统
const achievements = [
    { id: 'first_blood', name: '首杀', desc: '消灭第一个敌人', icon: '🎯', unlocked: false },
    { id: 'wave_5', name: '坚守者', desc: '到达第5波', icon: '🛡️', unlocked: false },
    { id: 'wave_10', name: '守护者', desc: '到达第10波', icon: '⭐', unlocked: false },
    { id: 'rich', name: '富豪', desc: '拥有1000金币', icon: '💰', unlocked: false },
    { id: 'tower_master', name: '塔防大师', desc: '建造10座塔', icon: '🏰', unlocked: false },
    { id: 'combo_10', name: '连击高手', desc: '达成10连击', icon: '🔥', unlocked: false },
    { id: 'max_level', name: '满级强化', desc: '将塔升到5级', icon: '⬆️', unlocked: false }
];

// 数组
const towers = [];
const enemies = [];
const projectiles = [];

// 塔类
class Tower {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.config = { ...towerTypes[type] };
        this.lastFire = 0;
        this.target = null;
        this.level = 1;
        this.kills = 0;
    }

    draw() {
        // 绘制射程圈（选中时）
        if (game.selectedTower === this) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.config.range, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.fill();
        }

        const angle = this.target ? Math.atan2(this.target.y - this.y, this.target.x - this.x) : 0;

        // 根据类型绘制不同的塔
        switch(this.type) {
            case 'basic':
                this.drawBasicTower(angle);
                break;
            case 'laser':
                this.drawLaserTower(angle);
                break;
            case 'missile':
                this.drawMissileTower(angle);
                break;
            case 'freeze':
                this.drawFreezeTower(angle);
                break;
        }

        // 绘制等级标识
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.strokeText('Lv' + this.level, this.x, this.y - 30);
        ctx.fillText('Lv' + this.level, this.x, this.y - 30);
    }

    drawBasicTower(angle) {
        // 底座
        ctx.fillStyle = '#34495e';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 22, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = this.config.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // 炮管
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(angle);
        
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(5, -6, 20, 12);
        ctx.fillStyle = '#34495e';
        ctx.fillRect(0, -8, 10, 16);
        
        // 炮口
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath();
        ctx.arc(25, 0, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }

    drawLaserTower(angle) {
        // 底座 - 六边形
        ctx.fillStyle = '#34495e';
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i;
            const x = this.x + Math.cos(a) * 22;
            const y = this.y + Math.sin(a) * 22;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        
        ctx.fillStyle = this.config.color;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i;
            const x = this.x + Math.cos(a) * 18;
            const y = this.y + Math.sin(a) * 18;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        
        // 激光发射器
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(angle);
        
        // 能量核心
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        
        // 激光管
        ctx.fillStyle = '#f39c12';
        ctx.fillRect(8, -4, 18, 8);
        
        // 发光效果
        if (this.target) {
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#f39c12';
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(26, 0, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        
        ctx.restore();
    }

    drawMissileTower(angle) {
        // 底座 - 方形
        ctx.fillStyle = '#34495e';
        ctx.fillRect(this.x - 22, this.y - 22, 44, 44);
        
        ctx.fillStyle = this.config.color;
        ctx.fillRect(this.x - 18, this.y - 18, 36, 36);
        
        // 导弹发射架
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(angle);
        
        // 发射架底部
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(-5, -10, 15, 20);
        
        // 导弹
        ctx.fillStyle = '#c0392b';
        ctx.beginPath();
        ctx.moveTo(10, -6);
        ctx.lineTo(25, -6);
        ctx.lineTo(28, 0);
        ctx.lineTo(25, 6);
        ctx.lineTo(10, 6);
        ctx.closePath();
        ctx.fill();
        
        // 导弹头
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.moveTo(25, -6);
        ctx.lineTo(32, 0);
        ctx.lineTo(25, 6);
        ctx.closePath();
        ctx.fill();
        
        // 导弹尾翼
        ctx.fillStyle = '#95a5a6';
        ctx.fillRect(10, -8, 3, 4);
        ctx.fillRect(10, 4, 3, 4);
        
        ctx.restore();
    }

    drawFreezeTower(angle) {
        // 底座 - 雪花形状
        ctx.fillStyle = '#34495e';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 22, 0, Math.PI * 2);
        ctx.fill();
        
        // 冰晶效果
        ctx.fillStyle = this.config.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // 雪花装饰
        ctx.strokeStyle = '#ecf0f1';
        ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + Math.cos(a) * 15, this.y + Math.sin(a) * 15);
            ctx.stroke();
        }
        
        // 冰冻发射器
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(angle);
        
        // 冰晶管
        ctx.fillStyle = '#5dade2';
        ctx.fillRect(5, -7, 18, 14);
        
        // 冰晶核心
        ctx.fillStyle = '#85c1e9';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // 冰雾效果
        if (this.target) {
            ctx.fillStyle = 'rgba(236, 240, 241, 0.5)';
            ctx.beginPath();
            ctx.arc(23, 0, 8, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }

    update(currentTime) {
        // 寻找目标
        if (!this.target || this.target.health <= 0 || this.getDistance(this.target) > this.config.range) {
            this.target = this.findTarget();
        }

        // 射击
        if (this.target && currentTime - this.lastFire > this.config.fireRate) {
            this.fire();
            this.lastFire = currentTime;
        }
    }

    findTarget() {
        let closest = null;
        let maxProgress = -1;

        for (const enemy of enemies) {
            if (this.getDistance(enemy) <= this.config.range && enemy.pathProgress > maxProgress) {
                closest = enemy;
                maxProgress = enemy.pathProgress;
            }
        }

        return closest;
    }

    fire() {
        projectiles.push(new Projectile(this.x, this.y, this.target, this));
        createParticles(this.x, this.y, this.config.projectileColor, 5);
    }

    getDistance(enemy) {
        return Math.hypot(enemy.x - this.x, enemy.y - this.y);
    }

    upgrade() {
        const cost = Math.floor(this.config.cost * 0.6 * this.level);
        if (game.money >= cost) {
            game.money -= cost;
            this.level++;
            this.config.damage *= 1.5;
            this.config.range *= 1.1;
            this.config.fireRate *= 0.9;
            
            // 升级特效
            createExplosion(this.x, this.y, 30);
            createFloatingText(this.x, this.y - 40, '⬆️ UPGRADE!', '#ffd700', 24);
            game.shakeAmount = 5;
            
            checkAchievements();
            updateUI();
            return true;
        }
        return false;
    }

    getSellValue() {
        return Math.floor(this.config.cost * 0.7 * this.level);
    }
}

// 敌人类
class Enemy {
    constructor(type, wave) {
        this.type = type;
        const config = enemyTypes[type];
        this.maxHealth = config.health * (1 + wave * 0.2);
        this.health = this.maxHealth;
        this.speed = config.speed;
        this.reward = config.reward;
        this.color = config.color;
        this.size = config.size;
        this.pathIndex = 0;
        this.pathProgress = 0;
        this.x = path[0].x;
        this.y = path[0].y;
        this.slowFactor = 1;
        this.slowUntil = 0;
    }

    draw() {
        // 绘制敌人阴影
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(this.x, this.y + this.size + 5, this.size * 0.8, this.size * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();

        // 减速效果光环
        if (this.slowFactor < 1) {
            ctx.strokeStyle = 'rgba(52, 152, 219, 0.6)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size + 8, 0, Math.PI * 2);
            ctx.stroke();
            
            ctx.fillStyle = 'rgba(52, 152, 219, 0.2)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size + 5, 0, Math.PI * 2);
            ctx.fill();
        }

        // 绘制敌人身体
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // 外圈高光
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 绘制表情符号
        ctx.font = `${this.size * 1.2}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(enemyTypes[this.type].emoji, this.x, this.y);

        // Boss特效
        if (this.type === 'boss') {
            const time = Date.now() / 200;
            ctx.strokeStyle = `rgba(142, 68, 173, ${0.5 + Math.sin(time) * 0.3})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size + 5 + Math.sin(time) * 3, 0, Math.PI * 2);
            ctx.stroke();
        }

        // 绘制血条背景
        const barWidth = this.size * 2.5;
        const barHeight = 6;
        const healthPercent = this.health / this.maxHealth;
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(this.x - barWidth / 2 - 1, this.y - this.size - 12, barWidth + 2, barHeight + 2);
        
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(this.x - barWidth / 2, this.y - this.size - 11, barWidth, barHeight);
        
        // 血条渐变色
        const gradient = ctx.createLinearGradient(this.x - barWidth / 2, 0, this.x + barWidth / 2, 0);
        if (healthPercent > 0.5) {
            gradient.addColorStop(0, '#2ecc71');
            gradient.addColorStop(1, '#27ae60');
        } else if (healthPercent > 0.25) {
            gradient.addColorStop(0, '#f39c12');
            gradient.addColorStop(1, '#e67e22');
        } else {
            gradient.addColorStop(0, '#e74c3c');
            gradient.addColorStop(1, '#c0392b');
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(this.x - barWidth / 2, this.y - this.size - 11, barWidth * healthPercent, barHeight);
    }

    update(currentTime) {
        // 更新减速状态
        if (currentTime > this.slowUntil) {
            this.slowFactor = 1;
        }

        // 移动
        if (this.pathIndex < path.length - 1) {
            const target = path[this.pathIndex + 1];
            const dx = target.x - this.x;
            const dy = target.y - this.y;
            const distance = Math.hypot(dx, dy);
            
            if (distance < this.speed * this.slowFactor) {
                this.pathIndex++;
                this.pathProgress++;
            } else {
                this.x += (dx / distance) * this.speed * this.slowFactor;
                this.y += (dy / distance) * this.speed * this.slowFactor;
            }
        } else {
            // 到达终点
            game.lives--;
            this.health = 0;
            updateUI();
            
            if (game.lives <= 0) {
                gameOver();
            }
        }
    }

    takeDamage(damage, tower) {
        this.health -= damage;
        
        // 显示伤害数字
        createFloatingText(this.x, this.y, `-${Math.floor(damage)}`, '#fff', 20);
        
        if (this.health <= 0) {
            // 连击系统
            game.combo++;
            game.comboTimer = Date.now() + 2000;
            
            let bonusMoney = this.reward;
            if (game.combo >= 5) {
                bonusMoney = Math.floor(this.reward * (1 + game.combo * 0.1));
                createFloatingText(this.x, this.y - 20, `${game.combo}x COMBO! +${bonusMoney}💰`, '#ffd700', 24);
            } else {
                createFloatingText(this.x, this.y - 20, `+${bonusMoney}💰`, '#2ecc71', 20);
            }
            
            game.money += bonusMoney;
            game.score += bonusMoney;
            if (tower) tower.kills++;
            
            // 更强的爆炸效果
            createParticles(this.x, this.y, this.color, 30);
            createExplosion(this.x, this.y, this.size);
            
            // 屏幕震动
            if (this.type === 'boss') {
                game.shakeAmount = 15;
            } else if (this.type === 'tank') {
                game.shakeAmount = 8;
            } else {
                game.shakeAmount = 3;
            }
            
            // 检查成就
            checkAchievements();
            updateUI();
        }
    }

    applySlow(factor, duration, currentTime) {
        this.slowFactor = factor;
        this.slowUntil = currentTime + duration;
    }
}

// 子弹类
class Projectile {
    constructor(x, y, target, tower) {
        this.x = x;
        this.y = y;
        this.target = target;
        this.tower = tower;
        this.speed = 5;
        this.color = tower.config.projectileColor;
        this.damage = tower.config.damage;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // 发光效果
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    update(currentTime) {
        if (!this.target || this.target.health <= 0) {
            return false;
        }

        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;
        const distance = Math.hypot(dx, dy);

        if (distance < this.speed) {
            // 命中
            this.target.takeDamage(this.damage, this.tower);
            
            // 特殊效果
            if (this.tower.config.splash) {
                // 范围伤害
                for (const enemy of enemies) {
                    if (enemy !== this.target && enemy.health > 0) {
                        const dist = Math.hypot(enemy.x - this.target.x, enemy.y - this.target.y);
                        if (dist < this.tower.config.splash) {
                            enemy.takeDamage(this.damage * 0.5, this.tower);
                        }
                    }
                }
                createParticles(this.target.x, this.target.y, this.color, 30);
            }
            
            if (this.tower.config.slow) {
                this.target.applySlow(this.tower.config.slow, this.tower.config.slowDuration, currentTime);
            }
            
            return false;
        }

        this.x += (dx / distance) * this.speed;
        this.y += (dy / distance) * this.speed;
        return true;
    }
}

// 粒子效果
function createParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        game.particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            life: 1,
            color,
            size: Math.random() * 4 + 2
        });
    }
}

// 爆炸效果
function createExplosion(x, y, size) {
    const rings = 3;
    for (let r = 0; r < rings; r++) {
        const particles = 12;
        for (let i = 0; i < particles; i++) {
            const angle = (Math.PI * 2 * i) / particles;
            const speed = (r + 1) * 2;
            game.particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1 - r * 0.2,
                color: ['#ff6b6b', '#feca57', '#ff9ff3'][r],
                size: size / 3
            });
        }
    }
}

// 浮动文字
function createFloatingText(x, y, text, color, size) {
    game.floatingTexts.push({
        x, y,
        text,
        color,
        size,
        life: 1,
        vy: -2
    });
}

function updateFloatingTexts() {
    for (let i = game.floatingTexts.length - 1; i >= 0; i--) {
        const t = game.floatingTexts[i];
        t.y += t.vy;
        t.life -= 0.015;
        
        if (t.life <= 0) {
            game.floatingTexts.splice(i, 1);
        } else {
            ctx.globalAlpha = t.life;
            ctx.font = `bold ${t.size}px Arial`;
            ctx.textAlign = 'center';
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 4;
            ctx.strokeText(t.text, t.x, t.y);
            ctx.fillStyle = t.color;
            ctx.fillText(t.text, t.x, t.y);
        }
    }
    ctx.globalAlpha = 1;
}

// 成就检查
function checkAchievements() {
    achievements.forEach(ach => {
        if (ach.unlocked) return;
        
        let unlock = false;
        switch(ach.id) {
            case 'first_blood':
                unlock = game.score > 0;
                break;
            case 'wave_5':
                unlock = game.wave >= 5;
                break;
            case 'wave_10':
                unlock = game.wave >= 10;
                break;
            case 'rich':
                unlock = game.money >= 1000;
                break;
            case 'tower_master':
                unlock = towers.length >= 10;
                break;
            case 'combo_10':
                unlock = game.combo >= 10;
                break;
            case 'max_level':
                unlock = towers.some(t => t.level >= 5);
                break;
        }
        
        if (unlock) {
            ach.unlocked = true;
            showAchievement(ach);
        }
    });
}

// 显示成就
function showAchievement(ach) {
    const achDiv = document.createElement('div');
    achDiv.className = 'achievement-popup';
    achDiv.innerHTML = `
        <div class="achievement-icon">${ach.icon}</div>
        <div class="achievement-info">
            <div class="achievement-title">成就解锁！</div>
            <div class="achievement-name">${ach.name}</div>
            <div class="achievement-desc">${ach.desc}</div>
        </div>
    `;
    document.body.appendChild(achDiv);
    
    setTimeout(() => achDiv.classList.add('show'), 100);
    setTimeout(() => {
        achDiv.classList.remove('show');
        setTimeout(() => achDiv.remove(), 500);
    }, 3000);
}

function updateParticles() {
    for (let i = game.particles.length - 1; i >= 0; i--) {
        const p = game.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.vy += 0.1; // 重力
        p.life -= 0.02;
        
        if (p.life <= 0) {
            game.particles.splice(i, 1);
        } else {
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size || 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }
    ctx.globalAlpha = 1;
}

// 绘制路径
function drawPath() {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 40;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.beginPath();
    ctx.moveTo(path[0].x, path[0].y);
    for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
    }
    ctx.stroke();
    
    // 绘制路径点
    for (const point of path) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.beginPath();
        ctx.arc(point.x, point.y, 8, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 生成波次
function spawnWave() {
    game.wave++;
    game.isWaveActive = true;
    
    // 波次开始特效
    createFloatingText(canvas.width / 2, canvas.height / 2, `🌊 第 ${game.wave} 波来袭！`, '#e74c3c', 36);
    game.shakeAmount = 10;
    
    updateUI();
    checkAchievements();
    
    const waveSize = 5 + game.wave * 2;
    let spawnCount = 0;
    
    const spawnInterval = setInterval(() => {
        if (spawnCount >= waveSize) {
            clearInterval(spawnInterval);
            return;
        }
        
        let type = 'basic';
        const rand = Math.random();
        
        if (game.wave >= 10 && rand < 0.15) {
            type = 'boss';
        } else if (game.wave >= 5 && rand < 0.35) {
            type = 'tank';
        } else if (rand < 0.45) {
            type = 'fast';
        }
        
        enemies.push(new Enemy(type, game.wave));
        spawnCount++;
    }, 800);
}

// 更新UI
function updateUI() {
    document.getElementById('money').textContent = game.money;
    document.getElementById('lives').textContent = game.lives;
    document.getElementById('wave').textContent = game.wave;
    document.getElementById('enemies').textContent = enemies.length;
    
    // 更新塔卡片状态
    document.querySelectorAll('.tower-card').forEach(card => {
        const type = card.dataset.type;
        const cost = towerTypes[type].cost;
        if (game.money < cost) {
            card.classList.add('disabled');
        } else {
            card.classList.remove('disabled');
        }
    });
    
    // 更新升级和出售按钮
    if (game.selectedTower) {
        const upgradeCost = Math.floor(game.selectedTower.config.cost * 0.6 * game.selectedTower.level);
        const sellValue = game.selectedTower.getSellValue();
        
        document.getElementById('upgradeCost').textContent = upgradeCost;
        document.getElementById('sellValue').textContent = sellValue;
        document.getElementById('upgradeBtn').style.display = 'block';
        document.getElementById('sellBtn').style.display = 'block';
        
        // 显示塔信息
        document.getElementById('towerInfo').style.display = 'block';
        document.getElementById('infoLevel').textContent = game.selectedTower.level;
        document.getElementById('infoKills').textContent = game.selectedTower.kills;
        document.getElementById('infoDamage').textContent = Math.floor(game.selectedTower.config.damage);
        document.getElementById('infoRange').textContent = Math.floor(game.selectedTower.config.range);
    } else {
        document.getElementById('upgradeBtn').style.display = 'none';
        document.getElementById('sellBtn').style.display = 'none';
        document.getElementById('towerInfo').style.display = 'none';
    }
}

// 游戏结束
function gameOver() {
    game.isWaveActive = false;
    
    // 计算最高连击
    let maxCombo = 0;
    const comboKey = 'maxCombo';
    if (localStorage.getItem(comboKey)) {
        maxCombo = Math.max(parseInt(localStorage.getItem(comboKey)), game.combo);
    } else {
        maxCombo = game.combo;
    }
    localStorage.setItem(comboKey, maxCombo);
    
    document.getElementById('gameOverTitle').textContent = game.wave >= 10 ? '🎉 表现出色！' : '游戏结束';
    document.getElementById('finalWave').textContent = game.wave;
    document.getElementById('finalScore').textContent = game.score;
    document.getElementById('finalTowers').textContent = towers.length;
    document.getElementById('finalCombo').textContent = maxCombo;
    document.getElementById('gameOver').style.display = 'flex';
}

// 游戏循环
function gameLoop(currentTime) {
    // 屏幕震动效果
    if (game.shakeAmount > 0) {
        ctx.save();
        ctx.translate(
            (Math.random() - 0.5) * game.shakeAmount,
            (Math.random() - 0.5) * game.shakeAmount
        );
        game.shakeAmount *= 0.9;
        if (game.shakeAmount < 0.1) game.shakeAmount = 0;
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 更新连击计时器
    if (Date.now() > game.comboTimer) {
        game.combo = 0;
    }
    
    drawPath();
    
    // 绘制连击显示
    if (game.combo >= 3) {
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 6;
        ctx.strokeText(`${game.combo}x COMBO!`, canvas.width / 2, 80);
        
        const gradient = ctx.createLinearGradient(0, 60, 0, 100);
        gradient.addColorStop(0, '#ffd700');
        gradient.addColorStop(1, '#ff6b6b');
        ctx.fillStyle = gradient;
        ctx.fillText(`${game.combo}x COMBO!`, canvas.width / 2, 80);
    }
    
    // 绘制放置预览
    if (game.previewX && game.previewY && game.selectedTowerType) {
        const config = towerTypes[game.selectedTowerType];
        
        // 检查是否可以放置
        let canPlace = true;
        let onPath = false;
        
        for (let i = 0; i < path.length - 1; i++) {
            const p1 = path[i];
            const p2 = path[i + 1];
            const dist = distanceToSegment(game.previewX, game.previewY, p1.x, p1.y, p2.x, p2.y);
            if (dist < 50) {
                onPath = true;
                canPlace = false;
                break;
            }
        }
        
        for (const tower of towers) {
            if (Math.hypot(tower.x - game.previewX, tower.y - game.previewY) < 50) {
                canPlace = false;
                break;
            }
        }
        
        // 绘制射程预览
        ctx.beginPath();
        ctx.arc(game.previewX, game.previewY, config.range, 0, Math.PI * 2);
        ctx.strokeStyle = canPlace ? 'rgba(46, 204, 113, 0.5)' : 'rgba(231, 76, 60, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = canPlace ? 'rgba(46, 204, 113, 0.1)' : 'rgba(231, 76, 60, 0.1)';
        ctx.fill();
        
        // 绘制塔预览
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = config.color;
        ctx.beginPath();
        ctx.arc(game.previewX, game.previewY, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = canPlace ? '#2ecc71' : '#e74c3c';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.globalAlpha = 1;
    }
    
    // 更新和绘制敌人
    for (let i = enemies.length - 1; i >= 0; i--) {
        enemies[i].update(currentTime);
        enemies[i].draw();
        
        if (enemies[i].health <= 0) {
            enemies.splice(i, 1);
        }
    }
    
    // 检查波次是否结束
    if (game.isWaveActive && enemies.length === 0) {
        game.isWaveActive = false;
        const bonus = 50 + game.wave * 10;
        game.money += bonus;
        createFloatingText(canvas.width / 2, canvas.height / 2, `🎉 波次完成! +${bonus}💰`, '#2ecc71', 32);
        checkAchievements();
        updateUI();
    }
    
    // 更新和绘制塔
    for (const tower of towers) {
        tower.update(currentTime);
        tower.draw();
    }
    
    // 更新和绘制子弹
    for (let i = projectiles.length - 1; i >= 0; i--) {
        if (!projectiles[i].update(currentTime)) {
            projectiles.splice(i, 1);
        } else {
            projectiles[i].draw();
        }
    }
    
    // 更新粒子
    updateParticles();
    
    // 更新浮动文字
    updateFloatingTexts();
    
    if (game.shakeAmount > 0) {
        ctx.restore();
    }
    
    requestAnimationFrame(gameLoop);
}

// 事件监听
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    // 检查是否点击了塔
    let clickedTower = null;
    for (const tower of towers) {
        if (Math.hypot(tower.x - x, tower.y - y) < 25) {
            clickedTower = tower;
            break;
        }
    }
    
    if (clickedTower) {
        game.selectedTower = clickedTower;
        game.selectedTowerType = null;
        document.querySelectorAll('.tower-card').forEach(c => c.classList.remove('selected'));
        updateUI();
    } else if (game.selectedTowerType) {
        // 放置新塔
        const config = towerTypes[game.selectedTowerType];
        
        // 检查是否在路径上
        let onPath = false;
        for (let i = 0; i < path.length - 1; i++) {
            const p1 = path[i];
            const p2 = path[i + 1];
            const dist = distanceToSegment(x, y, p1.x, p1.y, p2.x, p2.y);
            if (dist < 50) {
                onPath = true;
                break;
            }
        }
        
        // 检查是否与其他塔重叠
        let tooClose = false;
        for (const tower of towers) {
            if (Math.hypot(tower.x - x, tower.y - y) < 50) {
                tooClose = true;
                break;
            }
        }
        
        if (!onPath && !tooClose && game.money >= config.cost) {
            towers.push(new Tower(x, y, game.selectedTowerType));
            game.money -= config.cost;
            updateUI();
        }
    } else {
        game.selectedTower = null;
        updateUI();
    }
});

// 鼠标移动预览
canvas.addEventListener('mousemove', (e) => {
    if (game.selectedTowerType) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        game.previewX = (e.clientX - rect.left) * scaleX;
        game.previewY = (e.clientY - rect.top) * scaleY;
    } else {
        game.previewX = null;
        game.previewY = null;
    }
});

// 计算点到线段的距离
function distanceToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
    const nearestX = x1 + t * dx;
    const nearestY = y1 + t * dy;
    return Math.hypot(px - nearestX, py - nearestY);
}

// 塔选择
document.querySelectorAll('.tower-card').forEach(card => {
    card.addEventListener('click', () => {
        const type = card.dataset.type;
        if (game.money >= towerTypes[type].cost) {
            game.selectedTowerType = type;
            game.selectedTower = null;
            document.querySelectorAll('.tower-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            updateUI();
        }
    });
});

// 开始波次
document.getElementById('startWave').addEventListener('click', () => {
    if (!game.isWaveActive) {
        spawnWave();
    }
});

// 升级塔
document.getElementById('upgradeBtn').addEventListener('click', () => {
    if (game.selectedTower) {
        game.selectedTower.upgrade();
    }
});

// 出售塔
document.getElementById('sellBtn').addEventListener('click', () => {
    if (game.selectedTower) {
        game.money += game.selectedTower.getSellValue();
        towers.splice(towers.indexOf(game.selectedTower), 1);
        game.selectedTower = null;
        updateUI();
    }
});

// 重新开始
document.getElementById('restartBtn').addEventListener('click', () => {
    location.reload();
});

// 初始化
updateUI();
gameLoop(0);
