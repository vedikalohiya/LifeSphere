from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from database import get_database
from datetime import datetime, timedelta
from .auth import get_current_user

router = APIRouter()

class WellnessLog(BaseModel):
    mood: int
    stress: int
    anxiety: int
    energy: int
    notes: str = ""

@router.post("/log")
async def log_wellness(wellness: WellnessLog, current_user: dict = Depends(get_current_user)):
    """Log daily wellness with real data"""
    db = get_database()
    user_id = str(current_user["_id"])
    today = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0).isoformat()
    
    wellness_data = wellness.dict()
    wellness_data["user_id"] = user_id
    wellness_data["date"] = today
    wellness_data["timestamp"] = datetime.now().isoformat()
    
    # Check if already logged today
    existing = await db.wellness_logs.find_one({
        "user_id": user_id,
        "date": today
    })
    
    if existing:
        # Update existing log
        await db.wellness_logs.update_one(
            {"_id": existing["_id"]},
            {"$set": wellness_data}
        )
        message = "Wellness updated for today"
    else:
        # Create new log
        await db.wellness_logs.insert_one(wellness_data)
        message = "Wellness logged for today"
    
    return {"message": message, "date": today}

@router.get("/logs/today")
async def get_today_log(current_user: dict = Depends(get_current_user)):
    """Get today's wellness log"""
    db = get_database()
    user_id = str(current_user["_id"])
    today = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0).isoformat()
    
    log = await db.wellness_logs.find_one({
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
    """Get last 7 days of wellness data"""
    db = get_database()
    user_id = str(current_user["_id"])
    
    week_data = []
    
    for i in range(6, -1, -1):
        date = (datetime.now() - timedelta(days=i)).replace(hour=0, minute=0, second=0, microsecond=0)
        date_str = date.isoformat()
        
        log = await db.wellness_logs.find_one({
            "user_id": user_id,
            "date": date_str
        })
        
        day_name = date.strftime("%a")
        
        if log:
            week_data.append({
                "day": day_name,
                "mood": log.get("mood", 5),
                "stress": log.get("stress", 5),
                "energy": log.get("energy", 5)
            })
        else:
            week_data.append({
                "day": day_name,
                "mood": 0,
                "stress": 0,
                "energy": 0
            })
    
    return {"weekData": week_data}
    
    if avg_stress > 7:
        summary += "Consider trying some grounding techniques to manage stress."
    elif avg_stress < 4:
        summary += "You seem to be managing stress well. Keep it up!"
    
    return {"summary": summary, "avg_stress": avg_stress, "most_common_mood": most_common_mood}
