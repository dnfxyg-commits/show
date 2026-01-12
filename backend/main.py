"""
应用主入口文件
启动Flask服务器
"""
import sys
import os
# Add local libs to path to support patched dependencies
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'libs'))

from app import create_app
from app.config import Config

# 创建应用实例
app = create_app()

if __name__ == '__main__':
    print("="*50)
    print(" [INFO] 虹桥低空经济展贸中心后端服务启动中...")
    print("="*50)
    print(f" [ENV] 运行环境: {Config.FLASK_ENV}")
    print(f" [URL] 服务地址: http://localhost:{Config.FLASK_PORT}")
    print(f" [DOC] API文档: http://localhost:{Config.FLASK_PORT}/")
    print("="*50 + "\n")
    
    # 启动Flask应用
    app.run(
        host='0.0.0.0',
        port=Config.FLASK_PORT,
        debug=Config.FLASK_DEBUG
    )
