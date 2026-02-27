# 🎮 3D Match Blast - 超爽消消乐

一个使用 Three.js 开发的3D消消乐游戏，拥有超爽的视觉特效和流畅的游戏体验。

## ✨ 特性

- 🎨 **霓虹赛博朋克风格** - 炫酷的视觉效果
- 💥 **粒子爆炸系统** - 消除时的华丽特效
- 🌟 **连锁反应** - Combo连击获得更高分数
- 🎭 **3D立体空间** - 8x8x6的立方体网格
- 🎯 **流畅交互** - 拖拽旋转，点击消除
- 🔊 **动态音效** - 根据Combo变化的音效反馈
- ⚡ **高性能优化** - 60fps流畅运行

## 🎯 游戏玩法

1. 点击相邻的3个或以上同色方块进行消除
2. 连续消除触发Combo，获得分数加成
3. 方块消除后自动下落，可能触发连锁反应
4. 鼠标拖拽旋转视角，滚轮缩放

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 🛠️ 技术栈

- **Three.js** - 3D渲染引擎
- **GSAP** - 高性能动画库
- **Vite** - 现代化构建工具
- **Web Audio API** - 音效管理

## 📦 项目结构

```
3d-match-game/
├── src/
│   ├── main.js           # 入口文件
│   ├── game/
│   │   ├── Game.js       # 游戏主逻辑
│   │   ├── Grid.js       # 网格管理
│   │   └── Block.js      # 方块对象
│   ├── effects/
│   │   ├── Particles.js  # 粒子系统
│   │   └── CameraShake.js # 相机震动
│   └── audio/
│       └── AudioManager.js # 音效管理
├── index.html
├── package.json
└── vite.config.js
```

## 🎮 控制说明

- **鼠标左键** - 选择并消除方块
- **鼠标拖拽** - 旋转3D视角
- **鼠标滚轮** - 缩放视角

## 📝 开发计划

- [ ] 添加更多特殊方块类型
- [ ] 实现关卡系统
- [ ] 添加排行榜功能
- [ ] 支持移动端触摸操作
- [ ] 添加更多视觉特效

## 📄 许可证

MIT License

## 👨‍💻 作者

Made with ❤️ by Claude & wyonliu
