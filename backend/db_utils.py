"""
Database Utilities for LifeSphere
"""

from datetime import datetime, timedelta
from typing import List, Dict, Optional
from database import get_collection
from bson import ObjectId

class HabitRepository:
    """Repository for habit-related database operations"""
    
    @staticmethod
    async def create_habit_log(user_id: str, habit_data: Dict) -> str:
        """Create a new habit log"""
        collection = get_collection("habits")
        habit_data["user_id"] = user_id
        habit_data["created_at"] = datetime.utcnow()
        result = await collection.insert_one(habit_data)
        return str(result.inserted_id)
    
    @staticmethod
    async def get_user_habits(user_id: str, days: int = 30) -> List[Dict]:
        """Get habit logs for a user"""
        collection = get_collection("habits")
        start_date = datetime.utcnow() - timedelta(days=days)
        
        cursor = collection.find({
            "user_id": user_id,
            "created_at": {"$gte": start_date}
        }).sort("created_at", -1)
        
        habits = await cursor.to_list(length=1000)
        for habit in habits:
            habit["_id"] = str(habit["_id"])
        
        return habits

class WellnessRepository:
    """Repository for wellness-related database operations"""
    
    @staticmethod
    async def create_mood_log(user_id: str, mood_data: Dict) -> str:
        """Create a new mood log"""
        collection = get_collection("wellness")
        mood_data["user_id"] = user_id
        mood_data["created_at"] = datetime.utcnow()
        result = await collection.insert_one(mood_data)
        return str(result.inserted_id)
    
    @staticmethod
    async def get_user_moods(user_id: str, days: int = 30) -> List[Dict]:
        """Get mood logs for a user"""
        collection = get_collection("wellness")
        start_date = datetime.utcnow() - timedelta(days=days)
        
        cursor = collection.find({
            "user_id": user_id,
            "created_at": {"$gte": start_date}
        }).sort("created_at", -1)
        
        moods = await cursor.to_list(length=1000)
        for mood in moods:
            mood["_id"] = str(mood["_id"])
        
        return moods

class CommunityRepository:
    """Repository for community-related database operations"""
    
    @staticmethod
    async def create_post(post_data: Dict) -> str:
        """Create a new community post"""
        collection = get_collection("community")
        post_data["created_at"] = datetime.utcnow()
        post_data["upvotes"] = 0
        post_data["flagged"] = False
        result = await collection.insert_one(post_data)
        return str(result.inserted_id)
    
    @staticmethod
    async def get_posts_by_room(room: str, limit: int = 50) -> List[Dict]:
        """Get posts from a specific room"""
        collection = get_collection("community")
        
        cursor = collection.find({
            "room": room,
            "flagged": False
        }).sort("created_at", -1).limit(limit)
        
        posts = await cursor.to_list(length=limit)
        for post in posts:
            post["_id"] = str(post["_id"])
        
        return posts
    
    @staticmethod
    async def upvote_post(post_id: str) -> bool:
        """Upvote a post"""
        collection = get_collection("community")
        result = await collection.update_one(
            {"_id": ObjectId(post_id)},
            {"$inc": {"upvotes": 1}}
        )
        return result.modified_count > 0

class InsightRepository:
    """Repository for AI insights"""
    
    @staticmethod
    async def save_insight(user_id: str, insight_data: Dict) -> str:
        """Save an AI-generated insight"""
        collection = get_collection("insights")
        insight_data["user_id"] = user_id
        insight_data["created_at"] = datetime.utcnow()
        result = await collection.insert_one(insight_data)
        return str(result.inserted_id)
    
    @staticmethod
    async def get_user_insights(user_id: str, limit: int = 10) -> List[Dict]:
        """Get recent insights for a user"""
        collection = get_collection("insights")
        
        cursor = collection.find({
            "user_id": user_id
        }).sort("created_at", -1).limit(limit)
        
        insights = await cursor.to_list(length=limit)
        for insight in insights:
            insight["_id"] = str(insight["_id"])
        
        return insights
