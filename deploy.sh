#!/bin/bash

echo "🎮 3D Match Blast - 部署脚本"
echo "================================"
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误：请在项目根目录运行此脚本"
    exit 1
fi

# 检查 git 状态
if [ ! -d ".git" ]; then
    echo "❌ 错误：未初始化 git 仓库"
    exit 1
fi

echo "📦 步骤 1/4: 安装依赖..."
npm install

echo ""
echo "🏗️  步骤 2/4: 构建项目..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ 构建失败！"
    exit 1
fi

echo ""
echo "✅ 构建成功！"
echo ""
echo "📤 步骤 3/4: 检查 Git 远程仓库..."

# 检查是否已配置远程仓库
if ! git remote | grep -q "origin"; then
    echo "⚠️  未配置远程仓库"
    echo ""
    read -p "是否要添加远程仓库？(y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "请输入 GitHub 用户名 (默认: wyonliu): " username
        username=${username:-wyonliu}

        read -p "请输入仓库名称 (默认: 3d-match-game): " repo
        repo=${repo:-3d-match-game}

        git remote add origin "https://github.com/$username/$repo.git"
        echo "✅ 远程仓库已添加：https://github.com/$username/$repo.git"
    else
        echo "❌ 已取消"
        exit 1
    fi
fi

echo ""
echo "📤 步骤 4/4: 推送到 GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 部署成功！"
    echo ""
    echo "📋 接下来的步骤："
    echo "1. 访问 GitHub 仓库设置页面"
    echo "2. 进入 Settings > Pages"
    echo "3. 在 'Build and deployment' 中选择 'GitHub Actions'"
    echo "4. 等待 1-2 分钟后访问你的游戏！"
    echo ""

    # 尝试获取远程仓库 URL
    remote_url=$(git remote get-url origin)
    if [[ $remote_url == *"github.com"* ]]; then
        # 提取用户名和仓库名
        if [[ $remote_url =~ github\.com[:/]([^/]+)/([^/.]+) ]]; then
            username="${BASH_REMATCH[1]}"
            repo="${BASH_REMATCH[2]}"
            echo "🔗 游戏地址（部署完成后）："
            echo "   https://$username.github.io/$repo/"
            echo ""
            echo "🔗 仓库地址："
            echo "   https://github.com/$username/$repo"
            echo ""
            echo "🔗 Actions 状态："
            echo "   https://github.com/$username/$repo/actions"
        fi
    fi
else
    echo ""
    echo "❌ 推送失败！"
    echo "可能的原因："
    echo "1. 远程仓库不存在（请先在 GitHub 上创建）"
    echo "2. 没有推送权限（请检查 SSH 密钥或 Personal Access Token）"
    echo "3. 网络连接问题"
    echo ""
    echo "💡 解决方案："
    echo "- 方法1: 在 GitHub 上手动创建仓库 '3d-match-game'"
    echo "- 方法2: 使用 GitHub CLI: gh repo create 3d-match-game --public --source=. --push"
    echo ""
    echo "详细部署指南请查看: DEPLOY.md"
    exit 1
fi
