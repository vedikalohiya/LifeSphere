from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from database import get_database
from datetime import datetime, timedelta
from typing import List, Optional
from .auth import get_current_user

router = APIRouter()

class HabitLog(BaseModel):
    sleep: float
    water: int
    screenTime: float
    activity: int
    steps: int
    exercise: int
    meditation: int = 0
    calories: int = 0

@router.post("/log")
async def log_habit(habit: HabitLog, current_user: dict = Depends(get_current_user)):
    """Log daily habits with real data"""
    db = get_database()
    user_id = str(current_user["_id"])
    today = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0).isoformat()
    
    habit_data = habit.dict()
    habit_data["user_id"] = user_id
    habit_data["date"] = today
    habit_data["timestamp"] = datetime.now().isoformat()
    
    # Check if already logged today
    existing = await db.habit_logs.find_one({
        "user_id": user_id,
        "date": today
    })
    
    if existing:
        # Update existing log
        await db.habit_logs.update_one(
            {"_id": existing["_id"]},
            {"$set": habit_data}
        )
        message = "Habits updated for today"
    else:
        # Create new log
        await db.habit_logs.insert_one(habit_data)
        message = "Habits logged for today"
    
    return {"message": message, "date": today}

@router.get("/logs/today")
async def get_today_log(current_user: dict = Depends(get_current_user)):
    """Get today's habit log"""
    db = get_database()
    user_id = str(current_user["_id"])
    today = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0).isoformat()
    
    log = await db.habit_logs.find_one({
        "user_id": user_id,
        "date": today
    })
    
    if log:
        log.pop("_id", None)
        log.pop("user_id", None)
        log.pop("date", None)
        log.pop("timestamp", None)
        return {"log": log}
    
    return {"log": None}

@router.get("/week")
async def get_week_data(current_user: dict = Depends(get_current_user)):
    """Get last 7 days of habit data"""
    db = get_database()
    user_id = str(current_user["_id"])
    
    # Get last 7 days
    days = []
    week_data = []
    
    for i in range(6, -1, -1):
        date = (datetime.now() - timedelta(days=i)).replace(hour=0, minute=0, second=0, microsecond=0)
        date_str = date.isoformat()
        
        log = await db.habit_logs.find_one({
            "user_id": user_id,
            "date": date_str
        })
        
        day_name = date.strftime("%a")
        
        if log:
            week_data.append({
                "day": day_name,
                "sleep": log.get("sleep", 0),
                "water": log.get("water", 0),
                "activity": log.get("exercise", 0) + log.get("activity", 0),
                "meditation": log.get("meditation", 0),
                "calories": log.get("calories", 0),
                "steps": log.get("steps", 0)
            })
        else:
            week_data.append({
                "day": day_name,
                "sleep": 0,
                "water": 0,
                "activity": 0,
                "meditation": 0,
                "calories": 0,
                "steps": 0
            })
    
    return {"weekData": week_data}

@router.get("/goals")
async def get_goals(current_user: dict = Depends(get_current_user)):
    """Get user's habit goals"""
    db = get_database()
    user_id = str(current_user["_id"])
    
    goals = await db.habit_goals.find_one({"user_id": user_id})
    
    if goals:
        goals.pop("_id", None)
        goals.pop("user_id", None)
        return {"goals": goals}
    
    # Return defaults
    return {
        "goals": {
            "sleep": 8,
            "water": 8,
            "screenTime": 4,
            "steps": 10000,
            "exercise": 30
        }
    }
