
import sys
import os

# Set lib path
lib_path = os.path.join(os.getcwd(), 'backend', 'libs')
sys.path.insert(0, lib_path)

import bcrypt

password = 'admin123'
salt = bcrypt.gensalt()
hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
print(f"New Hash: {hashed.decode('utf-8')}")
