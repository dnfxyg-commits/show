import os
import sys
from dotenv import load_dotenv
import bcrypt

# Add local libs to path to support patched dependencies
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend', 'libs'))

from supabase import create_client

# Load .env from backend directory
load_dotenv(os.path.join('backend', '.env'))

url = os.environ.get("SUPABASE_URL")
key = os.environ.get("SUPABASE_KEY")

if not url or not key:
    print("Error: SUPABASE_URL or SUPABASE_KEY not found in .env")
    sys.exit(1)

supabase = create_client(url, key)

def update_password():
    password = "admin123"
    salt = bcrypt.gensalt()
    new_hash = bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')
    
    print(f"Updating admin password to hash: {new_hash}")
    
    try:
        response = supabase.table('users').update({
            'password_hash': new_hash
        }).eq('username', 'admin').execute()
        
        print("Update response:", response.data)
        if response.data:
            print("Successfully updated admin password.")
        else:
            print("No user found with username 'admin'.")
    except Exception as e:
        print(f"Error updating password: {e}")

if __name__ == "__main__":
    update_password()
