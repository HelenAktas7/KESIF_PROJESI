from flask import request, jsonify
import jwt
from functools import wraps
from app.config import SECRET_KEY

def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if request.method == "OPTIONS":
            return "", 200
        auth_header = request.headers.get("Authorization")
        

        if not auth_header or not auth_header.startswith("Bearer "):
            return jsonify({"success": False, "message": "Unauthorized"}), 401

        token = auth_header.split(" ")[1]

        try:
            decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
            if decoded.get("role") != "admin":
                return jsonify({"success": False, "message": "Forbidden"}), 403

            request.admin = decoded
        except Exception:
            return jsonify({"success": False, "message": "Invalid or expired token"}), 401

        return fn(*args, **kwargs)

    return wrapper
