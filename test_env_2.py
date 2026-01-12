import sys
import os

print("Starting diagnostic script...", flush=True)

try:
    print("Python version:", sys.version, flush=True)
    print("Current directory:", os.getcwd(), flush=True)

    libs_path = os.path.join(os.getcwd(), 'backend', 'libs')
    print("Adding to sys.path:", libs_path, flush=True)
    sys.path.insert(0, libs_path)

    print("Attempting to import dotenv...", flush=True)
    import dotenv
    print("dotenv imported successfully", flush=True)

    print("Attempting to import supabase...", flush=True)
    import supabase
    print("supabase imported successfully", flush=True)

    env_path = os.path.join(os.getcwd(), 'backend', '.env')
    print("Checking .env existence at:", env_path, flush=True)
    print("Exists:", os.path.exists(env_path), flush=True)

except Exception as e:
    print(f"ERROR: {e}", flush=True)
    import traceback
    traceback.print_exc()
except:
    print("An unknown error occurred", flush=True)
    import traceback
    traceback.print_exc()
