"""
Supabase Storage工具模块
提供文件上传、删除等存储功能
"""
import os
import uuid
from typing import Tuple, Optional
from werkzeug.utils import secure_filename
from app.database import get_supabase

# 存储桶名称
BUCKET_NAME = 'website-images'

# 允许的图片类型
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
ALLOWED_MIME_TYPES = {
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp'
}

# 文件大小限制 (5MB)
MAX_FILE_SIZE = 5 * 1024 * 1024

def allowed_file(filename: str) -> bool:
    """
    检查文件扩展名是否允许
    
    Args:
        filename: 文件名
        
    Returns:
        bool: 是否允许
    """
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def get_file_extension(filename: str) -> str:
    """
    获取文件扩展名
    
    Args:
        filename: 文件名
        
    Returns:
        str: 扩展名（小写）
    """
    return filename.rsplit('.', 1)[1].lower() if '.' in filename else ''

def generate_unique_filename(original_filename: str, category: str = 'general') -> Tuple[str, str]:
    """
    生成唯一的文件名和存储路径
    
    Args:
        original_filename: 原始文件名
        category: 文件分类
        
    Returns:
        tuple: (唯一文件名, 存储路径)
    """
    ext = get_file_extension(original_filename)
    unique_id = str(uuid.uuid4())
    new_filename = f"{unique_id}.{ext}"
    storage_path = f"{category}/{new_filename}"
    
    return new_filename, storage_path

def upload_file(file_data: bytes, filename: str, category: str = 'general') -> Tuple[bool, Optional[str], Optional[str]]:
    """
    上传文件到Supabase Storage
    
    Args:
        file_data: 文件二进制数据
        filename: 原始文件名
        category: 文件分类
        
    Returns:
        tuple: (是否成功, 存储路径, 公开URL)
    """
    try:
        # 验证文件扩展名
        if not allowed_file(filename):
            return False, None, "不支持的文件类型"
        
        # 生成唯一文件名
        unique_filename, storage_path = generate_unique_filename(filename, category)
        
        # 获取Supabase客户端
        supabase = get_supabase()
        
        # 上传文件
        response = supabase.storage.from_(BUCKET_NAME).upload(
            storage_path,
            file_data,
            file_options={"content-type": f"image/{get_file_extension(filename)}"}
        )
        
        # 获取公开URL
        public_url = supabase.storage.from_(BUCKET_NAME).get_public_url(storage_path)
        
        return True, storage_path, public_url
        
    except Exception as e:
        return False, None, str(e)

def delete_file(storage_path: str) -> Tuple[bool, Optional[str]]:
    """
    从Supabase Storage删除文件
    
    Args:
        storage_path: 存储路径
        
    Returns:
        tuple: (是否成功, 错误消息)
    """
    try:
        supabase = get_supabase()
        supabase.storage.from_(BUCKET_NAME).remove([storage_path])
        return True, None
        
    except Exception as e:
        return False, str(e)

def get_public_url(storage_path: str) -> str:
    """
    获取文件的公开访问URL
    
    Args:
        storage_path: 存储路径
        
    Returns:
        str: 公开URL
    """
    supabase = get_supabase()
    return supabase.storage.from_(BUCKET_NAME).get_public_url(storage_path)
