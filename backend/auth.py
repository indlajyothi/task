
from flask import Blueprint, request, jsonify
from models import create_user, find_user_by_email, verify_password
from pymongo.errors import DuplicateKeyError
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
import jwt
import os

load_dotenv()

auth_bp = Blueprint("auth", __name__)

SECRET_KEY = os.getenv("SECRET_KEY", "development-secret-change-me")


def generate_token(user_id):
    payload = {
        "user_id": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=1)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    career_interest = data.get("career_interest", "").strip()

    if not all([name, email, password, career_interest]):
        return jsonify({"success": False, "message": "Please fill all fields."}), 400

    if len(password) < 8:
        return jsonify({"success": False, "message": "Password must be at least 8 characters."}), 400

    try:
        user_id = create_user(name, email, password, career_interest)
        token = generate_token(user_id)

        return jsonify({
            "success": True,
            "message": "Registration successful!",
            "token": token,
            "user": {
                "id": user_id,
                "name": name,
                "email": email,
                "career_interest": career_interest
            }
        }), 201

    except DuplicateKeyError:
        return jsonify({"success": False, "message": "Email already registered."}), 409

    except Exception as error:
        print("Registration error:", error)
        return jsonify({"success": False, "message": "Registration failed."}), 500


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"success": False, "message": "Email and password are required."}), 400

    try:
        user = find_user_by_email(email)

        if not user or not verify_password(password, user["password"]):
            return jsonify({"success": False, "message": "Invalid email or password."}), 401

        token = generate_token(str(user["_id"]))

        return jsonify({
            "success": True,
            "message": "Login successful!",
            "token": token,
            "user": {
                "id": str(user["_id"]),
                "name": user["name"],
                "email": user["email"],
                "career_interest": user["career_interest"],
                "xp": user.get("xp", 0),
                "level": user.get("level", 1)
            }
        }), 200

    except Exception as error:
        print("Login error:", error)
        return jsonify({"success": False, "message": "Login failed."}), 500
