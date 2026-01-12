# 部署到 GitHub 指南

本指南将帮助您将代码部署到 GitHub。

## 前置要求

### 1. 安装 Git

如果您的系统上还没有安装 Git，请按照以下步骤安装：

**Windows:**
1. 访问 https://git-scm.com/download/win
2. 下载并运行安装程序
3. 按照安装向导完成安装（推荐使用默认选项）
4. 安装完成后，重新打开 PowerShell 或命令提示符

**验证安装:**
```powershell
git --version
```

### 2. 创建 GitHub 账户和仓库

1. 访问 https://github.com
2. 如果您还没有账户，请先注册
3. 登录后，点击右上角的 "+" 按钮，选择 "New repository"
4. 填写仓库信息：
   - Repository name: `myshow` (或您喜欢的名称)
   - Description: `虹桥低空经济展贸中心项目`
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"
5. 点击 "Create repository"

## 部署步骤

### 步骤 1: 初始化 Git 仓库（如果尚未初始化）

```powershell
# 进入项目目录
cd d:\xm\myshow

# 初始化 Git 仓库
git init
```

### 步骤 2: 配置 Git 用户信息（首次使用需要）

```powershell
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱"
```

### 步骤 3: 添加文件到 Git

```powershell
# 查看 .gitignore 文件（已存在，会排除不需要的文件）
git add .

# 查看将要提交的文件
git status
```

### 步骤 4: 创建初始提交

```powershell
git commit -m "Initial commit: 虹桥低空经济展贸中心项目"
```

### 步骤 5: 添加 GitHub 远程仓库

在 GitHub 上创建仓库后，复制仓库的 URL（例如：`https://github.com/用户名/仓库名.git`），然后执行：

```powershell
# 添加远程仓库（将 YOUR_USERNAME 和 YOUR_REPO 替换为您的实际值）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 验证远程仓库
git remote -v
```

### 步骤 6: 推送代码到 GitHub

```powershell
# 推送代码到 GitHub（首次推送）
git branch -M main
git push -u origin main
```

如果提示输入用户名和密码：
- 用户名：您的 GitHub 用户名
- 密码：需要使用 Personal Access Token（不是账户密码）

**获取 Personal Access Token:**
1. 登录 GitHub
2. 点击右上角头像 -> Settings
3. 左侧菜单选择 "Developer settings"
4. 选择 "Personal access tokens" -> "Tokens (classic)"
5. 点击 "Generate new token" -> "Generate new token (classic)"
6. 填写说明，选择过期时间，勾选 `repo` 权限
7. 点击 "Generate token"
8. **复制生成的 token**（只显示一次，请妥善保存）

### 步骤 7: 验证部署

访问您的 GitHub 仓库页面，应该能看到所有代码文件。

## 后续更新代码

当您修改代码后，使用以下命令更新 GitHub：

```powershell
# 查看更改
git status

# 添加更改的文件
git add .

# 提交更改
git commit -m "描述您的更改"

# 推送到 GitHub
git push
```

## 注意事项

1. `.gitignore` 文件已配置，会自动排除：
   - `node_modules/` 目录
   - `__pycache__/` 目录
   - `.env` 文件（包含敏感信息）
   - `dist/` 构建目录
   - 其他临时文件

2. **不要**将以下文件提交到 GitHub：
   - 包含密码或 API 密钥的 `.env` 文件
   - 个人敏感信息
   - 大型二进制文件

3. 如果推送时遇到错误，请检查：
   - Git 是否已正确安装
   - 远程仓库 URL 是否正确
   - 是否有权限访问仓库
   - 网络连接是否正常

## 故障排查

### 问题：git 命令未找到
**解决方案：** 安装 Git 后，重新打开 PowerShell 或重启计算机

### 问题：推送被拒绝（rejected）
**解决方案：** 
```powershell
# 如果远程仓库已有内容，先拉取
git pull origin main --allow-unrelated-histories

# 然后再推送
git push -u origin main
```

### 问题：需要输入密码但无法使用账户密码
**解决方案：** 使用 Personal Access Token 替代密码
