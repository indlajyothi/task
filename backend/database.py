
import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME", "task")

client = None
db = None


def connect_database():
    global client, db

    if not MONGO_URI:
        print("ERROR: MONGO_URI is missing in the .env file.")
        return False

    try:
        client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=15000,
    connectTimeoutMS=15000
)

        # Check whether MongoDB Atlas is reachable
        client.admin.command("ping")

        db = client[DATABASE_NAME]

        print("MongoDB Atlas connected successfully!")
        print("Database:", DATABASE_NAME)

        return True

    except (ConnectionFailure, ServerSelectionTimeoutError) as error:
        print("MongoDB connection failed:", error)
        client = None
        db = None
        return False

    except Exception as error:
        print("Database error:", error)
        client = None
        db = None
        return False


def get_database():
    if db is None:
        raise RuntimeError(
            "Database is not connected. Call connect_database() first."
        )

    return db
