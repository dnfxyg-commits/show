"""
企业路由模块
处理企业相关的API请求
"""
from flask import Blueprint, jsonify, request
from app.database import get_supabase

enterprises_bp = Blueprint('enterprises', __name__)

@enterprises_bp.route('', methods=['GET'])
def get_enterprises():
    """
    获取企业列表
    
    Returns:
        JSON: 企业列表
    """
    try:
        supabase = get_supabase()
        
        # 查询企业列表
        response = supabase.table('enterprises').select('*').execute()
        
        # 获取每个企业的产品
        enterprises = response.data
        for enterprise in enterprises:
            products_response = supabase.table('products')\
                .select('*')\
                .eq('enterprise_id', enterprise['id'])\
                .execute()
            enterprise['products'] = products_response.data
        
        return jsonify({
            'success': True,
            'data': enterprises
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@enterprises_bp.route('/<enterprise_id>', methods=['GET'])
def get_enterprise(enterprise_id):
    """
    获取单个企业详情
    
    Args:
        enterprise_id: 企业ID
        
    Returns:
        JSON: 企业详情
    """
    try:
        supabase = get_supabase()
        
        # 查询企业信息
        response = supabase.table('enterprises')\
            .select('*')\
            .eq('id', enterprise_id)\
            .execute()
        
        if not response.data:
            return jsonify({
                'success': False,
                'error': '企业不存在'
            }), 404
        
        enterprise = response.data[0]
        
        # 获取企业产品
        products_response = supabase.table('products')\
            .select('*')\
            .eq('enterprise_id', enterprise_id)\
            .execute()
        
        enterprise['products'] = products_response.data
        
        return jsonify({
            'success': True,
            'data': enterprise
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@enterprises_bp.route('', methods=['POST'])
def create_enterprise():
    """
    创建新企业（管理员功能）
    
    Returns:
        JSON: 创建结果
    """
    try:
        data = request.get_json()
        supabase = get_supabase()
        
        # 提取产品数据
        products = data.pop('products', [])
        
        # 插入企业数据
        enterprise_response = supabase.table('enterprises').insert(data).execute()
        enterprise = enterprise_response.data[0]
        
        # 插入产品数据
        if products:
            for product in products:
                product['enterprise_id'] = enterprise['id']
            supabase.table('products').insert(products).execute()
        
        return jsonify({
            'success': True,
            'data': enterprise
        }), 201
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
