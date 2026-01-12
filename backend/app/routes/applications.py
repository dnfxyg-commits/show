"""
入驻申请路由模块
处理企业入驻申请相关的API请求
"""
from flask import Blueprint, jsonify, request
from app.database import get_supabase
from app.utils import validate_phone, validate_email, validate_url, validate_required_fields, sanitize_string

applications_bp = Blueprint('applications', __name__)

@applications_bp.route('', methods=['POST'])
def create_application():
    """
    提交入驻申请
    
    Request Body:
        company_name: 企业全称
        website: 公司官网（可选）
        category: 业务类别
        contact_name: 联系人姓名
        contact_phone: 联系电话
        contact_email: 联系邮箱
        exhibit_type: 展示需求
        description: 企业简介（可选）
        
    Returns:
        JSON: 创建结果
    """
    try:
        data = request.get_json()
        
        # 验证必需字段
        required_fields = [
            'company_name', 'category', 'contact_name',
            'contact_phone', 'contact_email', 'exhibit_type'
        ]
        is_valid, error_msg = validate_required_fields(data, required_fields)
        
        if not is_valid:
            return jsonify({
                'success': False,
                'error': error_msg
            }), 400
        
        # 验证手机号
        if not validate_phone(data['contact_phone']):
            return jsonify({
                'success': False,
                'error': '联系电话格式不正确'
            }), 400
        
        # 验证邮箱
        if not validate_email(data['contact_email']):
            return jsonify({
                'success': False,
                'error': '邮箱格式不正确'
            }), 400
        
        # 验证网址（如果提供）
        if 'website' in data and data['website']:
            if not validate_url(data['website']):
                return jsonify({
                    'success': False,
                    'error': '网址格式不正确'
                }), 400
        
        # 清理字符串数据
        data['company_name'] = sanitize_string(data['company_name'], 100)
        data['contact_name'] = sanitize_string(data['contact_name'], 50)
        if 'description' in data:
            data['description'] = sanitize_string(data['description'], 1000)
        
        # 设置默认状态
        data['status'] = 'pending'
        
        supabase = get_supabase()
        response = supabase.table('join_applications').insert(data).execute()
        
        return jsonify({
            'success': True,
            'data': response.data[0],
            'message': '申请提交成功'
        }), 201
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@applications_bp.route('/<application_id>', methods=['GET'])
def get_application(application_id):
    """
    查询申请状态
    
    Args:
        application_id: 申请ID
        
    Returns:
        JSON: 申请详情
    """
    try:
        supabase = get_supabase()
        
        response = supabase.table('join_applications')\
            .select('*')\
            .eq('id', application_id)\
            .execute()
        
        if not response.data:
            return jsonify({
                'success': False,
                'error': '申请记录不存在'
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
