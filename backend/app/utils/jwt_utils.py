"""
JWT工具模块
提供token生成、验证和认证装饰器
"""
import jwt
import os
from datetime import datetime, timedelta
from functools import wraps
from flask import request, jsonify

# JWT配置
JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
JWT_ALGORITHM = 'HS256'
JWT_EXPIRATION_HOURS = 24


def generate_token(user_data: dict) -> str:
    """
    生成JWT token
    
    Args:
        user_data: 用户数据字典，包含id, username, role等
        
    Returns:
        str: 生成的JWT token
    """
    payload = {
        'user_id': str(user_data['id']),
        'username': user_data['username'],
        'role': user_data['role'],
        'exp': datetime.utcnow() + timedelta(hours=JWT_EXPIRATION_HOURS),
        'iat': datetime.utcnow()
    }
    
    token = jwt.encode(payload, JWT_SECRET_KEY, algorithm=JWT_ALGORITHM)
    return token


def verify_token(token: str) -> dict:
    """
    验证JWT token
    
    Args:
        token: JWT token字符串
        
    Returns:
        dict: 解码后的payload数据，如果验证失败返回None
    """
    try:
        payload = jwt.decode(token, JWT_SECRET_KEY, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def require_auth(f):
    """
    认证装饰器
    用于保护需要登录才能访问的路由
    """
    @wraps(f)
    def decorated_function(*args, **kwargs):
        # 从请求头获取token
        auth_header = request.headers.get('Authorization')
        
        if not auth_header:
            return jsonify({
                'success': False,
                'error': '缺少认证信息'
            }), 401
        
        # 解析Bearer token
        try:
            token = auth_header.split(' ')[1]
        except IndexError:
            return jsonify({
                'success': False,
                'error': '无效的认证格式'
            }), 401
        
        # 验证token
        payload = verify_token(token)
        if not payload:
            return jsonify({
                'success': False,
                'error': 'Token无效或已过期'
            }), 401
        
        # 将用户信息添加到请求上下文
        request.user = payload
        
        return f(*args, **kwargs)
    
    return decorated_function


def require_role(required_role: str):
    """
    角色权限装饰器
    用于限制特定角色才能访问的路由
    
    Args:
        required_role: 需要的角色 ('admin', 'editor', 'viewer')
    """
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # 先检查认证
            auth_header = request.headers.get('Authorization')
            if not auth_header:
                return jsonify({
                    'success': False,
                    'error': '缺少认证信息'
                }), 401
            
            try:
                token = auth_header.split(' ')[1]
            except IndexError:
                return jsonify({
                    'success': False,
                    'error': '无效的认证格式'
                }), 401
            
            payload = verify_token(token)
            if not payload:
                return jsonify({
                    'success': False,
                    'error': 'Token无效或已过期'
                }), 401
            
            # 检查角色权限
            user_role = payload.get('role')
            
            # 角色优先级: admin > editor > viewer
            role_priority = {'admin': 3, 'editor': 2, 'viewer': 1}
            
            if role_priority.get(user_role, 0) < role_priority.get(required_role, 0):
                return jsonify({
                    'success': False,
                    'error': '权限不足'
                }), 403
            
            request.user = payload
            return f(*args, **kwargs)
        
        return decorated_function
    return decorator
