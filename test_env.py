try:
    import os
    import sys

    print("Python version:", sys.version)
    print("Current directory:", os.getcwd())

    libs_path = os.path.join(os.getcwd(), 'backend', 'libs')
    print("Adding to sys.path:", libs_path)
    sys.path.insert(0, libs_path)

    try:
        import dotenv
        print("dotenv imported successfully")
    except Exception as e:
        print(f"Could not import dotenv: {e}")

    try:
        import supabase
        print("supabase imported successfully")
    except Exception as e:
        print(f"Could not import supabase: {e}")

    env_path = os.path.join(os.getcwd(), 'backend', '.env')
    print("Checking .env existence at:", env_path)
    print("Exists:", os.path.exists(env_path))

except Exception as e:
    print(f"FATAL ERROR: {e}")
    import traceback
    traceback.print_exc()

