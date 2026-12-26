
from flask import Blueprint, request, jsonify
from database import get_database
from bson import ObjectId
from datetime import datetime, timezone
from dotenv import load_dotenv
from pymongo import ReturnDocument
import jwt
import os

load_dotenv()

progress_bp = Blueprint("progress", __name__)

SECRET_KEY = os.getenv(
    "SECRET_KEY",
    "development-secret-change-me"
)

PASSING_SCORE = 75
XP_PER_TASK = 100
TOTAL_TASKS = 3


def get_current_user():
    token = request.headers.get(
        "Authorization", ""
    ).replace("Bearer ", "")

    if not token:
        return None

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=["HS256"]
        )
        return payload.get("user_id")

    except jwt.InvalidTokenError:
        return None


def record_task_evaluation(
    user_id,
    task_number,
    score,
    industry,
    company
):
    if not 1 <= int(task_number) <= TOTAL_TASKS:
        raise ValueError("Invalid task number.")

    if not industry or not company:
        raise ValueError("Industry and company are required.")

    db = get_database()

    progress_collection = db["task_progress"]

    progress_collection.create_index(
        [
            ("user_id", 1),
            ("industry", 1),
            ("company", 1)
        ],
        unique=True
    )

    progress_filter = {
        "user_id": user_id,
        "industry": industry,
        "company": company
    }

    progress = progress_collection.find_one(
        progress_filter
    )

    if not progress:
        progress = {
            "user_id": user_id,
            "industry": industry,
            "company": company,
            "completed_tasks": [],
            "unlocked_task": 1
        }

    unlocked_task = progress.get("unlocked_task", 1)

    if int(task_number) > unlocked_task:
        raise ValueError(
            "Complete the previous task first."
        )

    completed_tasks = progress.get(
        "completed_tasks", []
    )

    passed = float(score) >= PASSING_SCORE
    xp_awarded = 0

    if passed and int(task_number) not in completed_tasks:
        completed_tasks.append(int(task_number))
        xp_awarded = XP_PER_TASK

    new_unlocked_task = unlocked_task

    if passed:
        new_unlocked_task = max(
            unlocked_task,
            min(int(task_number) + 1, TOTAL_TASKS)
        )

    progress_collection.update_one(
        progress_filter,
        {
            "$set": {
                "completed_tasks": completed_tasks,
                "unlocked_task": new_unlocked_task,
                "updated_at": datetime.now(timezone.utc)
            }
        },
        upsert=True
    )

    users = db["users"]

    if xp_awarded > 0:
        users.update_one(
            {"_id": ObjectId(user_id)},
            {"$inc": {"xp": xp_awarded}}
        )

    user = users.find_one(
        {"_id": ObjectId(user_id)},
        {"xp": 1}
    )

    total_xp = user.get("xp", 0) if user else 0
    level = (total_xp // 500) + 1

    users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {"level": level}}
    )

    db["evaluations"].insert_one({
        "user_id": user_id,
        "industry": industry,
        "company": company,
        "task_number": int(task_number),
        "score": float(score),
        "passed": passed,
        "xp_awarded": xp_awarded,
        "created_at": datetime.now(timezone.utc)
    })

    return {
        "passed": passed,
        "passing_score": PASSING_SCORE,
        "xp_awarded": xp_awarded,
        "total_xp": total_xp,
        "level": level,
        "completed_tasks": completed_tasks,
        "unlocked_task": new_unlocked_task,
        "total_tasks": TOTAL_TASKS
    }


@progress_bp.route("/status", methods=["GET"])
def get_progress():

    user_id = get_current_user()

    if not user_id:
        return jsonify({
            "success": False,
            "message": "Please login again."
        }), 401

    industry = request.args.get("industry", "")
    company = request.args.get("company", "")

    if not industry or not company:
        return jsonify({
            "success": False,
            "message": "Industry and company are required."
        }), 400

    db = get_database()

    progress = db["task_progress"].find_one({
        "user_id": user_id,
        "industry": industry,
        "company": company
    })

    if not progress:
        progress = {}

    user = db["users"].find_one(
        {"_id": ObjectId(user_id)},
        {"xp": 1, "level": 1}
    )

    return jsonify({
        "success": True,
        "completed_tasks": progress.get(
            "completed_tasks", []
        ),
        "unlocked_task": progress.get(
            "unlocked_task", 1
        ),
        "total_xp": user.get("xp", 0) if user else 0,
        "level": user.get("level", 1) if user else 1,
        "passing_score": PASSING_SCORE,
        "total_tasks": TOTAL_TASKS
    }), 200
