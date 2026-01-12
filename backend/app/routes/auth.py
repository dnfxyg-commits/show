"""
认证路由模块
处理用户登录、登出、token验证等认证相关操作
"""
from flask import Blueprint, request, jsonify
from app.database import get_supabase
from app.utils.jwt_utils import generate_token, verify_token, require_auth
import bcrypt

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/login', methods=['POST'])
def login():
    """
    用户登录接口
    
    请求体:
        {
            "username": "admin",
            "password": "admin123"
        }
    
    响应:
        {
            "success": true,
            "data": {
                "token": "eyJ...",
                "user": {
                    "id": "...",
                    "username": "admin",
                    "email": "admin@example.com",
                    "role": "admin"
                }
            }
        }
    """
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': '请提供登录信息'
            }), 400
        
        username = data.get('username')
        password = data.get('password')
        
        if not username or not password:
            return jsonify({
                'success': False,
                'error': '用户名和密码不能为空'
            }), 400
        
        # 从数据库查询用户
        supabase = get_supabase()
        response = supabase.table('users').select('*').eq('username', username).eq('is_active', True).execute()
        
        if not response.data or len(response.data) == 0:
            return jsonify({
                'success': False,
                'error': '用户名或密码错误'
            }), 401
        
        user = response.data[0]
        
        # 验证密码
        password_hash = user['password_hash']
        
        # 检查是否是bcrypt哈希
        if password_hash.startswith('$2b$'):
            # 使用bcrypt验证
            if not bcrypt.checkpw(password.encode('utf-8'), password_hash.encode('utf-8')):
                return jsonify({
                    'success': False,
                    'error': '用户名或密码错误'
                }), 401
        else:
            # 简单比对（不推荐，仅用于测试）
            if password != password_hash:
                return jsonify({
                    'success': False,
                    'error': '用户名或密码错误'
                }), 401
        
        # 生成token
        token = generate_token({
            'id': user['id'],
            'username': user['username'],
            'role': user['role']
        })
        
        # 更新最后登录时间
        supabase.table('users').update({
            'last_login_at': 'now()'
        }).eq('id', user['id']).execute()
        
        # 返回token和用户信息
        return jsonify({
            'success': True,
            'data': {
                'token': token,
                'user': {
                    'id': user['id'],
                    'username': user['username'],
                    'email': user['email'],
                    'role': user['role']
                }
            },
            'message': '登录成功'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'登录失败: {str(e)}'
        }), 500


@auth_bp.route('/verify', methods=['GET'])
@require_auth
def verify():
    """
    验证token有效性
    
    响应:
        {
            "success": true,
            "data": {
                "valid": true,
                "user": {...}
            }
        }
    """
    try:
        # request.user 由 @require_auth 装饰器添加
        return jsonify({
            'success': True,
            'data': {
                'valid': True,
                'user': request.user
            }
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'验证失败: {str(e)}'
        }), 500


@auth_bp.route('/profile', methods=['GET'])
@require_auth
def get_profile():
    """
    获取当前用户信息
    
    响应:
        {
            "success": true,
            "data": {
                "user": {...}
            }
        }
    """
    try:
        user_id = request.user['user_id']
        
        # 从数据库获取完整用户信息
        supabase = get_supabase()
        response = supabase.table('users').select('id, username, email, role, created_at, last_login_at').eq('id', user_id).execute()
        
        if not response.data or len(response.data) == 0:
            return jsonify({
                'success': False,
                'error': '用户不存在'
            }), 404
        
        return jsonify({
            'success': True,
            'data': {
                'user': response.data[0]
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'获取用户信息失败: {str(e)}'
        }), 500


@auth_bp.route('/logout', methods=['POST'])
@require_auth
def logout():
    """
    用户登出接口
    
    响应:
        {
            "success": true,
            "message": "登出成功"
        }
    """
    try:
        # 实际应用中可以在这里撤销token或记录登出日志
        # 目前只返回成功响应，客户端需要删除本地存储的token
        
        return jsonify({
            'success': True,
            'message': '登出成功'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'登出失败: {str(e)}'
        }), 500
