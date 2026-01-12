"""
新闻路由模块
处理新闻相关的API请求
"""
from flask import Blueprint, jsonify, request
from app.database import get_supabase

news_bp = Blueprint('news', __name__)

@news_bp.route('', methods=['GET'])
def get_news_list():
    """
    获取新闻列表
    
    Query Params:
        category: 新闻分类（可选）
        limit: 返回数量限制（可选）
        
    Returns:
        JSON: 新闻列表
    """
    try:
        supabase = get_supabase()
        
        # 构建查询
        query = supabase.table('news').select('*')
        
        # 分类筛选
        category = request.args.get('category')
        if category:
            query = query.eq('category', category)
        
        # 数量限制
        limit = request.args.get('limit', type=int)
        if limit:
            query = query.limit(limit)
        
        # 按日期降序排列
        query = query.order('date', desc=True)
        
        response = query.execute()
        
        return jsonify({
            'success': True,
            'data': response.data
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@news_bp.route('/<news_id>', methods=['GET'])
def get_news_detail(news_id):
    """
    获取新闻详情
    
    Args:
        news_id: 新闻ID
        
    Returns:
        JSON: 新闻详情
    """
    try:
        supabase = get_supabase()
        
        response = supabase.table('news')\
            .select('*')\
            .eq('id', news_id)\
            .execute()
        
        if not response.data:
            return jsonify({
                'success': False,
                'error': '新闻不存在'
            }), 404
        
        return jsonify({
            'success': True,
            'data': response.data[0]
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@news_bp.route('', methods=['POST'])
def create_news():
    """
    创建新闻（管理员功能）
    
    Returns:
        JSON: 创建结果
    """
    try:
        data = request.get_json()
        supabase = get_supabase()
        
        response = supabase.table('news').insert(data).execute()
        
        return jsonify({
            'success': True,
            'data': response.data[0]
        }), 201
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
