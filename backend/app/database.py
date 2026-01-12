"""
Supabase数据库连接模块
提供数据库和存储服务的访问接口
"""
from supabase import create_client, Client
from app.config import Config

# 全局Supabase客户端实例
_supabase_client: Client = None

def get_supabase() -> Client:
    """
    获取Supabase客户端实例（单例模式）
    
    Returns:
        Client: Supabase客户端实例
    """
    global _supabase_client
    
    if _supabase_client is None:
        _supabase_client = create_client(
            Config.SUPABASE_URL,
            Config.SUPABASE_KEY
        )
    
    return _supabase_client

def init_database():
    """
    初始化数据库连接
    验证连接是否成功
    """
    try:
        client = get_supabase()
        # 测试连接 - 尝试查询enterprises表
        client.table('enterprises').select('id').limit(1).execute()
        print("[OK] Supabase数据库连接成功")
        return True
    except Exception as e:
        print(f"[ERROR] Supabase数据库连接失败: {str(e)}")
        return False
