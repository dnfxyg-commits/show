"""
数据验证工具模块
提供通用的数据验证功能
"""
import re
from typing import Dict, Any, List

def validate_phone(phone: str) -> bool:
    """
    验证手机号格式
    
    Args:
        phone: 手机号字符串
        
    Returns:
        bool: 是否为有效手机号
    """
    pattern = r'^1[3-9]\d{9}$'
    return bool(re.match(pattern, phone))

def validate_email(email: str) -> bool:
    """
    验证邮箱格式
    
    Args:
        email: 邮箱字符串
        
    Returns:
        bool: 是否为有效邮箱
    """
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))

def validate_url(url: str) -> bool:
    """
    验证URL格式
    
    Args:
        url: URL字符串
        
    Returns:
        bool: 是否为有效URL
    """
    pattern = r'^https?://[^\s/$.?#].[^\s]*$'
    return bool(re.match(pattern, url))

def validate_required_fields(data: Dict[str, Any], required_fields: List[str]) -> tuple:
    """
    验证必需字段
    
    Args:
        data: 待验证的数据字典
        required_fields: 必需字段列表
        
    Returns:
        tuple: (是否有效, 错误消息)
    """
    missing = [field for field in required_fields if field not in data or not data[field]]
    
    if missing:
        return False, f"缺少必需字段: {', '.join(missing)}"
    
    return True, None

def sanitize_string(text: str, max_length: int = None) -> str:
    """
    清理字符串，移除多余空格
    
    Args:
        text: 待清理的字符串
        max_length: 最大长度限制
        
    Returns:
        str: 清理后的字符串
    """
    cleaned = ' '.join(text.split())
    
    if max_length and len(cleaned) > max_length:
        return cleaned[:max_length]
    
    return cleaned
