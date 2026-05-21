"""
UIForge AI — Auth Routes
POST /api/auth/register
POST /api/auth/login
POST /api/auth/google
GET  /api/auth/me
"""

from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
import re

auth_bp = Blueprint("auth", __name__)

EMAIL_RE = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    full_name = data.get("full_name", "").strip()
    
    if not email or not EMAIL_RE.match(email):
        return jsonify({"error": "Invalid email"}), 400
    if len(password) < 8:
        return jsonify({"error": "Password must be 8+ characters"}), 400
    
    # TODO: Check if user exists, create in DB
    # user = User(email=email, password_hash=generate_password_hash(password), full_name=full_name)
    # db.session.add(user)
    
    access_token = create_access_token(identity="new-user-id")
    
    return jsonify({
        "success": True,
        "token": access_token,
        "user": {"email": email, "full_name": full_name, "plan": "free"}
    })


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    
    # TODO: Fetch user from DB, verify password
    # user = User.query.filter_by(email=email).first()
    # if not user or not check_password_hash(user.password_hash, password):
    #     return jsonify({"error": "Invalid credentials"}), 401
    
    access_token = create_access_token(identity="user-id-here")
    
    return jsonify({
        "success": True,
        "token": access_token,
        "user": {"email": email, "plan": "free"}
    })


@auth_bp.route("/google", methods=["POST"])
def google_auth():
    """Exchange Google OAuth token for UIForge JWT."""
    data = request.get_json()
    google_token = data.get("token")
    
    # TODO: Verify with Google, create/find user
    # import google.oauth2.id_token
    # idinfo = google.oauth2.id_token.verify_oauth2_token(google_token, ...)
    
    access_token = create_access_token(identity="google-user-id")
    return jsonify({"success": True, "token": access_token})


@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def me():
    user_id = get_jwt_identity()
    # TODO: Fetch from DB
    return jsonify({
        "id": user_id,
        "email": "user@example.com",
        "full_name": "Test User",
        "plan": "free",
        "generations_today": 2,
        "daily_limit": 5
    })
