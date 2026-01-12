# 虹桥低空经济展贸中心项目指南

本项目包含基于 Flask 的后端和基于 React (Vite) 的前端。

## 环境要求

- **Python**: 3.11 或更高版本 (推荐使用 `py` 命令管理的版本)
- **Node.js**: v14 或更高版本

## 快速启动步骤

请打开两个独立的终端窗口（命令行），分别运行后端和前端。

### 1. 启动后端 (Backend)

在第一个终端中执行：

```powershell
# 进入项目根目录
cd d:\xm\show

# 启动 Flask 服务器
py backend/main.py
```

- 如果启动成功，您会看到服务运行在 `http://localhost:5000`。
- 如果是首次运行，会自动安装 Python 依赖。

### 2. 启动前端 (Frontend)

在第二个终端中执行：

```powershell
# 进入项目根目录
cd d:\xm\show

# 启动开发服务器
npm run dev
```

- 启动后，终端会显示本地访问地址，通常是 `http://localhost:5173`。
-按住 `Ctrl` 点击链接，或在浏览器中打开该地址。

## 登录测试

1. 打开前端页面 `http://localhost:5173`。
2. 可以在 URL 后添加 `#login` 直接访问登录页：`http://localhost:5173/#login`。
3. **默认管理员账号**：
   - 用户名：`admin`
   - 密码：`admin123`
4. 登录成功后，您将看到管理后台页面。

## 故障排查

- **后端无法启动**：检查 `backend/.env` 文件中的 Supabase 配置是否正确。
- **前端无法连接后端**：确保后端服务已在 5000 端口运行，且前端的 `VITE_API_URL`（如有配置）指向了正确的地址。
