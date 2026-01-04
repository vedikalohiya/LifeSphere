from fastapi import APIRouter, HTTPException, Depends
from datetime import datetime, timedelta
from typing import Optional
from bson import ObjectId
from database import get_database
from .auth import get_current_user

router = APIRouter()

@router.get("/status")
async def get_streak_status(current_user: dict = Depends(get_current_user)):
    """Get user's current streak status"""
    db = get_database()
    user_id = str(current_user["_id"])
    
    # Get user's check-in history
    check_ins = await db.check_ins.find(
        {"user_id": user_id}
    ).sort("date", -1).to_list(length=100)
    
    if not check_ins:
        return {
            "currentStreak": 0,
            "lastCheckIn": None,
            "checkedInToday": False,
            "totalCheckIns": 0
        }
    
    # Check if checked in today
    today = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0)
    latest_checkin = check_ins[0]
    latest_date = datetime.fromisoformat(latest_checkin["date"]).replace(hour=0, minute=0, second=0, microsecond=0)
    
    checked_in_today = latest_date == today
    
    # Calculate current streak
    current_streak = 0
    expected_date = today if checked_in_today else today - timedelta(days=1)
    
    for check_in in check_ins:
        check_in_date = datetime.fromisoformat(check_in["date"]).replace(hour=0, minute=0, second=0, microsecond=0)
        
        if check_in_date == expected_date:
            current_streak += 1
            expected_date -= timedelta(days=1)
        else:
            break
    
    return {
        "currentStreak": current_streak,
        "lastCheckIn": latest_checkin["date"],
        "checkedInToday": checked_in_today,
        "totalCheckIns": len(check_ins),
        "longestStreak": await calculate_longest_streak(check_ins)
    }

@router.post("/checkin")
async def record_checkin(
    habit_completed: bool,
    wellness_completed: bool,
    current_user: dict = Depends(get_current_user)
):
    """Record a daily check-in"""
    db = get_database()
    user_id = str(current_user["_id"])
    today = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0).isoformat()
    
    # Check if already checked in today
    existing = await db.check_ins.find_one({
        "user_id": user_id,
        "date": today
    })
    
    check_in_data = {
        "user_id": user_id,
        "date": today,
        "habit_completed": habit_completed,
        "wellness_completed": wellness_completed,
        "completed": habit_completed and wellness_completed,
        "timestamp": datetime.now().isoformat()
    }
    
    if existing:
        # Update existing check-in
        await db.check_ins.update_one(
            {"_id": existing["_id"]},
            {"$set": check_in_data}
        )
    else:
        # Create new check-in
        await db.check_ins.insert_one(check_in_data)
    
    # Recalculate streak
    status = await get_streak_status(current_user)
    
    return {
        "message": "Check-in recorded",
        "streak": status["currentStreak"],
        "completed": check_in_data["completed"]
    }

async def calculate_longest_streak(check_ins: list) -> int:
    """Calculate the longest streak from check-in history"""
    if not check_ins:
        return 0
    
    longest = 0
    current = 1
    
    for i in range(len(check_ins) - 1):
        current_date = datetime.fromisoformat(check_ins[i]["date"]).replace(hour=0, minute=0, second=0, microsecond=0)
        next_date = datetime.fromisoformat(check_ins[i + 1]["date"]).replace(hour=0, minute=0, second=0, microsecond=0)
        
        if (current_date - next_date).days == 1:
            current += 1
        else:
            longest = max(longest, current)
            current = 1
    
    return max(longest, current)
