# 部署到 GitHub - 执行步骤

请按照以下步骤在 PowerShell 中执行（确保 Git 已安装并在 PATH 中）：

## 步骤 1: 初始化 Git 仓库

```powershell
cd d:\xm\myshow
git init
```

## 步骤 2: 配置 Git 用户信息（如果还未配置）

```powershell
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱"
```

## 步骤 3: 添加文件到 Git

```powershell
git add .
git status
```

## 步骤 4: 创建初始提交

```powershell
git commit -m "Initial commit: 虹桥低空经济展贸中心项目"
```

## 步骤 5: 在 GitHub 上创建仓库

1. 访问 https://github.com/new
2. 填写仓库名称（例如：`myshow`）
3. 选择 Public 或 Private
4. **不要**勾选 "Initialize this repository with a README"
5. 点击 "Create repository"

## 步骤 6: 添加远程仓库并推送

```powershell
# 替换 YOUR_USERNAME 和 YOUR_REPO 为您的实际值
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

**注意**: 如果提示输入密码，请使用 GitHub Personal Access Token（不是账户密码）
- 生成 Token: https://github.com/settings/tokens
- 选择 `repo` 权限
