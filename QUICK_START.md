# 🚀 快速开始指南

## 1️⃣ 本地运行（立即体验）

```bash
cd 3d-match-game
npm install
npm run dev
```

然后打开浏览器访问：http://localhost:3000/3d-match-game/

## 2️⃣ 部署到GitHub（一键部署）

### 选项A: 使用自动化脚本（推荐）

```bash
./deploy.sh
```

### 选项B: 手动部署

```bash
# 1. 在 GitHub 上创建仓库 (https://github.com/new)
#    仓库名: 3d-match-game
#    类型: Public

# 2. 推送代码
git remote add origin https://github.com/wyonliu/3d-match-game.git
git push -u origin main

# 3. 启用 GitHub Pages
#    访问: https://github.com/wyonliu/3d-match-game/settings/pages
#    Source: 选择 "GitHub Actions"

# 4. 等待1-2分钟后访问
#    https://wyonliu.github.io/3d-match-game/
```

## 3️⃣ 验证部署

访问以下链接查看部署状态：
- 🎮 游戏地址: https://wyonliu.github.io/3d-match-game/
- 📦 仓库地址: https://github.com/wyonliu/3d-match-game
- 🔄 Actions状态: https://github.com/wyonliu/3d-match-game/actions

## 🎮 游戏控制

- **点击**: 选择并消除3个以上相邻同色方块
- **拖拽**: 旋转3D视角
- **滚轮**: 缩放视角

## 🎯 游戏目标

- 消除方块获得分数
- 触发连锁反应获得Combo加成
- 尽可能获得高分！

## 📝 常见问题

**Q: 部署后显示404？**
A: 等待1-2分钟让GitHub Actions完成部署

**Q: 游戏加载慢？**
A: 首次访问需要下载~560KB资源，后续会有缓存

**Q: 游戏卡顿？**
A: 建议使用现代浏览器（Chrome/Firefox/Safari最新版）

## 🆘 获取帮助

- 查看详细文档: [DEPLOY.md](DEPLOY.md)
- 功能说明: [FEATURES.md](FEATURES.md)
- 问题反馈: GitHub Issues

---

Made with ❤️ by Claude & wyonliu
