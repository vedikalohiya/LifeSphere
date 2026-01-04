from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum

# User Models
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    id: str = Field(alias="_id")
    name: str
    email: EmailStr
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        populate_by_name = True

# Habit Models
class HabitLog(BaseModel):
    user_id: str
    date: datetime = Field(default_factory=datetime.utcnow)
    sleep_hours: float
    water_glasses: int
    screen_time_hours: float
    physical_activity: str

class HabitGoals(BaseModel):
    user_id: str
    sleep_goal: float = 8.0
    water_goal: int = 8
    screen_time_limit: float = 4.0

# Wellness Models
class MoodType(str, Enum):
    GREAT = "great"
    GOOD = "good"
    OKAY = "okay"
    LOW = "low"
    STRESSED = "stressed"

class MoodLog(BaseModel):
    user_id: str
    date: datetime = Field(default_factory=datetime.utcnow)
    mood: MoodType
    stress_level: int = Field(ge=1, le=10)
    journal_entry: Optional[str] = None

# Community Models
class RoomType(str, Enum):
    STRESS = "stress"
    DAILY = "daily"
    HOBBIES = "hobbies"
    MOTIVATION = "motivation"

class CommunityPost(BaseModel):
    user_id: str
    author: str
    content: str
    room: RoomType
    is_anonymous: bool = True
    upvotes: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    flagged: bool = False

# Insights Models
class AIInsight(BaseModel):
    user_id: str
    insight_type: str
    content: str
    confidence: float
    created_at: datetime = Field(default_factory=datetime.utcnow)
