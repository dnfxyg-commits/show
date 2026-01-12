import http.client
import json

def test_login():
    conn = http.client.HTTPConnection("localhost", 5000)
    payload = json.dumps({
        "username": "admin",
        "password": "admin123"
    })
    headers = {
        'Content-Type': "application/json"
    }
    
    print("Testing login at http://localhost:5000/api/auth/login...")
    try:
        conn.request("POST", "/api/auth/login", payload, headers)
        res = conn.getresponse()
        data = res.read()
        
        status_code = res.status
        response_body = json.loads(data.decode("utf-8"))
        
        print(f"Status Code: {status_code}")
        print("Response Body:", response_body)
        
        if status_code == 200 and response_body.get('success'):
            print("Login successful!")
        else:
            print(f"Login failed: {response_body.get('error', 'Unknown error')}")
            
    except Exception as e:
        print(f"Error during login request: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    test_login()
