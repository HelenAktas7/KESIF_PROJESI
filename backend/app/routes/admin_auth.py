from flask import Blueprint, request, jsonify
from app.services.auth_services import authenticate, create_token, hash_password
from app.database.connection import get_session
from app.models.user import User
from app.utils.auth_middleware import admin_required

bp = Blueprint("admin_auth", __name__)

@bp.route("/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    session = get_session()
    try:
        exists = session.query(User).filter_by(username=username).first()
        if exists:
            return jsonify({"success": False, "message": "User already exists"}), 400

        hashed = hash_password(password)
        user = User(
    username=username,
    password_hash=hashed,
    role="admin" 
)

        session.add(user)
        session.commit()

        return jsonify({"success": True, "message": "Admin registered"}), 201

    finally:
        session.close()


@bp.route("/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    user = authenticate(username, password)
    if not user:
        return jsonify({"success": False, "message": "Invalid credentials"}), 401

    token = create_token(user)
    return jsonify({"success": True, "token": token}), 200

@bp.route("/me", methods=["GET"])
@admin_required
def admin_me():
    return jsonify({
        "success": True,
        "user": request.admin
    }), 200
