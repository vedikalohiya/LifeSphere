# LifeSphere - API Reference

## Base URL
```
http://localhost:8000/api
```

## Authentication

### Sign Up
**POST** `/auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Habits

### Log Habit
**POST** `/habits/log`

**Request Body:**
```json
{
  "user_id": "507f1f77bcf86cd799439011",
  "sleep_hours": 7.5,
  "water_glasses": 8,
  "screen_time_hours": 3.5,
  "physical_activity": "30 min walk"
}
```

### Get Habit Logs
**GET** `/habits/logs/{user_id}?days=7`

**Response:**
```json
{
  "logs": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "user_id": "507f1f77bcf86cd799439011",
      "sleep_hours": 7.5,
      "water_glasses": 8,
      "screen_time_hours": 3.5,
      "physical_activity": "30 min walk",
      "date": "2026-01-02T10:00:00"
    }
  ]
}
```

### Set Goals
**POST** `/habits/goals`

**Request Body:**
```json
{
  "user_id": "507f1f77bcf86cd799439011",
  "sleep_goal": 8.0,
  "water_goal": 8,
  "screen_time_limit": 4.0
}
```

## Wellness

### Log Mood
**POST** `/wellness/mood`

**Request Body:**
```json
{
  "user_id": "507f1f77bcf86cd799439011",
  "mood": "good",
  "stress_level": 4,
  "journal_entry": "Had a productive day today..."
}
```

**Mood Options:** `great`, `good`, `okay`, `low`, `stressed`

**Stress Level:** 1-10

### Get Mood Logs
**GET** `/wellness/mood/{user_id}?days=7`

### Get Wellness Summary
**GET** `/wellness/summary/{user_id}`

**Response:**
```json
{
  "summary": "Over the past week, your mood has been mostly good. Your average stress level was 4.5/10. You seem to be managing stress well.",
  "avg_stress": 4.5,
  "most_common_mood": "good"
}
```

## Community

### Create Post
**POST** `/community/post`

**Request Body:**
```json
{
  "user_id": "507f1f77bcf86cd799439011",
  "author": "Anonymous",
  "content": "Looking for motivation today! Any tips?",
  "room": "motivation",
  "is_anonymous": true
}
```

**Room Options:** `stress`, `daily`, `hobbies`, `motivation`

### Get Posts by Room
**GET** `/community/posts/{room}?limit=50`

**Response:**
```json
{
  "posts": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "user_id": "507f1f77bcf86cd799439011",
      "author": "Anonymous",
      "content": "Looking for motivation today!",
      "room": "motivation",
      "is_anonymous": true,
      "upvotes": 5,
      "created_at": "2026-01-02T10:00:00",
      "flagged": false
    }
  ]
}
```

### Upvote Post
**POST** `/community/upvote/{post_id}`

### Flag Post
**POST** `/community/flag/{post_id}`

### Get Community Stats
**GET** `/community/stats`

**Response:**
```json
{
  "total_posts": 1248,
  "positive_posts": 1156,
  "positive_rate": 92.6
}
```

## Insights

### Get Balance Score
**GET** `/insights/balance-score/{user_id}`

**Response:**
```json
{
  "overall_score": 78,
  "sleep": 85,
  "mental": 80,
  "social": 65,
  "physical": 70,
  "nutrition": 75
}
```

### Detect Patterns
**GET** `/insights/patterns/{user_id}`

**Response:**
```json
{
  "patterns": [
    {
      "type": "sleep_mood_correlation",
      "description": "Your mood improves on days with better sleep (7.5+ hours)",
      "confidence": 0.75,
      "recommendation": "Try to maintain consistent sleep of 7.5+ hours",
      "strength": "strong"
    },
    {
      "type": "activity_benefit",
      "description": "You're physically active 80% of the time. Great consistency!",
      "confidence": 0.85,
      "recommendation": "Physical activity correlates with better mood. Keep it up!",
      "strength": "strong"
    }
  ]
}
```

### Get Weekly Summary
**GET** `/insights/weekly-summary/{user_id}`

**Response:**
```json
{
  "summary": "This week, you averaged 7.5 hours of sleep which is excellent for your well-being. You drank 7 glasses of water daily. Your mood was mostly 'good' this week. Keep tracking to help AI discover more personalized insights!",
  "data_points": 14
}
```

### Get Correlations
**GET** `/insights/correlations/{user_id}`

**Response:**
```json
{
  "correlations": [
    {
      "habit": "sleep",
      "mood_impact": 0.72,
      "description": "Strong positive correlation"
    },
    {
      "habit": "physical_activity",
      "mood_impact": 0.68,
      "description": "Strong positive correlation"
    },
    {
      "habit": "screen_time",
      "mood_impact": -0.38,
      "description": "Moderate negative correlation"
    }
  ]
}
```

## Error Responses

All endpoints may return these error codes:

**400 Bad Request**
```json
{
  "detail": "Error message here"
}
```

**401 Unauthorized**
```json
{
  "detail": "Incorrect email or password"
}
```

**404 Not Found**
```json
{
  "detail": "Resource not found"
}
```

**500 Internal Server Error**
```json
{
  "detail": "Internal server error"
}
```

## Rate Limiting

Currently no rate limiting is implemented. In production, implement rate limiting for security.

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

**For interactive API documentation, visit:** http://localhost:8000/docs
