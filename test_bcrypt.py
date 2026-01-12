import bcrypt
import sys

password = "admin123"
# Current hash in DB: /NyEYo73vwjFWm1L7m9Mwub5c.G

print(f"Testing password: {password}")

# Generate a new bcrypt hash
salt = bcrypt.gensalt()
new_hash = bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

print(f"New bcrypt hash example: {new_hash}")
print(f"Current DB hash: /NyEYo73vwjFWm1L7m9Mwub5c.G")

if new_hash.startswith('$2b$'):
    print("New hash starts with $2b$ as expected.")
else:
    print(f"New hash starts with: {new_hash[:4]}")

# Check if the DB hash is even valid (it probably isn't)
try:
    if bcrypt.checkpw(password.encode('utf-8'), "/NyEYo73vwjFWm1L7m9Mwub5c.G".encode('utf-8')):
        print("Bcrypt check passed (unexpected!)")
    else:
        print("Bcrypt check failed.")
except Exception as e:
    print(f"Bcrypt check error: {e}")
