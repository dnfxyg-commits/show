# Vercel 部署配置文档

本文档说明如何将虹桥低空经济展贸中心项目部署到 Vercel。

## 📋 项目结构

本项目包含：

- **前端**：Vite + React + TypeScript
  - 构建命令：`npm run build`
  - 输出目录：`dist/`
  - 需要环境变量：`VITE_API_URL`

- **后端**：Flask (Python)
  - 需要 Supabase 配置（`SUPABASE_URL`, `SUPABASE_KEY`）
  - **注意**：Vercel 不支持直接部署 Flask 应用

## ⚠️ 重要说明

**Vercel 主要支持前端静态站点和 Serverless Functions，不支持传统 Flask 应用。**

### 部署方案

1. **前端部署到 Vercel**（本文档重点）
   - 前端静态文件部署到 Vercel
   - 使用 Vercel 的全球 CDN 加速

2. **后端部署到其他平台**
   - 推荐平台：Railway、Render、Fly.io、Heroku
   - 或者转换为 Vercel Serverless Functions（需要重构）

## 🚀 前端部署到 Vercel

### 1. 配置文件

项目根目录已包含 `vercel.json` 配置文件：

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**配置说明：**
- `buildCommand`: 构建命令
- `outputDirectory`: 构建输出目录（Vite 默认 `dist/`）
- `rewrites`: SPA 路由支持，所有请求重定向到 `index.html`
- `framework`: 指定框架为 Vite（自动优化）

### 2. 环境变量配置

#### 前端环境变量

在 Vercel 项目设置中配置以下环境变量：

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `VITE_API_URL` | 后端 API 地址 | `https://your-backend.railway.app/api` |

**如何设置环境变量：**
1. 登录 Vercel Dashboard
2. 选择您的项目
3. 进入 **Settings** → **Environment Variables**
4. 添加环境变量：
   - **Key**: `VITE_API_URL`
   - **Value**: 您的后端 API 地址（例如：`https://your-backend.railway.app/api`）
   - **Environment**: 选择 Production、Preview、Development（或全部）

**注意：** 环境变量名必须以 `VITE_` 开头才能在 Vite 构建时使用。

#### 获取后端 API 地址

在部署后端到其他平台后，您将获得后端 API 地址，例如：
- Railway: `https://your-app.railway.app`
- Render: `https://your-app.onrender.com`
- Fly.io: `https://your-app.fly.dev`

### 3. 部署步骤

#### 方法 1: 通过 Vercel Dashboard（推荐）

1. **登录 Vercel**
   - 访问 https://vercel.com
   - 使用 GitHub 账户登录（推荐）

2. **导入项目**
   - 点击 **Add New...** → **Project**
   - 选择您的 GitHub 仓库（`dnfxyg-commits/show`）
   - 或使用 **Import Git Repository** 输入仓库 URL

3. **配置项目**
   - **Framework Preset**: Vite（自动检测）
   - **Root Directory**: `./`（项目根目录）
   - **Build Command**: `npm run build`（默认）
   - **Output Directory**: `dist`（默认）

4. **设置环境变量**
   - 在 **Environment Variables** 部分添加 `VITE_API_URL`
   - 值为您的后端 API 地址

5. **部署**
   - 点击 **Deploy**
   - 等待构建完成
   - 构建成功后，Vercel 会提供部署 URL

#### 方法 2: 使用 Vercel CLI

1. **安装 Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   # 在项目根目录执行
   cd d:\xm\myshow
   vercel
   ```

4. **设置环境变量**
   ```bash
   vercel env add VITE_API_URL production
   # 输入后端 API 地址
   ```

5. **生产环境部署**
   ```bash
   vercel --prod
   ```

### 4. 自定义域名（可选）

1. 在 Vercel Dashboard 中进入项目
2. 进入 **Settings** → **Domains**
3. 添加您的域名
4. 按照提示配置 DNS 记录

## 🔧 后端部署替代方案

由于 Vercel 不支持 Flask 应用，您需要将后端部署到其他平台。

### 方案 1: Railway（推荐）

**优点：** 简单易用，自动部署，支持 PostgreSQL 等数据库

**部署步骤：**
1. 访问 https://railway.app
2. 使用 GitHub 登录
3. 创建新项目
4. 选择 **Deploy from GitHub repo**
5. 选择您的仓库，选择 `backend` 目录
6. 设置环境变量：
   - `SUPABASE_URL`
   - `SUPABASE_KEY`
   - `FLASK_ENV=production`
7. Railway 会自动部署并提供 URL

**配置文件：** 在 `backend/` 目录创建 `Procfile`：
```
web: python main.py
```

**或创建 `railway.json`：**
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "python main.py",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

### 方案 2: Render

**优点：** 免费层可用，支持自动部署

**部署步骤：**
1. 访问 https://render.com
2. 使用 GitHub 登录
3. 创建 **Web Service**
4. 连接您的 GitHub 仓库
5. 配置：
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python main.py`
6. 设置环境变量
7. 部署

### 方案 3: Fly.io

**优点：** 全球边缘网络，低延迟

**部署步骤：**
1. 安装 Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. 登录: `fly auth login`
3. 初始化: `fly launch`（在 `backend/` 目录）
4. 配置 `fly.toml`
5. 部署: `fly deploy`

