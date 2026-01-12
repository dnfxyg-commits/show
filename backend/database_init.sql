-- ================================================
-- 虹桥低空经济展贸中心数据库初始化脚本
-- 在Supabase SQL Editor中执行此脚本
-- ================================================

-- 1. 创建企业表
CREATE TABLE IF NOT EXISTS enterprises (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    logo TEXT NOT NULL,
    slogan TEXT NOT NULL,
    background TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    banner_image TEXT NOT NULL,
    scenarios JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 创建产品表
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enterprise_id TEXT NOT NULL REFERENCES enterprises(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL,
    specs JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建产品表索引
CREATE INDEX IF NOT EXISTS idx_products_enterprise_id ON products(enterprise_id);

-- 3. 创建新闻表
CREATE TABLE IF NOT EXISTS news (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    date DATE NOT NULL,
    summary TEXT NOT NULL,
    image TEXT NOT NULL,
    category TEXT NOT NULL,
    content TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建新闻表索引
CREATE INDEX IF NOT EXISTS idx_news_date ON news(date DESC);
CREATE INDEX IF NOT EXISTS idx_news_category ON news(category);

-- 4. 创建预约表
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    company TEXT,
    date DATE NOT NULL,
    time_slot TEXT NOT NULL CHECK (time_slot IN ('morning', 'afternoon')),
    purpose TEXT NOT NULL CHECK (purpose IN ('business', 'academic', 'individual')),
    note TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建预约表索引
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);

-- 5. 创建入驻申请表
CREATE TABLE IF NOT EXISTS join_applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name TEXT NOT NULL,
    website TEXT,
    category TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    contact_phone TEXT NOT NULL,
    contact_email TEXT NOT NULL,
    exhibit_type TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

-- 创建入驻申请表索引
CREATE INDEX IF NOT EXISTS idx_applications_status ON join_applications(status);
CREATE INDEX IF NOT EXISTS idx_applications_category ON join_applications(category);

-- 6. 创建图片管理表
CREATE TABLE IF NOT EXISTS images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    filename TEXT NOT NULL,
    storage_path TEXT NOT NULL UNIQUE,
    url TEXT NOT NULL,
    category TEXT CHECK (category IN ('enterprise', 'news', 'product', 'banner', 'general')),
    related_id TEXT,
    size BIGINT NOT NULL,
    mime_type TEXT NOT NULL,
    uploaded_by TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建图片表索引
CREATE INDEX IF NOT EXISTS idx_images_category ON images(category);
CREATE INDEX IF NOT EXISTS idx_images_related_id ON images(related_id);

-- ================================================
-- 插入测试数据
-- ================================================

-- 插入企业数据
INSERT INTO enterprises (id, name, logo, slogan, background, description, location, banner_image, scenarios) VALUES
('autoflight', '峰飞航空 (AutoFlight)', 'AF', '引领城市空中交通', 
 '峰飞航空科技是全球领先的eVTOL飞行器研发制造企业，致力于打造安全、智能、静音的空中出行体验。',
 '通过先进的垂起转水平飞行技术，峰飞在物流运输、载人交通等领域实现了多项行业突破。',
 '上海市金山区 / 虹桥低空经济展贸中心', 'image_1.jpg', 
 '["城市载人通勤", "城际快速交通", "紧急医疗转运"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO enterprises (id, name, logo, slogan, background, description, location, banner_image, scenarios) VALUES
('biansoar', '开飞翔 (BIAN SOAR)', 'BS', '专注电动智能航空飞行器',
 '开飞翔致力于电动智能航空器的研发与应用，在通航服务及低空物流领域拥有核心竞争力。',
 '通过与展贸中心深度合作，展示了B-70GA等高性能轻型直升机及配套服务体系。',
 '虹桥核心区', 'image_6.jpg',
 '["低空游览", "飞行驾驶培训", "森林防火巡察"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO enterprises (id, name, logo, slogan, background, description, location, banner_image, scenarios) VALUES
('seabee', '海蜂航空 (Seabee)', 'SB', '水陆两栖飞机的引导者',
 '海蜂航空专注于水陆两栖飞行器的研发，为海岛交通、森林灭火及水上搜救提供独特方案。',
 'RC-3 Seabee 海蜂系列是展厅中最受关注的水陆两栖机型之一。',
 '虹桥低空经济展贸中心', 'image_2.jpg',
 '["水上应急救援", "海岛物资运输", "高端户外探险"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO enterprises (id, name, logo, slogan, background, description, location, banner_image, scenarios) VALUES
('muyutianhang', '牧羽天航 (Mu Yu)', 'MY', '大载重物流无人机先驱',
 '牧羽天航致力于构建支线-末端闭环的无人机物流体系，重点展示了重载eVTOL物流机型。',
 '在展厅核心区陈列的大型物流机型展示了其在山区、海岛等复杂地形的配送能力。',
 '虹桥核心区', 'image_8.jpg',
 '["山区快递投送", "紧急血站冷链", "海上钻井平台补给"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- 插入产品数据
INSERT INTO products (enterprise_id, name, description, image, specs) VALUES
('autoflight', '盛世龙 (Prosperity)', 
 '5座载人eVTOL，巡航速度200km/h，航程250km，致力于空中出租车市场。',
 'image_1.jpg',
 '{"座位数": "5", "最大航程": "250km", "巡航速度": "200km/h", "动力系统": "纯电动"}'::jsonb);

INSERT INTO products (enterprise_id, name, description, image, specs) VALUES
('biansoar', 'B-70GA 轻型直升机',
 '高性能民用直升机，适用于观光、培训及巡检。',
 'image_6.jpg',
 '{"最大起飞重量": "700kg", "最大航速": "180km/h", "续航时长": "3.5小时", "适用范围": "通航作业"}'::jsonb);

INSERT INTO products (enterprise_id, name, description, image, specs) VALUES
('seabee', 'RC-3 Seabee',
 '经典水陆两栖飞机，具备极强的环境适应性。',
 'image_2.jpg',
 '{"起降方式": "水陆两栖", "乘员人数": "4", "最大载重": "450kg", "作业环境": "全地形"}'::jsonb);

INSERT INTO products (enterprise_id, name, description, image, specs) VALUES
('muyutianhang', 'MY-VTOL 重载机',
 '专为物流快递设计的大载重垂起无人机。',
 'image_8.jpg',
 '{"有效载荷": "100kg", "飞行半径": "50km", "动力配置": "混合动力", "自主导航": "厘米级"}'::jsonb);

-- 插入新闻数据
INSERT INTO news (id, title, date, summary, image, category) VALUES
('news-1', '民航局印发《低空经济适航审定指南》', '2025-05-12',
 '为进一步规范低空经济飞行器的安全性，民航局正式发布新版指南，涵盖eVTOL等多类型航空器。',
 'image_1.jpg', '政策法规')
ON CONFLICT (id) DO NOTHING;

INSERT INTO news (id, title, date, summary, image, category) VALUES
('news-2', '虹桥国际枢纽低空航线正式首飞', '2025-05-10',
 '连接虹桥商务区与周边产业园的物流航线完成首飞测试，标志着低空经济试点进入常态化运行。',
 'image_3.jpg', '行业进展')
ON CONFLICT (id) DO NOTHING;

INSERT INTO news (id, title, date, summary, image, category) VALUES
('news-3', '峰飞航空宣布完成C轮1亿美元融资', '2025-05-08',
 '本轮融资将主要用于盛世龙系列eVTOL的量产筹备及全球化市场布局。',
 'image_2.jpg', '企业动态')
ON CONFLICT (id) DO NOTHING;

-- ================================================
-- 完成信息
-- ================================================
SELECT '✓ 数据库初始化完成！' as message;
SELECT '✓ 企业表: ' || COUNT(*) || ' 条记录' as info FROM enterprises;
SELECT '✓ 产品表: ' || COUNT(*) || ' 条记录' as info FROM products;
SELECT '✓ 新闻表: ' || COUNT(*) || ' 条记录' as info FROM news;
