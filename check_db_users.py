import os
import sys
from dotenv import load_dotenv

# Add local libs to path to support patched dependencies
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend', 'libs'))

from supabase import create_client

print("Loading .env...")
# Load .env from backend directory
load_dotenv(os.path.join('backend', '.env'))

url = os.environ.get("SUPABASE_URL")
key = os.environ.get("SUPABASE_KEY")
print(f"URL: {url}")
print(f"Key Found: {'Yes' if key else 'No'}")

if not url or not key:
    print("Error: SUPABASE_URL or SUPABASE_KEY not found in .env")
    sys.exit(1)

print("Creating Supabase client...")
supabase = create_client(url, key)
print("Client created.")

def check_users():
    try:
        response = supabase.table('users').select('*').execute()
        print(f"Found {len(response.data)} users:")
        for user in response.data:
            print(f"ID: {user.get('id')}")
            print(f"Username: {user.get('username')}")
            print(f"Email: {user.get('email')}")
            print(f"Role: {user.get('role')}")
            print(f"Is Active: {user.get('is_active')}")
            print(f"Password Hash: {user.get('password_hash')}")
            print("-" * 20)
    except Exception as e:
        print(f"Error querying users: {e}")

if __name__ == "__main__":
    check_users()
