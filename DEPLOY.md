# 🚀 部署到 GitHub Pages 指南

## 方法1：使用 GitHub CLI（推荐）

如果已安装 GitHub CLI (`gh`)：

```bash
# 1. 登录 GitHub（如果还未登录）
gh auth login

# 2. 创建远程仓库并推送
gh repo create 3d-match-game --public --source=. --remote=origin --push

# 3. 在 GitHub 仓库设置中启用 GitHub Pages
# 访问：https://github.com/wyonliu/3d-match-game/settings/pages
# 选择 Source: GitHub Actions
```

## 方法2：手动操作

### 步骤1：在 GitHub 上创建仓库

1. 访问 https://github.com/new
2. 仓库名称：`3d-match-game`
3. 选择 Public（公开）
4. **不要**初始化 README、.gitignore 或 license
5. 点击 "Create repository"

### 步骤2：推送代码到 GitHub

```bash
# 在项目目录下执行：
git remote add origin https://github.com/wyonliu/3d-match-game.git
git branch -M main
git push -u origin main
```

### 步骤3：启用 GitHub Pages

1. 访问你的仓库：https://github.com/wyonliu/3d-match-game
2. 点击 "Settings"（设置）
3. 左侧菜单点击 "Pages"
4. 在 "Build and deployment" 部分：
   - Source: 选择 **"GitHub Actions"**
5. 点击保存

### 步骤4：等待部署完成

1. 访问 "Actions" 标签：https://github.com/wyonliu/3d-match-game/actions
2. 等待工作流完成（约1-2分钟）
3. 部署成功后，游戏将可在以下地址访问：
   **https://wyonliu.github.io/3d-match-game/**

## 🎮 访问游戏

部署成功后，游戏将在以下地址可用：
- **正式地址**: https://wyonliu.github.io/3d-match-game/
- **开发地址**: http://localhost:3000/3d-match-game/ (本地运行 `npm run dev`)

## 🔄 更新游戏

之后如果要更新游戏，只需：

```bash
# 1. 修改代码后提交
git add .
git commit -m "Update game features"

# 2. 推送到 GitHub
git push

# 3. GitHub Actions 会自动重新构建和部署
```

## 📝 注意事项

- 首次部署可能需要等待几分钟
- 确保仓库设置中的 GitHub Pages 已启用
- 如果遇到问题，检查 Actions 标签中的构建日志
- Vite 配置中的 `base: '/3d-match-game/'` 必须与仓库名一致

## 🎯 性能优化建议

游戏已经过优化，包括：
- ✅ 像素比限制为最大2x（避免4K屏幕性能问题）
- ✅ 使用 esbuild 快速构建
- ✅ 代码压缩和优化
- ✅ 60fps 流畅运行

## 🆘 问题排查

### 页面404错误
- 检查 `vite.config.js` 中的 `base` 配置是否正确
- 确认 GitHub Pages 设置使用的是 "GitHub Actions"

### 构建失败
- 检查 Actions 标签中的错误日志
- 确保 `package.json` 中的依赖版本正确

### 游戏无法加载
- 打开浏览器控制台查看错误信息
- 检查 Three.js 等依赖是否正确加载

## 🎉 完成！

恭喜！你的3D消消乐游戏已经成功部署到 GitHub Pages！

现在你可以：
- 🎮 分享游戏链接给朋友
- 📱 在手机上打开链接游玩
- 🔧 继续开发新功能
- ⭐ 给仓库加个星标

---

Made with ❤️ by Claude & wyonliu
