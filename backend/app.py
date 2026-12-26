
from dotenv import load_dotenv
load_dotenv()

import os
from flask import Flask, jsonify
from flask_cors import CORS

from database import connect_database, get_database
from auth import auth_bp
from agents import agents_bp
from progress import progress_bp


app = Flask(__name__)

app.config["SECRET_KEY"] = os.getenv(
    "SECRET_KEY",
    "development-secret-change-me"
)

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [
                "http://localhost:5500",
                "http://127.0.0.1:5500"
            ]
        }
    }
)

# Register API routes
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(agents_bp, url_prefix="/api/agents")
app.register_blueprint(progress_bp, url_prefix="/api/progress")


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "success": True,
        "message": "WorkSim AI Backend is running!"
    })


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "success": True,
        "message": "WorkSim AI API is healthy"
    })

# ===== WORKSIM AI LEADERBOARD API =====

@app.route("/api/leaderboard", methods=["GET"])
def leaderboard():
    try:
        db = get_database()

        users = db["users"].find(
            {},
            {
                "_id": 0,
                "name": 1,
                "xp": 1,
                "level": 1
            }
        ).sort("xp", -1).limit(20)

        leaderboard_data = []

        for rank, user in enumerate(users, start=1):
            leaderboard_data.append({
                "rank": rank,
                "name": user.get("name", "Player"),
                "xp": user.get("xp", 0),
                "level": user.get("level", 1)
            })

        return jsonify({
            "success": True,
            "leaderboard": leaderboard_data
        }), 200

    except Exception as error:
        print("Leaderboard error:", error)
        return jsonify({
            "success": False,
            "message": "Could not load leaderboard."
        }), 500
if __name__ == "__main__":
    if connect_database():
        print("MongoDB Atlas connected successfully!")
        print("WorkSim AI backend started!")

        port = int(os.environ.get("PORT", 5000))
        app.run(host="0.0.0.0", port=port, debug=False)
        
    else:
        print("MongoDB connection failed. Server not started.")
