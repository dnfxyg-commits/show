# 如何替换命令中的占位符

本文档说明如何替换命令中的占位符，使用您的实际信息。

## 1. Git 用户配置替换

### 命令模板：
```powershell
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱"
```

### 替换示例：

**模板：**
```powershell
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱"
```

**替换后（示例）：**
```powershell
git config --global user.name "张三"
git config --global user.email "zhangsan@example.com"
```

或者：
```powershell
git config --global user.name "Zhang San"
git config --global user.email "zhangsan@gmail.com"
```

**说明：**
- 将 `"您的姓名"` 替换为您的真实姓名或用户名
- 将 `"您的邮箱"` 替换为您的真实邮箱地址
- 姓名和邮箱都要用双引号 `"` 括起来

---

## 2. GitHub 远程仓库 URL 替换

### 命令模板：
```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### 替换说明：

**模板：**
```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

**需要替换的部分：**
1. `YOUR_USERNAME` - 替换为您的 GitHub 用户名
2. `YOUR_REPO` - 替换为您在 GitHub 上创建的仓库名称

### 替换示例：

**示例 1：**
- GitHub 用户名：`zhangsan`
- 仓库名：`myshow`

**替换后：**
```powershell
git remote add origin https://github.com/zhangsan/myshow.git
```

**示例 2：**
- GitHub 用户名：`john-doe`
- 仓库名：`low-altitude-economy`

**替换后：**
```powershell
git remote add origin https://github.com/john-doe/low-altitude-economy.git
```

**示例 3：**
- GitHub 用户名：`mycompany`
- 仓库名：`hongqiao-project`

**替换后：**
```powershell
git remote add origin https://github.com/mycompany/hongqiao-project.git
```

---

## 3. 完整替换流程示例

假设您的信息是：
- **姓名：** 张三
- **邮箱：** zhangsan@example.com
- **GitHub 用户名：** zhangsan
- **仓库名：** myshow

### 步骤 1: 配置 Git 用户信息
```powershell
git config --global user.name "张三"
git config --global user.email "zhangsan@example.com"
```

### 步骤 2: 添加远程仓库
```powershell
git remote add origin https://github.com/zhangsan/myshow.git
```

### 步骤 3: 推送代码
```powershell
git branch -M main
git push -u origin main
```

---

## 4. 如何查找您的 GitHub 用户名

1. 登录 GitHub：https://github.com
2. 点击右上角的头像
3. 您的用户名显示在菜单顶部，或者在您的个人资料页面 URL 中
4. 例如：如果您的个人资料页面是 `https://github.com/zhangsan`，那么您的用户名就是 `zhangsan`

---

## 5. 如何创建 GitHub 仓库名

1. 访问 https://github.com/new
2. 在 "Repository name" 输入框中输入您想要的仓库名称
3. 仓库名建议：
   - 使用小写字母
   - 可以使用连字符 `-` 或下划线 `_`
   - 不能使用空格
   - 例如：`myshow`, `my-project`, `hongqiao_app`

---

## 6. 常见替换错误

### ❌ 错误示例 1：忘记删除占位符
```powershell
git remote add origin https://github.com/YOUR_USERNAME/myshow.git
```
**问题：** `YOUR_USERNAME` 没有替换为实际用户名

### ❌ 错误示例 2：使用空格
```powershell
git remote add origin https://github.com/zhangsan/my show.git
```
**问题：** 仓库名不能包含空格

### ❌ 错误示例 3：忘记双引号
```powershell
git config --global user.name 张三
```
**问题：** 包含中文的名称需要用双引号括起来

### ✅ 正确示例
```powershell
git config --global user.name "张三"
git remote add origin https://github.com/zhangsan/myshow.git
```

---

## 7. 快速检查清单

在执行命令前，请确认：

- [ ] Git 用户名已替换（如果使用中文，已加双引号）
- [ ] Git 邮箱已替换（已加双引号）
- [ ] GitHub 用户名已替换（`YOUR_USERNAME`）
- [ ] 仓库名已替换（`YOUR_REPO`）
- [ ] URL 格式正确（`https://github.com/用户名/仓库名.git`）
- [ ] 没有保留任何占位符文本（如 `YOUR_USERNAME`, `YOUR_REPO`）
