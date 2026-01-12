-- ================================================
-- 用户认证表创建脚本
-- 在Supabase SQL Editor中执行此脚本
-- ================================================

-- 1. 创建用户表
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    email TEXT UNIQUE,
    role TEXT DEFAULT 'viewer' CHECK (role IN ('admin', 'editor', 'viewer')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_login_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 2. 插入默认管理员账户
-- 密码: admin123 (使用bcrypt哈希，这里是示例哈希值)
-- 注意: 实际使用时应该通过Python bcrypt生成真实的哈希值
INSERT INTO users (username, password_hash, email, role) VALUES
('admin', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYzKxd8.K3O', 'admin@example.com', 'admin')
ON CONFLICT (username) DO NOTHING;

-- 3. 创建会话表（可选，用于记录登录历史）
CREATE TABLE IF NOT EXISTS login_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_jti TEXT UNIQUE NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    revoked BOOLEAN DEFAULT false
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON login_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_token_jti ON login_sessions(token_jti);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON login_sessions(expires_at);

-- 完成信息
SELECT '✓ 用户认证表创建完成！' as message;
SELECT '✓ 默认管理员账户已创建 (用户名: admin, 密码: admin123)' as info;
