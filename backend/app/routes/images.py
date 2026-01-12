"""
图片管理路由模块
处理图片上传、删除等API请求
"""
from flask import Blueprint, jsonify, request
from app.database import get_supabase
from app.utils import upload_file, delete_file, allowed_file

images_bp = Blueprint('images', __name__)

@images_bp.route('/upload', methods=['POST'])
def upload_image():
    """
    上传图片
    
    Form Data:
        file: 图片文件
        category: 图片分类（可选，默认为general）
        related_id: 关联对象ID（可选）
        
    Returns:
        JSON: 上传结果
    """
    try:
        # 检查文件是否存在
        if 'file' not in request.files:
            return jsonify({
                'success': False,
                'error': '没有选择文件'
            }), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': '文件名为空'
            }), 400
        
        # 验证文件类型
        if not allowed_file(file.filename):
            return jsonify({
                'success': False,
                'error': '不支持的文件类型，请上传PNG、JPG、GIF或WebP格式图片'
            }), 400
        
        # 获取分类和关联ID
        category = request.form.get('category', 'general')
        related_id = request.form.get('related_id', '')
        
        # 读取文件数据
        file_data = file.read()
        file_size = len(file_data)
        
        # 检查文件大小
        MAX_SIZE = 5 * 1024 * 1024  # 5MB
        if file_size > MAX_SIZE:
            return jsonify({
                'success': False,
                'error': '文件大小超过5MB限制'
            }), 400
        
        # 上传文件到Supabase Storage
        success, storage_path, result = upload_file(file_data, file.filename, category)
        
        if not success:
            return jsonify({
                'success': False,
                'error': f'上传失败: {result}'
            }), 500
        
        public_url = result
        
        # 保存图片元数据到数据库
        supabase = get_supabase()
        image_data = {
            'filename': file.filename,
            'storage_path': storage_path,
            'url': public_url,
            'category': category,
            'related_id': related_id if related_id else None,
            'size': file_size,
            'mime_type': file.content_type
        }
        
        response = supabase.table('images').insert(image_data).execute()
        
        return jsonify({
            'success': True,
            'data': response.data[0],
            'message': '图片上传成功'
        }), 201
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@images_bp.route('', methods=['GET'])
def get_images():
    """
    获取图片列表
    
    Query Params:
        category: 图片分类筛选（可选）
        limit: 返回数量限制（可选）
        
    Returns:
        JSON: 图片列表
    """
    try:
        supabase = get_supabase()
        
        # 构建查询
        query = supabase.table('images').select('*')
        
        # 分类筛选
        category = request.args.get('category')
        if category:
            query = query.eq('category', category)
        
        # 数量限制
        limit = request.args.get('limit', type=int)
        if limit:
            query = query.limit(limit)
        
        # 按创建时间降序排列
        query = query.order('created_at', desc=True)
        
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

@images_bp.route('/<image_id>', methods=['GET'])
def get_image(image_id):
    """
    获取图片详情
    
    Args:
        image_id: 图片ID
        
    Returns:
        JSON: 图片详情
    """
    try:
        supabase = get_supabase()
        
        response = supabase.table('images')\
            .select('*')\
            .eq('id', image_id)\
            .execute()
        
        if not response.data:
            return jsonify({
                'success': False,
                'error': '图片不存在'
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

@images_bp.route('/<image_id>', methods=['DELETE'])
def delete_image(image_id):
    """
    删除图片
    
    Args:
        image_id: 图片ID
        
    Returns:
        JSON: 删除结果
    """
    try:
        supabase = get_supabase()
        
        # 获取图片信息
        response = supabase.table('images')\
            .select('*')\
            .eq('id', image_id)\
            .execute()
        
        if not response.data:
            return jsonify({
                'success': False,
                'error': '图片不存在'
            }), 404
        
        image = response.data[0]
        
        # 从Storage删除文件
        success, error = delete_file(image['storage_path'])
        
        if not success:
            return jsonify({
                'success': False,
                'error': f'删除文件失败: {error}'
            }), 500
        
        # 从数据库删除记录
        supabase.table('images').delete().eq('id', image_id).execute()
        
        return jsonify({
            'success': True,
            'message': '图片删除成功'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
