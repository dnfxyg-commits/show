# 如何将更新内容同步到 GitHub

本文档说明如何将本地代码修改同步到 GitHub。

## 📋 前提条件

- 已安装 Git
- 已配置 GitHub 远程仓库
- 已提交并推送过代码

## 🚀 同步步骤

### 步骤 1: 查看更改状态

在 PowerShell 中执行：

```powershell
cd d:\xm\myshow
git status
```

这会显示哪些文件被修改了。

### 步骤 2: 查看具体更改（可选）

```powershell
git diff
```

这会显示文件的具体修改内容。

### 步骤 3: 添加修改的文件到暂存区

#### 方法 1: 添加所有修改的文件（推荐）

```powershell
git add .
```

#### 方法 2: 只添加特定文件

```powershell
git add components/Footer.tsx
```

### 步骤 4: 确认要提交的文件

```powershell
git status
```

确认要提交的文件列表正确。

### 步骤 5: 创建提交

```powershell
git commit -m "更新页脚内容"
```

**提交信息建议：**
- `更新页脚内容`
- `修改 Footer 组件文字`
- `Update footer text`
- `Fix: 更新联系方式`

### 步骤 6: 推送到 GitHub

```powershell
git push
```

或者明确指定分支：

```powershell
git push origin main
```

## 📝 完整命令流程（快速版）

如果您确定要提交所有更改，可以一次性执行：

```powershell
# 1. 进入项目目录
cd d:\xm\myshow

# 2. 查看状态
git status

# 3. 添加所有更改
git add .

# 4. 创建提交
git commit -m "更新页脚内容"

# 5. 推送到 GitHub
git push
```

## 🔍 常用命令

### 查看更改的文件

```powershell
git status
```

### 查看文件具体修改内容

```powershell
git diff components/Footer.tsx
```

### 撤销未提交的更改（谨慎使用）

```powershell
# 撤销工作区的修改（未添加到暂存区）
git checkout -- components/Footer.tsx

# 撤销已添加到暂存区的修改
git reset HEAD components/Footer.tsx
```

### 查看提交历史

```powershell
git log
```

## ⚠️ 常见问题

### 问题 1: 提示需要先拉取

**错误信息：** `Updates were rejected because the remote contains work`

**解决方案：**

```powershell
# 先拉取远程更改
git pull origin main

# 解决可能的冲突后，再推送
git push
```

### 问题 2: 推送需要认证

**解决方案：**
- 如果提示输入密码，请使用 GitHub Personal Access Token（不是账户密码）
- 生成 Token：https://github.com/settings/tokens

### 问题 3: 忘记提交某些文件

**解决方案：**
- 再次添加文件：`git add 文件名`
- 创建新的提交：`git commit -m "补充文件"`
- 推送：`git push`

## ✅ 验证同步成功

1. 访问您的 GitHub 仓库：https://github.com/dnfxyg-commits/show
2. 刷新页面
3. 查看最新提交，应该能看到您的更改
4. 点击文件，查看修改内容是否正确

## 🎯 最佳实践

1. **经常提交**：完成一个小功能或修改就提交一次
2. **清晰的提交信息**：使用描述性的提交信息
3. **先查看再提交**：使用 `git status` 和 `git diff` 确认更改
4. **定期推送**：不要累积太多本地提交再推送

## 📚 提交信息规范建议

良好的提交信息格式：

```
类型: 简短描述

详细说明（可选）
```

**类型示例：**
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 格式调整
- `refactor`: 代码重构
- `update`: 更新内容

**示例：**
```
update: 更新页脚联系方式

- 更新客服热线号码
- 更新展厅地址
- 更新工作时间信息
```
