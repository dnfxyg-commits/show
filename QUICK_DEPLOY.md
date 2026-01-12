# 快速部署到 GitHub

请在新的 PowerShell 窗口中执行以下命令（确保 Git 已安装并在 PATH 中）：

## 1. 进入项目目录
```powershell
cd d:\xm\myshow
```

## 2. 检查 Git 状态
```powershell
git status
```

## 3. 添加所有文件
```powershell
git add .
```

## 4. 查看待提交的文件
```powershell
git status
```

## 5. 创建提交
```powershell
git commit -m "Initial commit: 虹桥低空经济展贸中心项目"
```

## 6. 在 GitHub 上创建仓库

1. 访问 https://github.com/new
2. 填写仓库名称（例如：`myshow`）
3. 选择 Public 或 Private
4. **不要**勾选 "Initialize this repository with a README"
5. 点击 "Create repository"

## 7. 添加远程仓库（替换 YOUR_USERNAME 和 YOUR_REPO）
```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

## 8. 重命名分支为 main（如果需要）
```powershell
git branch -M main
```

## 9. 推送到 GitHub
```powershell
git push -u origin main
```

**重要提示：**
- 如果提示输入用户名，输入您的 GitHub 用户名
- 如果提示输入密码，请使用 **GitHub Personal Access Token**（不是账户密码）
- 生成 Token：https://github.com/settings/tokens
- 创建 Token 时选择 `repo` 权限
- Token 生成后请妥善保存（只显示一次）

## 验证部署

访问您的 GitHub 仓库页面，应该能看到所有代码文件。
