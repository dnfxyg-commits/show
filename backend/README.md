# 虹桥低空经济展贸中心 - 后端服务

基于 Python + Flask + Supabase 的后端API服务。

## 环境要求

- Python 3.11+
- Supabase 账户

## 快速开始

### 1. 创建虚拟环境

```bash
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
```

### 2. 安装依赖

```bash
pip install -r requirements.txt
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env`，并填写您的 Supabase 配置：

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
```

### 4. 启动服务

```bash
python main.py
```

服务将在 `http://localhost:5000` 启动。

## API 端点

### 企业管理
- `GET /api/enterprises` - 获取企业列表
- `GET /api/enterprises/:id` - 获取企业详情
- `POST /api/enterprises` - 创建企业

### 新闻管理
- `GET /api/news` - 获取新闻列表
- `GET /api/news/:id` - 获取新闻详情
- `POST /api/news` - 创建新闻

### 预约管理
- `POST /api/appointments` - 创建预约
- `GET /api/appointments/:id` - 查询预约状态

### 入驻申请
- `POST /api/applications` - 提交入驻申请
- `GET /api/applications/:id` - 查询申请状态

### 图片管理
- `POST /api/images/upload` - 上传图片
- `GET /api/images` - 获取图片列表
- `GET /api/images/:id` - 获取图片详情
- `DELETE /api/images/:id` - 删除图片

## 项目结构

```
backend/
├── app/
│   ├── __init__.py          # Flask应用初始化
│   ├── config.py            # 配置管理
│   ├── database.py          # Supabase连接
│   ├── routes/              # API路由
│   │   ├── enterprises.py
│   │   ├── news.py
│   │   ├── appointments.py
│   │   ├── applications.py
│   │   └── images.py
│   └── utils/               # 工具模块
│       ├── validators.py
│       └── storage.py
├── main.py                  # 应用入口
├── requirements.txt         # Python依赖
└── .env                     # 环境变量配置
```

## 数据库配置

请参考 `implementation_plan.md` 中的数据库设计部分，在 Supabase 中创建相应的表结构。

## 开发说明

- 所有API返回格式统一为JSON
- 成功响应包含 `success: true` 和 `data` 字段
- 错误响应包含 `success: false` 和 `error` 字段
- 支持CORS跨域请求