### 方案 4: 转换为 Vercel Serverless Functions

**注意：** 需要重构 Flask 应用为 Serverless Functions

1. 安装 `vercel-python`
2. 将 Flask 路由转换为 Serverless Functions
3. 创建 `api/` 目录，每个路由一个函数
4. 配置 `vercel.json` 的 `functions` 部分

**示例结构：**
```
api/
  enterprises.py  # Serverless Function
  news.py
  appointments.py
  ...
```

## 🔐 环境变量完整列表

### 前端环境变量（Vercel）

| 变量名 | 必需 | 说明 | 示例 |
|--------|------|------|------|
| `VITE_API_URL` | 是 | 后端 API 基础 URL | `https://your-backend.railway.app/api` |

### 后端环境变量（其他平台）

| 变量名 | 必需 | 说明 | 示例 |
|--------|------|------|------|
| `SUPABASE_URL` | 是 | Supabase 项目 URL | `https://xxxxx.supabase.co` |
| `SUPABASE_KEY` | 是 | Supabase Anon Key | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |
| `FLASK_ENV` | 否 | 环境（推荐 production） | `production` |
| `FLASK_PORT` | 否 | 端口（平台自动分配） | `5000` |
| `ALLOWED_ORIGINS` | 否 | CORS 允许的源 | `https://your-app.vercel.app` |

## 🧪 验证部署

### 1. 检查前端部署

1. 访问 Vercel 提供的部署 URL
2. 打开浏览器开发者工具（F12）
3. 检查 Console 是否有错误
4. 检查 Network 标签，确认 API 请求是否正常

### 2. 检查后端部署

1. 访问后端健康检查端点：`https://your-backend.railway.app/health`
2. 应该返回：
   ```json
   {
     "status": "healthy",
     "service": "虹桥低空经济展贸中心后端服务"
   }
   ```

### 3. 测试 API 连接

1. 在前端页面测试 API 调用
2. 检查浏览器 Network 标签
3. 确认 API 请求指向正确的后端地址

## 🔍 故障排查

### 问题 1: 构建失败

**症状：** Vercel 构建失败

**解决方案：**
1. 检查 Vercel 构建日志
2. 确认 `package.json` 中的依赖是否正确
3. 检查 Node.js 版本（Vercel 自动检测，通常为 18.x）
4. 确认 `vercel.json` 配置正确

### 问题 2: 页面 404 错误（路由问题）

**症状：** 直接访问路由（如 `/enterprises`）返回 404

**解决方案：**
- 确认 `vercel.json` 中包含 `rewrites` 配置
- 所有请求应重定向到 `index.html`（SPA 路由支持）

### 问题 3: API 请求失败（CORS 错误）

**症状：** 浏览器控制台显示 CORS 错误

**解决方案：**
1. 在后端配置 `ALLOWED_ORIGINS` 环境变量
2. 添加 Vercel 部署域名到允许列表
3. 例如：`ALLOWED_ORIGINS=https://your-app.vercel.app,https://your-app-git-main.vercel.app`

### 问题 4: API 连接失败

**症状：** 前端无法连接后端 API

**解决方案：**
1. 确认 `VITE_API_URL` 环境变量已设置
2. 确认环境变量值正确（包含 `https://` 和 `/api` 路径）
3. 确认后端服务正在运行
4. 测试后端 API 是否可访问

### 问题 5: 环境变量不生效

**症状：** 前端仍使用旧的 API 地址

**解决方案：**
1. 在 Vercel 中重新部署（环境变量更改后需要重新部署）
2. 确认环境变量名以 `VITE_` 开头
3. 检查 Vercel 构建日志，确认环境变量是否注入

### 问题 6: 构建产物找不到

**症状：** Vercel 找不到构建输出

**解决方案：**
1. 确认 `vercel.json` 中 `outputDirectory` 设置为 `dist`
2. 本地运行 `npm run build` 确认 `dist/` 目录生成
3. 检查 `.gitignore` 是否排除了 `dist/`（Vercel 会在构建时生成）

## 📚 参考资源

- [Vercel 文档](https://vercel.com/docs)
- [Vite 部署指南](https://vitejs.dev/guide/static-deploy.html#vercel)
- [Railway 文档](https://docs.railway.app)
- [Render 文档](https://render.com/docs)
- [Fly.io 文档](https://fly.io/docs)

## 📝 快速检查清单

部署前请确认：

- [ ] `vercel.json` 文件已创建并配置正确
- [ ] `package.json` 中的 `build` 脚本正确
- [ ] 后端已部署到其他平台（Railway/Render/Fly.io）
- [ ] 后端 API 地址已获取
- [ ] Vercel 环境变量 `VITE_API_URL` 已设置
- [ ] 后端环境变量已配置（Supabase 配置）
- [ ] CORS 配置正确（后端允许 Vercel 域名）
- [ ] 测试后端健康检查端点可访问
- [ ] 测试前端可以连接到后端 API

## 🎉 部署成功

部署成功后，您将获得：

- **前端 URL**: `https://your-app.vercel.app`
- **后端 URL**: `https://your-backend.railway.app`（或其他平台）

访问前端 URL 即可使用应用！
