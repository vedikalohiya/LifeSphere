from motor.motor_asyncio import AsyncIOMotorClient
from typing import Optional
import os
from dotenv import load_dotenv

load_dotenv()

class Database:
    client: Optional[AsyncIOMotorClient] = None
    
db = Database()

async def connect_db():
    """Connect to MongoDB"""
    db.client = AsyncIOMotorClient(os.getenv("MONGODB_URL"))
    print("Connected to MongoDB")

async def close_db():
    """Close MongoDB connection"""
    if db.client:
        db.client.close()
        print("Closed MongoDB connection")

def get_database():
    """Get database instance"""
    return db.client[os.getenv("DATABASE_NAME")]

def get_collection(name: str):
    """Get a specific collection"""
    database = get_database()
    return database[name]
