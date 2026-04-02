import requests; print(requests.post("http://localhost:8000/api/chat", json={"message": "hello"}).json())
