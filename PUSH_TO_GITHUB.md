# 推送到 GitHub - 具体步骤

您的 GitHub 仓库信息：
- **仓库 URL：** https://github.com/dnfxyg-commits/show.git
- **GitHub 用户名：** dnfxyg-commits
- **仓库名：** show

## 执行以下命令

### 1. 添加远程仓库

在 PowerShell 中执行：

```powershell
git remote add origin https://github.com/dnfxyg-commits/show.git
```

### 2. 验证远程仓库（可选）

```powershell
git remote -v
```

您应该看到：
```
origin  https://github.com/dnfxyg-commits/show.git (fetch)
origin  https://github.com/dnfxyg-commits/show.git (push)
```

### 3. 重命名分支为 main（如果需要）

```powershell
git branch -M main
```

### 4. 推送到 GitHub

```powershell
git push -u origin main
```

## 重要提示：认证

执行 `git push` 时，可能会提示输入用户名和密码：

1. **用户名：** 输入 `dnfxyg-commits`
2. **密码：** 使用 **GitHub Personal Access Token**（不是账户密码）

### 如何获取 Personal Access Token：

1. 访问：https://github.com/settings/tokens
2. 点击 **Generate new token** → **Generate new token (classic)**
3. 填写信息：
   - **Note：** 例如 "show project"
   - **Expiration：** 选择合适的时间（如 90 天或 No expiration）
   - **Select scopes：** **必须勾选 `repo`** 权限
4. 点击 **Generate token**
5. **立即复制生成的 Token**（只显示一次，请妥善保存）

当提示输入密码时，粘贴 Token（而不是账户密码）。

## 完整命令序列

```powershell
# 1. 添加远程仓库
git remote add origin https://github.com/dnfxyg-commits/show.git

# 2. 验证远程仓库
git remote -v

# 3. 重命名分支为 main
git branch -M main

# 4. 推送到 GitHub
git push -u origin main
```

## 如果遇到错误

### 错误："remote origin already exists"

说明远程仓库已存在，可以：

```powershell
# 删除后重新添加
git remote remove origin
git remote add origin https://github.com/dnfxyg-commits/show.git
```

或者直接修改：

```powershell
git remote set-url origin https://github.com/dnfxyg-commits/show.git
```

### 错误：推送被拒绝

如果仓库中有 README 等文件：

```powershell
git pull origin main --allow-unrelated-histories
git push -u origin main
```

## 推送成功后

访问您的仓库页面：https://github.com/dnfxyg-commits/show

刷新页面后，应该能看到所有代码文件。
