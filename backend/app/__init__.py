"""
Flask应用初始化模块
创建和配置Flask应用实例
"""
from flask import Flask
from flask_cors import CORS
from app.config import Config
from app.database import init_database
from app.routes import register_blueprints

def create_app():
    """
    创建并配置Flask应用
    
    Returns:
        Flask: 配置好的Flask应用实例
    """
    # 验证配置
    Config.validate()
    
    # 配置Flask应用以提供前端静态文件
    import os
    backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    frontend_dir = os.path.dirname(backend_dir)
    
    # 创建Flask应用，指定静态文件夹和模板文件夹为前端目录
    app = Flask(
        __name__,
        static_folder=frontend_dir,
        static_url_path='',
        template_folder=frontend_dir
    )
    app.config.from_object(Config)
    
    # 配置CORS
    CORS(app, resources={
        r"/api/*": {
            "origins": Config.ALLOWED_ORIGINS,
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    })
    
    # 初始化数据库连接
    with app.app_context():
        init_database()
    
    # 注册路由
    register_blueprints(app)
    
    # 健康检查端点
    @app.route('/health')
    def health_check():
        return {
            'status': 'healthy',
            'service': '虹桥低空经济展贸中心后端服务'
        }
    
    # 前端页面路由（优先级最低，放在最后）
    @app.route('/')
    @app.route('/index.html')
    def serve_frontend():
        """提供前端页面"""
        from flask import send_from_directory
        return send_from_directory(frontend_dir, 'index.html')
    
    # API文档路由
    @app.route('/api')
    def api_docs():
        return {
            'message': '虹桥低空经济展贸中心 API',
            'version': '1.0.0',
            'endpoints': {
                'enterprises': '/api/enterprises',
                'news': '/api/news',
                'appointments': '/api/appointments',
                'applications': '/api/applications',
                'images': '/api/images'
            }
        }
    
    return app
