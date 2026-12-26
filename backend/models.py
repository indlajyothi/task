
from database import get_database
from datetime import datetime, timezone
import bcrypt


def get_users_collection():
    db = get_database()
    users = db["users"]

    # Prevent duplicate email registrations
    users.create_index("email", unique=True)

    return users


def create_user(name, email, password, career_interest):

    users = get_users_collection()

    # Hash password before saving
    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    )

    user = {
        "name": name,
        "email": email.lower().strip(),
        "password": hashed_password.decode("utf-8"),
        "career_interest": career_interest,
        "created_at": datetime.now(timezone.utc),
        "xp": 0,
        "level": 1
    }

    result = users.insert_one(user)

    return str(result.inserted_id)


def find_user_by_email(email):

    users = get_users_collection()

    return users.find_one({
        "email": email.lower().strip()
    })


def verify_password(password, hashed_password):

    return bcrypt.checkpw(
        password.encode("utf-8"),
        hashed_password.encode("utf-8")
    )
