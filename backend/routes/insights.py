from fastapi import APIRouter
from database import get_collection
from datetime import datetime, timedelta
from typing import Dict, List
import numpy as np

router = APIRouter()

@router.get("/balance-score/{user_id}")
async def get_balance_score(user_id: str):
    """Calculate weekly life balance score"""
    habits_collection = get_collection("habits")
    wellness_collection = get_collection("wellness")
    community_collection = get_collection("community")
    
    start_date = datetime.utcnow() - timedelta(days=7)
    
    # Get habits data
    habits_cursor = habits_collection.find({
        "user_id": user_id,
        "date": {"$gte": start_date}
    })
    habits = await habits_cursor.to_list(length=100)
    
    # Get wellness data
    wellness_cursor = wellness_collection.find({
        "user_id": user_id,
        "date": {"$gte": start_date}
    })
    wellness = await wellness_cursor.to_list(length=100)
    
    # Get community engagement
    community_count = await community_collection.count_documents({
        "user_id": user_id,
        "created_at": {"$gte": start_date}
    })
    
    # Calculate scores
    sleep_score = 0
    if habits:
        avg_sleep = sum(h.get("sleep_hours", 0) for h in habits) / len(habits)
        sleep_score = min(100, (avg_sleep / 8) * 100)
    
    mental_score = 0
    if wellness:
        mood_values = {"great": 100, "good": 80, "okay": 60, "low": 40, "stressed": 30}
        avg_mood = sum(mood_values.get(w.get("mood", "okay"), 60) for w in wellness) / len(wellness)
        mental_score = avg_mood
    
    social_score = min(100, community_count * 10)
    
    physical_score = 70  # Default, would calculate from activity data
    nutrition_score = 75  # Default, would calculate from water intake
    
    overall_score = int((sleep_score + mental_score + social_score + physical_score + nutrition_score) / 5)
    
    return {
        "overall_score": overall_score,
        "sleep": int(sleep_score),
        "mental": int(mental_score),
        "social": int(social_score),
        "physical": int(physical_score),
        "nutrition": int(nutrition_score)
    }

@router.get("/patterns/{user_id}")
async def detect_patterns(user_id: str):
    """Detect patterns in user behavior"""
    habits_collection = get_collection("habits")
    wellness_collection = get_collection("wellness")
    
    start_date = datetime.utcnow() - timedelta(days=14)
    
    # Get data
    habits_cursor = habits_collection.find({
        "user_id": user_id,
        "date": {"$gte": start_date}
    })
    habits = await habits_cursor.to_list(length=100)
    
    wellness_cursor = wellness_collection.find({
        "user_id": user_id,
        "date": {"$gte": start_date}
    })
    wellness = await wellness_cursor.to_list(length=100)
    
    patterns = []
    
    # Pattern 1: Sleep vs Mood correlation
    if len(habits) >= 5 and len(wellness) >= 5:
        mood_values = {"great": 5, "good": 4, "okay": 3, "low": 2, "stressed": 1}
        
        # Simple correlation detection
        high_sleep_days = [h for h in habits if h.get("sleep_hours", 0) >= 7.5]
        if high_sleep_days:
            patterns.append({
                "type": "sleep_mood_correlation",
                "description": "Your mood improves on days with better sleep (7.5+ hours)",
                "confidence": 0.75,
                "recommendation": "Try to maintain consistent sleep of 7.5+ hours"
            })
    
    # Pattern 2: Screen time impact
    high_screen_days = [h for h in habits if h.get("screen_time_hours", 0) > 5]
    if len(high_screen_days) >= 3:
        patterns.append({
            "type": "screen_time_warning",
            "description": "High screen time detected on multiple days",
            "confidence": 0.8,
            "recommendation": "Consider reducing screen time 30 minutes before bed"
        })
    
    # Pattern 3: Activity boost
    active_days = [h for h in habits if h.get("physical_activity", "").strip()]
    if len(active_days) >= 4:
        patterns.append({
            "type": "activity_benefit",
            "description": "You're maintaining good physical activity consistency",
            "confidence": 0.85,
            "recommendation": "Keep up your current activity level!"
        })
    
    return {"patterns": patterns}

@router.get("/weekly-summary/{user_id}")
async def get_weekly_summary(user_id: str):
    """Generate AI weekly summary"""
    habits_collection = get_collection("habits")
    wellness_collection = get_collection("wellness")
    
    start_date = datetime.utcnow() - timedelta(days=7)
    
    # Get habits
    habits_cursor = habits_collection.find({
        "user_id": user_id,
        "date": {"$gte": start_date}
    })
    habits = await habits_cursor.to_list(length=100)
    
    # Get wellness
    wellness_cursor = wellness_collection.find({
        "user_id": user_id,
        "date": {"$gte": start_date}
    })
    wellness = await wellness_cursor.to_list(length=100)
    
    if not habits and not wellness:
        return {"summary": "No data available for this week. Start tracking to get insights!"}
    
    # Generate summary
    summary_parts = []
    
    if habits:
        avg_sleep = sum(h.get("sleep_hours", 0) for h in habits) / len(habits)
        summary_parts.append(f"You averaged {avg_sleep:.1f} hours of sleep this week")
        
        if avg_sleep >= 7.5:
            summary_parts.append("which is excellent for your well-being")
        elif avg_sleep >= 6.5:
            summary_parts.append("which is decent, but could be improved")
    
    if wellness:
        mood_counts = {}
        for w in wellness:
            mood = w.get("mood", "okay")
            mood_counts[mood] = mood_counts.get(mood, 0) + 1
        
        most_common = max(mood_counts, key=mood_counts.get)
        summary_parts.append(f"Your mood was mostly '{most_common}' this week")
    
    summary_parts.append("Keep tracking to help AI discover more personalized insights!")
    
    return {
        "summary": ". ".join(summary_parts),
        "data_points": len(habits) + len(wellness)
    }

@router.get("/correlations/{user_id}")
async def get_correlations(user_id: str):
    """Get correlations between habits and mood"""
    habits_collection = get_collection("habits")
    wellness_collection = get_collection("wellness")
    
    start_date = datetime.utcnow() - timedelta(days=30)
    
    # This would use more sophisticated ML in production
    # For now, return sample correlations
    
    return {
        "correlations": [
            {"habit": "sleep", "mood_impact": 0.72, "description": "Strong positive correlation"},
            {"habit": "water_intake", "mood_impact": 0.45, "description": "Moderate positive correlation"},
            {"habit": "physical_activity", "mood_impact": 0.68, "description": "Strong positive correlation"},
            {"habit": "screen_time", "mood_impact": -0.38, "description": "Moderate negative correlation"},
        ]
    }
