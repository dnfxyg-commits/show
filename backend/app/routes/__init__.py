"""
路由模块包初始化
注册所有API蓝图
"""
from app.routes.enterprises import enterprises_bp
from app.routes.news import news_bp
from app.routes.appointments import appointments_bp
from app.routes.applications import applications_bp
from app.routes.images import images_bp
from app.routes.auth import auth_bp

def register_blueprints(app):
    """
    注册所有API蓝图到Flask应用
    
    Args:
        app: Flask应用实例
    """
    app.register_blueprint(enterprises_bp, url_prefix='/api/enterprises')
    app.register_blueprint(news_bp, url_prefix='/api/news')
    app.register_blueprint(appointments_bp, url_prefix='/api/appointments')
    app.register_blueprint(applications_bp, url_prefix='/api/applications')
    app.register_blueprint(images_bp, url_prefix='/api/images')
    app.register_blueprint(auth_bp, url_prefix='/api/auth')

__all__ = [
    'register_blueprints',
    'enterprises_bp',
    'news_bp',
    'appointments_bp',
    'applications_bp',
    'images_bp',
    'auth_bp'
]
