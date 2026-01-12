# 虹桥低空经济展贸中心 - 配置指南

本文档详细说明如何配置和启动前后端一体化应用。

---

## 📋 前置要求

1. **Supabase账户**
   - 访问 [supabase.com](https://supabase.com) 创建账户
   - 创建新项目

2. **软件环境**
   - Python 3.11+
   - Node.js 14+
   - npm 或 yarn

---

## 🗄️ 数据库配置

### 1. 创建Supabase项目

1. 登录 Supabase Dashboard
2. 点击 "New Project" 创建项目
3. 记录以下信息：
   - Project URL (格式: https://xxx.supabase.co)
   - API Key (anon/public key)

### 2. 执行数据库初始化脚本

1. 打开Supabase项目的 SQL Editor
2. 复制 `backend/database_init.sql` 文件内容
3. 粘贴到 SQL Editor 并点击 "Run"
4. 确认看到成功消息

### 3. 创建Storage Bucket

1. 在Supabase Dashboard中选择 "Storage"
2. 点击 "Create a new bucket"
3. 配置如下：
   - **Bucket name**: `website-images`
   - **Public bucket**: 选中（允许公开访问）
4. 点击 "Create bucket"

5. 配置Bucket策略：
   - 进入 bucket 设置
   - 添加 Policy，允许公开读取：
   ```sql
   CREATE POLICY "Public Access"
   ON storage.objects FOR SELECT
   USING ( bucket_id = 'website-images' );
   ```

---

## 🔧 后端配置

### 1. 安装依赖

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
```

### 2. 配置环境变量

编辑 `backend/.env` 文件，填入您的Supabase配置：

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_anon_key
FLASK_ENV=development
FLASK_PORT=5000
FLASK_DEBUG=True
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### 3. 启动后端服务

```bash
python main.py
```

看到以下信息表示启动成功：
```
==================================================
🚀 虹桥低空经济展贸中心后端服务启动中...
==================================================
📍 运行环境: development
🌐 服务地址: http://localhost:5000
📚 API文档: http://localhost:5000/
==================================================

✓ Supabase数据库连接成功
```

---

## 🎨 前端配置

### 1. 安装依赖

```bash
cd ..  # 回到项目根目录
npm install
```

### 2. 配置环境变量

确认 `.env` 文件包含：

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. 启动前端服务

```bash
npm run dev
```

前端将在 `http://localhost:5173` 启动。

---

## ✅ 验证配置

### 1. 测试后端API

访问 `http://localhost:5000/` 应看到API文档信息。

测试企业列表API：
```bash
curl http://localhost:5000/api/enterprises
```

### 2. 测试前端功能

1. **浏览企业**
   - 访问 `http://localhost:5173`
   - 查看首页企业展示

2. **测试预约**
   - 点击导航栏 "预约参观"
   - 填写表单并提交
   - 检查是否收到成功提示
   - 在Supabase Dashboard的 `appointments` 表中查看记录

3. **测试入驻申请**
   - 点击 Footer 的 "申请入驻"
   - 填写表单并提交
   - 在Supabase Dashboard的 `join_applications` 表中查看记录

4. **测试图片上传**（需要集成到管理界面）
   - 使用Postman测试上传API
   - 或创建测试页面引入 `ImageUpload` 组件

---

## 🔍 故障排查

### 后端连接失败

**问题**: `Supabase数据库连接失败`

**解决方案**:
1. 检查 `.env` 文件配置是否正确
2. 确认Supabase项目是否正常运行
3. 验证API Key是否有效

### 前端API调用失败

**问题**: 表单提交后无响应

**解决方案**:
1. 确保后端服务正在运行
2. 打开浏览器开发者工具，查看Console错误
3. 检查Network标签中的API请求状态
4. 确认CORS配置正确

### 图片上传失败

**问题**: 上传图片时报错

**解决方案**:
1. 确认Storage Bucket `website-images` 已创建
2. 检查Bucket是否为Public
3. 验证Storage Policy配置

---

## 📝 API端点总结

| 功能 | 方法 | 端点 | 说明 |
|------|------|------|------|
| 企业列表 | GET | `/api/enterprises` | 获取所有企业 |
| 企业详情 | GET | `/api/enterprises/:id` | 获取指定企业 |
| 新闻列表 | GET | `/api/news` | 获取新闻列表 |
| 新闻详情 | GET | `/api/news/:id` | 获取新闻详情 |
| 创建预约 | POST | `/api/appointments` | 提交预约表单 |
| 查询预约 | GET | `/api/appointments/:id` | 查询预约状态 |
| 提交申请 | POST | `/api/applications` | 提交入驻申请 |
| 查询申请 | GET | `/api/applications/:id` | 查询申请状态 |
| 上传图片 | POST | `/api/images/upload` | 上传图片文件 |
| 图片列表 | GET | `/api/images` | 获取图片列表 |
| 删除图片 | DELETE | `/api/images/:id` | 删除指定图片 |

---

## 🎉 下一步

配置完成后，您可以：

1. 自定义企业和产品数据
2. 添加更多新闻内容
3. 创建管理后台界面
4. 部署到生产环境

如有问题，请参考 `backend/README.md` 和 `implementation_plan.md`。
