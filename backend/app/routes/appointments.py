"""
预约参观路由模块
处理预约参观相关的API请求
"""
from flask import Blueprint, jsonify, request
from app.database import get_supabase
from app.utils import validate_phone, validate_required_fields, sanitize_string

appointments_bp = Blueprint('appointments', __name__)

@appointments_bp.route('', methods=['POST'])
def create_appointment():
    """
    创建预约记录
    
    Request Body:
        name: 姓名
        phone: 联系电话
        company: 单位名称（可选）
        date: 预约日期
        time_slot: 预约时段
        purpose: 参观目的
        note: 特殊需求（可选）
        
    Returns:
        JSON: 创建结果
    """
    try:
        data = request.get_json()
        
        # 验证必需字段
        required_fields = ['name', 'phone', 'date', 'time_slot', 'purpose']
        is_valid, error_msg = validate_required_fields(data, required_fields)
        
        if not is_valid:
            return jsonify({
                'success': False,
                'error': error_msg
            }), 400
        
        # 验证手机号
        if not validate_phone(data['phone']):
            return jsonify({
                'success': False,
                'error': '手机号格式不正确'
            }), 400
        
        # 清理字符串数据
        data['name'] = sanitize_string(data['name'], 50)
        if 'company' in data:
            data['company'] = sanitize_string(data['company'], 100)
        if 'note' in data:
            data['note'] = sanitize_string(data['note'], 500)
        
        # 设置默认状态
        data['status'] = 'pending'
        
        supabase = get_supabase()
        response = supabase.table('appointments').insert(data).execute()
        
        return jsonify({
            'success': True,
            'data': response.data[0],
            'message': '预约提交成功'
        }), 201
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@appointments_bp.route('/<appointment_id>', methods=['GET'])
def get_appointment(appointment_id):
    """
    查询预约状态
    
    Args:
        appointment_id: 预约ID
        
    Returns:
        JSON: 预约详情
    """
    try:
        supabase = get_supabase()
        
        response = supabase.table('appointments')\
            .select('*')\
            .eq('id', appointment_id)\
            .execute()
        
        if not response.data:
            return jsonify({
                'success': False,
                'error': '预约记录不存在'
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
