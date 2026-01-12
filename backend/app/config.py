"""
应用配置模块
管理环境变量和应用配置
"""
import os
from dotenv import load_dotenv

# 加载环境变量
load_dotenv()

class Config:
    """应用配置类"""
    
    # Supabase配置
    SUPABASE_URL = os.getenv('SUPABASE_URL')
    SUPABASE_KEY = os.getenv('SUPABASE_KEY')
    
    # Flask配置
    FLASK_ENV = os.getenv('FLASK_ENV', 'development')
    FLASK_PORT = int(os.getenv('FLASK_PORT', 5000))
    FLASK_DEBUG = os.getenv('FLASK_DEBUG', 'True').lower() == 'true'
    
    # CORS配置
    ALLOWED_ORIGINS = os.getenv('ALLOWED_ORIGINS', '').split(',')
    
    @staticmethod
    def validate():
        """验证必需的配置项是否存在"""
        required = ['SUPABASE_URL', 'SUPABASE_KEY']
        missing = [key for key in required if not os.getenv(key)]
        
        if missing:
            raise ValueError(f"缺少必需的环境变量: {', '.join(missing)}")
        
        return True
