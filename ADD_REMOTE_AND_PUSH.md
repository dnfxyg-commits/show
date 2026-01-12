# 添加远程仓库并推送代码

本文档说明如何在 GitHub 上创建仓库后，添加远程仓库并推送代码。

## 步骤 1: 获取 GitHub 仓库 URL

在 GitHub 上创建仓库后，您可以在仓库页面看到仓库 URL。通常有两种格式：

### HTTPS 格式（推荐）：
```
https://github.com/用户名/仓库名.git
```

### SSH 格式：
```
git@github.com:用户名/仓库名.git
```

**建议使用 HTTPS 格式**，因为它更容易设置。

## 步骤 2: 添加远程仓库

在 PowerShell 中执行以下命令（替换 `YOUR_USERNAME` 和 `YOUR_REPO` 为您的实际值）：

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### 替换示例：

假设您的信息：
- GitHub 用户名：`zhangsan`
- 仓库名：`myshow`

**替换后：**
```powershell
git remote add origin https://github.com/zhangsan/myshow.git
```

### 验证远程仓库是否添加成功：

```powershell
git remote -v
```

您应该看到类似以下的输出：
```
origin  https://github.com/zhangsan/myshow.git (fetch)
origin  https://github.com/zhangsan/myshow.git (push)
```

## 步骤 3: 重命名分支为 main（如果需要）

如果您的分支不是 `main`，请执行：

```powershell
git branch -M main
```

**注意：** 如果您的分支已经是 `main`，这个命令不会报错，可以安全执行。

## 步骤 4: 推送到 GitHub

```powershell
git push -u origin main
```

### 关于认证：

执行 `git push` 时，可能会提示输入用户名和密码：

1. **用户名**：输入您的 GitHub 用户名
2. **密码**：**不要输入账户密码**，需要使用 **GitHub Personal Access Token**

### 如何获取 Personal Access Token：

1. 登录 GitHub
2. 点击右上角头像 → **Settings**
3. 左侧菜单选择 **Developer settings**
4. 选择 **Personal access tokens** → **Tokens (classic)**
5. 点击 **Generate new token** → **Generate new token (classic)**
6. 填写信息：
   - **Note（备注）**：例如 "My Computer" 或 "myshow project"
   - **Expiration（过期时间）**：选择合适的时间（如 90 天或 No expiration）
   - **Select scopes（选择权限）**：**必须勾选 `repo`**（这会自动勾选所有 repo 相关权限）
7. 点击 **Generate token**
8. **重要：立即复制生成的 Token**（只显示一次，请妥善保存）

### 使用 Token：

当提示输入密码时，将 Token 粘贴进去（而不是您的 GitHub 账户密码）。

## 完整命令流程示例

假设您的信息：
- GitHub 用户名：`zhangsan`
- 仓库名：`myshow`

```powershell
# 1. 添加远程仓库
git remote add origin https://github.com/zhangsan/myshow.git

# 2. 验证远程仓库
git remote -v

# 3. 重命名分支为 main（如果需要）
git branch -M main

# 4. 推送到 GitHub
git push -u origin main
```

## 常见问题

### 问题 1: 错误 "remote origin already exists"

**原因：** 远程仓库已经添加过

**解决方案：**

方法 1：删除后重新添加
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

方法 2：修改现有远程仓库 URL
```powershell
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### 问题 2: 推送被拒绝 "Updates were rejected"

**原因：** 远程仓库有内容（如 README），而本地仓库没有

**解决方案：**

```powershell
# 先拉取远程内容并合并
git pull origin main --allow-unrelated-histories

# 解决可能的冲突后，再推送
git push -u origin main
```

### 问题 3: 认证失败

**原因：** 使用了账户密码而不是 Token

**解决方案：** 使用 GitHub Personal Access Token 替代密码

### 问题 4: 找不到仓库

**原因：** URL 错误或仓库不存在

**解决方案：**
- 检查 GitHub 用户名和仓库名是否正确
- 确认仓库确实已创建
- 确认 URL 格式正确：`https://github.com/用户名/仓库名.git`

## 验证推送成功

推送成功后，您可以：

1. 访问您的 GitHub 仓库页面（例如：`https://github.com/zhangsan/myshow`）
2. 刷新页面
3. 应该能看到所有代码文件

## 后续更新代码

以后修改代码后，使用以下命令更新 GitHub：

```powershell
git add .
git commit -m "描述您的更改"
git push
```
